# Lab 05 — Una API con FastAPI

⏱ Duración estimada: ~90 min

## Objetivo

Servir el índice del lab 04 como una API HTTP con FastAPI: listar y filtrar notas, ver una nota con sus enlaces, backlinks y su URI `obsidian://`, buscar en español, contar tags y reindexar solo con clave. Cada ruta la pruebas con `curl` y con una prueba automática, y al final abres una nota en Obsidian desde la respuesta de tu API.

## Contexto

- Rutas, parámetros, códigos de estado, clave y pruebas: [teoría 05](../../1-teoria/05-una-api-con-fastapi.md).
- `starter/` es el vault de astronomía con `api/` en el punto en que terminó el lab 04 (esquema e indexador hechos). Tienes que completar `vaultapi/main.py` (con TODOs) y ampliar `tests/test_api.py`, que trae los *fixtures* (el vault de prueba y la base) y dos pruebas.
- Dos formas de arrancar la API:
  - **Dentro del laboratorio** (pasos 2 a 9), con una base temporal, para probar con `curl`.
  - **Con `docker compose`** (paso 11), con el servicio `db` y el puerto 8000 publicado en tu equipo, para usarla desde el navegador.

## Instrucciones

0. En la terminal de tu equipo, en la raíz del repositorio:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   L=bootcamp/week-15-uri_rest_api_y_fastapi/2-practicas/lab-05-api-con-fastapi
   cp -a $L/starter $L/trabajo
   cd $L/trabajo/api
   uv sync --frozen -q
   ```
   (sin salida)

1. **Las pruebas del starter.**
   ```bash
   DATABASE_URL=$(/bc-obsidian/scripts/postgres.sh temp) uv run pytest -q -p no:cacheprovider
   ```
   Salida, al final (el aviso de `httpx` es de Starlette y no afecta):
   ```text
   2 passed, 1 warning in 0.85s
   ```
   Pasan las dos, también `test_404`, aunque la ruta de detalle no existe todavía: FastAPI responde 404 a cualquier ruta desconocida. Una prueba que pasa no siempre prueba lo que crees; cuando escribas la ruta, ese 404 tendrá que salir de tu código.

2. **Arranca la API en segundo plano** con una base indexada:
   ```bash
   dsn=$(/bc-obsidian/scripts/postgres.sh temp)
   DATABASE_URL="$dsn" uv run python -m vaultapi.index ..
   export DATABASE_URL="$dsn" API_KEY=clave-del-lab VAULT_PATH=..
   uv run uvicorn vaultapi.main:app --port 8000 --reload > /tmp/api.log 2>&1 &
   sleep 3; curl -s localhost:8000/health
   ```
   Salida:
   ```text
   {"indexed": 12, "removed": 0}
   [1] 123
   {"status":"ok","notes":12}
   ```
   (el número tras `[1]` cambia). `--reload` reinicia la API cada vez que guardas un archivo: no tienes que volver a lanzarla. Si algo falla, mira `tail /tmp/api.log`.

3. **`GET /notes` con filtros.** En `vaultapi/main.py`, sustituye el primer TODO (el de `GET /notes`) por:
   ```python
   @app.get("/notes")
   def list_notes(type: str | None = None, status: str | None = None, tag: str | None = None,
                  limit: int = 100, conn=Depends(db)):
       # Los valores van como parametros (%s), nunca pegados al SQL: asi no hay inyeccion.
       sql = f"""SELECT {COLUMNS} FROM notes
                 WHERE (%(type)s::text IS NULL OR type = %(type)s)
                   AND (%(status)s::text IS NULL OR status = %(status)s)
                   AND (%(tag)s::text IS NULL OR %(tag)s = ANY(tags))
                 ORDER BY path LIMIT %(limit)s"""
       return conn.execute(sql, {"type": type, "status": status, "tag": tag, "limit": limit}).fetchall()
   ```
   Cada filtro es opcional: `%(type)s::text IS NULL OR ...` lo ignora cuando no llega. Prueba:
   ```bash
   curl -s 'localhost:8000/notes?limit=2' | jq -r '.[].path'
   curl -sG localhost:8000/notes --data-urlencode 'tag=topic/equipment' | jq -r '.[].path'
   curl -s 'localhost:8000/notes?limit=abc' | jq -c '.detail[0] | {type, loc, msg}'
   ```
   Salida:
   ```text
   Home.md
   domain/Binoculares 10x50.md
   domain/Binoculares 10x50.md
   domain/Telescopio refractor.md
   {"type":"int_parsing","loc":["query","limit"],"msg":"Input should be a valid integer, unable to parse string as an integer"}
   ```
   El 422 del último lo escribió FastAPI: `limit: int` basta. `--data-urlencode` codifica la `/` del tag por ti.

4. **Intenta una inyección SQL.**
   ```bash
   curl -sG localhost:8000/notes --data-urlencode "type=x' OR '1'='1"; echo
   ```
   Salida:
   ```text
   []
   ```
   Ninguna nota tiene ese `type` literal. Si la consulta pegara el valor en el SQL (`f"... WHERE type = '{type}'"`), la condición sería siempre verdadera y devolvería todo.

5. **La URI de Obsidian.** Sustituye el `raise NotImplementedError` de `obsidian_uri` para que la función quede así:
   ```python
   def obsidian_uri(path: str) -> str:
       """Enlace que abre la nota en Obsidian. safe='' codifica tambien / y espacios."""
       vault = os.environ.get("OBSIDIAN_VAULT") or Path(vault_path()).resolve().name
       return f"obsidian://open?vault={quote(vault, safe='')}&file={quote(path.removesuffix('.md'), safe='')}"
   ```

6. **`GET /notes/{path}`.** Sustituye el TODO de detalle por:
   ```python
   @app.get("/notes/{path:path}")
   def get_note(path: str, conn=Depends(db)):
       note = conn.execute(f"SELECT {COLUMNS}, properties FROM notes WHERE path = %s", (path,)).fetchone()
       if note is None:
           raise HTTPException(404, "no existe la nota")
       note["links"] = [r["target"] for r in conn.execute(
           "SELECT target FROM links WHERE source = %s ORDER BY target", (path,))]
       note["backlinks"] = [r["source"] for r in conn.execute(
           "SELECT source FROM links WHERE target = %s ORDER BY source", (path,))]
       note["uri"] = obsidian_uri(path)
       return note
   ```
   `{path:path}` acepta barras. Prueba con una nota con tilde y otra que no existe:
   ```bash
   curl -s "localhost:8000/notes/domain/Luna.md" | jq '{links, backlinks, uri}'
   curl -s -o /dev/null -w '%{http_code}\n' "localhost:8000/notes/domain/Plut%C3%B3n.md"
   ```
   Salida:
   ```text
   {
     "links": [],
     "backlinks": [
       "domain/Pléyades.md",
       "maps/Mapa del cielo.md"
     ],
     "uri": "obsidian://open?vault=trabajo&file=domain%2FLuna"
   }
   404
   ```
   La URI es la misma que copiaste de Obsidian en el lab 01 (paso 1): `vault` sale del nombre de la carpeta `trabajo`.

7. **`/search` y `/tags`.** Sustituye sus dos TODOs por:
   ```python
   @app.get("/search")
   def search(q: str, conn=Depends(db)):
       return conn.execute("""
           SELECT path, title, ts_rank(search, query) AS rank
           FROM notes, websearch_to_tsquery('spanish', %s) AS query
           WHERE search @@ query ORDER BY rank DESC, path LIMIT 20""", (q,)).fetchall()


   @app.get("/tags")
   def tags(conn=Depends(db)):
       return conn.execute("""
           SELECT tag, count(*) AS count FROM notes, unnest(tags) AS tag
           GROUP BY tag ORDER BY count DESC, tag""").fetchall()
   ```
   ```bash
   curl -sG localhost:8000/search --data-urlencode 'q=lunas' | jq -r '.[].path'
   curl -s localhost:8000/tags | jq -c '.[]'
   ```
   Salida:
   ```text
   domain/Luna.md
   domain/Binoculares 10x50.md
   domain/Júpiter.md
   domain/Pléyades.md
   maps/Mapa del cielo.md
   {"tag":"topic/solar-system","count":3}
   {"tag":"topic/equipment","count":2}
   {"tag":"topic/sky-conditions","count":2}
   {"tag":"topic/deep-sky","count":1}
   ```
   Compara los tags con `vaultcheck tags ..`: los mismos cuatro.

8. **`POST /index` con clave.** Sustituye el último TODO por:
   ```python
   @app.post("/index")
   def reindex(x_api_key: str | None = Header(None), conn=Depends(db)):
       """Reindexa el vault. Escribe en la base: solo con la clave de API_KEY."""
       key = os.environ.get("API_KEY")
       # compare_digest tarda lo mismo acierte o no: no deja adivinar la clave por tiempos.
       if not key or not secrets.compare_digest(x_api_key or "", key):
           raise HTTPException(401, "falta X-API-Key o no es válida")
       return index_vault(conn, vault_path())
   ```
   ```bash
   curl -s -w ' %{http_code}\n' -X POST localhost:8000/index
   curl -s -X POST -H 'X-API-Key: clave-del-lab' localhost:8000/index; echo
   ```
   Salida:
   ```text
   {"detail":"falta X-API-Key o no es válida"} 401
   {"indexed":12,"removed":0}
   ```
   `clave-del-lab` es la que pusiste en `API_KEY` en el paso 2. En el proyecto, la clave nunca va escrita en un archivo que entre en git.

9. **La documentación que no escribiste.**
   ```bash
   curl -s localhost:8000/openapi.json | jq -r '.paths | keys[]'
   ```
   Salida:
   ```text
   /health
   /index
   /notes
   /notes/{path}
   /search
   /tags
   ```
   Para parar la API del laboratorio: `kill %1`.

10. **Pruebas.** Añade al final de `tests/test_api.py`:
    ```python
    def test_filtro_type(client):
        assert [n["path"] for n in client.get("/notes", params={"type": "concept"}).json()] == ["domain/Luna.md"]


    def test_detalle(client):
        note = client.get("/notes/domain/Luna.md").json()
        assert note["links"] == ["domain/Marte.md"]
        assert note["backlinks"] == ["domain/Marte.md", "maps/Mapa del cielo.md"]
        assert note["properties"]["tags"] == ["astro/luna"]


    def test_uri_codificada(client):
        uri = client.get("/notes/maps/Mapa del cielo.md").json()["uri"]
        assert uri == "obsidian://open?vault=Mi%20vault&file=maps%2FMapa%20del%20cielo"


    def test_index_sin_clave(client):
        assert client.post("/index").status_code == 401
        assert client.post("/index", headers={"X-API-Key": "otra"}).status_code == 401
    ```
    Y ejecuta:
    ```bash
    DATABASE_URL=$(/bc-obsidian/scripts/postgres.sh temp) uv run pytest -q -p no:cacheprovider
    ```
    Salida, al final:
    ```text
    6 passed, 1 warning in 0.95s
    ```
    (el tiempo cambia). El *fixture* `conn` borra las tablas y reindexa un vault de 5 notas creado en una carpeta temporal antes de **cada** prueba: ninguna depende de lo que hizo otra. Escribe dos pruebas más por tu cuenta: `/tags` con el vault de prueba y una búsqueda sin resultados.

11. **La API para tu navegador.** Sal del contenedor (`exit`). En la terminal de tu equipo, en la raíz del repositorio:
    ```bash
    docker compose --profile api run --rm --service-ports api bootcamp/week-15-uri_rest_api_y_fastapi/2-practicas/lab-05-api-con-fastapi/trabajo
    ```
    Arranca el servicio `db` (PostgreSQL con los datos en un volumen), indexa el vault y deja la API en `http://localhost:8000`. Algo como (la primera vez, antes, las líneas de `db`):
    ```text
    {"indexed": 12, "removed": 0}
    INFO:     Started server process [19]
    INFO:     Waiting for application startup.
    INFO:     Application startup complete.
    INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
    ```
    En Obsidian, abre la carpeta `trabajo` de este lab como vault (**Manage vaults…** → **Open folder as vault**). En el navegador de tu equipo abre `http://localhost:8000/docs`. Despliega **GET /notes/{path}** → **Try it out** → escribe `domain/Júpiter.md` en **path** → **Execute**. En la respuesta, copia el valor de `uri` y pégalo en la barra de direcciones: el navegador pregunta si abrir Obsidian y, al aceptar, se abre **Júpiter** en el vault **trabajo**. El del lab 01 se llama igual: si Obsidian abre ese, cierra su ventana y repite.

    La clave de este servicio es `lab-api-key-local` (en `compose.yaml`). Prueba **POST /index** desde `/docs` con **Try it out**: sin clave da 401. Para parar: `Ctrl+C` en esa terminal, y después `docker compose --profile api down`.

12. **Decide sobre las plantillas.** En el lab 04 viste que `templates/Object.md` cuenta como `object`. Mira `curl -s 'localhost:8000/notes?type=object' | jq -r '.[].path'` (con la API del paso 2 o del 11) y escribe en `$L/trabajo/inbox/Plantillas en la API.md` qué harías y por qué: excluir `templates/` en `parse.py`, filtrarla en `/notes` o dejarla. No hay una sola respuesta correcta; sí una justificada.

## Criterios de éxito

- [ ] `/notes` filtra por `type`, `status` y `tag`, y `limit=abc` da 422 (paso 3).
- [ ] El intento de inyección devuelve `[]` (paso 4).
- [ ] `/notes/domain/Luna.md` trae backlinks y la misma URI que Obsidian; una nota inexistente da 404 (paso 6).
- [ ] `/tags` coincide con `vaultcheck tags` (paso 7).
- [ ] `POST /index` da 401 sin clave y reindexa con ella (paso 8).
- [ ] Al menos 8 pruebas pasan, 2 escritas por ti (paso 10).
- [ ] Abriste una nota en Obsidian desde la respuesta de `/docs` (paso 11).
- [ ] `inbox/Plantillas en la API.md` justifica tu decisión (paso 12).

## Si algo falla

| Síntoma | Causa probable | Arreglo |
|---|---|---|
| `curl: (7) Failed to connect` | La API no arrancó | `tail /tmp/api.log`; suele ser un error de sintaxis en `main.py` |
| 500 en todas las rutas | `DATABASE_URL` sin exportar o base sin indexar | Repite el paso 2 |
| `/notes/domain/Luna.md` da 404 con la nota indexada | La ruta se declaró `{path}` en vez de `{path:path}` | Paso 6 |
| La URI abre otro vault o ninguno | `vault` no coincide con el nombre de la carpeta abierta en Obsidian | El vault debe llamarse `trabajo`, o define `OBSIDIAN_VAULT` |
| `port is already allocated` en el paso 11 | Otra API sigue en el 8000 | `docker compose --profile api down` |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 04 — El indexador](../lab-04-indexador/README.md) | [Proyecto — API FastAPI que indexa el vault en PostgreSQL](../../3-proyecto/README.md) → |

[↑ Semana 15](../../README.md)
