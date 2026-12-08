# Una API con FastAPI

El índice ya responde en SQL. Una **API HTTP** lo pone al alcance de cualquier cliente (un navegador, `curl`, otra app, un agente) sin que tenga que saber SQL ni tener la contraseña de la base.

## FastAPI en cuatro ideas

```python
app = FastAPI(title="vault-api")

@app.get("/notes")
def list_notes(type: str | None = None, limit: int = 100, conn=Depends(db)):
    ...
```

1. **Un decorador por ruta**: `@app.get("/notes")` responde a `GET /notes`.
2. **Los parámetros de la función son los de la URL**: `type` sale de `?type=object`, y FastAPI convierte `limit` a entero (si mandan `?limit=abc`, responde 422 sin que escribas nada).
3. **`Depends`** inyecta lo que la ruta necesita. `db()` abre una conexión, la presta a la ruta y la cierra al terminar, aunque haya error.
4. **Lo que devuelves se convierte a JSON**: diccionarios, listas, fechas.

Además, FastAPI escribe la documentación sola: `/docs` es una página donde probar cada ruta desde el navegador.

Para rutas con barras, como `/notes/domain/Luna.md`, el parámetro se declara `{path:path}`: sin eso, FastAPI cortaría en la primera `/`.

## SQL con parámetros, siempre

```python
conn.execute("SELECT ... FROM notes WHERE type = %s", (type,))      # bien
conn.execute(f"SELECT ... FROM notes WHERE type = '{type}'")        # nunca
```

En la segunda, un `type` como `x' OR '1'='1` cambia la consulta: es **inyección SQL**. Con `%s`, psycopg envía el valor aparte y PostgreSQL nunca lo lee como código. La regla no tiene excepciones: un valor que llega de fuera nunca se pega en el texto del SQL.

## Códigos de estado

| Código | Cuándo |
|---|---|
| 200 | Todo bien |
| 401 | Falta la clave o no es válida |
| 404 | La nota pedida no existe (`raise HTTPException(404, ...)`) |
| 422 | Un parámetro no tiene el tipo esperado (lo hace FastAPI) |
| 500 | Error en tu código o en la base: nunca a propósito |

Un 404 no es un fallo: es la respuesta correcta a "dame una nota que no existe". Devolver 200 con `null` obliga a cada cliente a adivinar.

## Leer es libre, escribir pide clave

La API lee: `/health`, `/notes`, `/search`, `/tags`. Solo una ruta cambia algo, `POST /index` (reindexar), y esa exige la cabecera `X-API-Key` con el valor de la variable de entorno `API_KEY`.

- La clave va en una **variable de entorno**, nunca en el código ni en git. En el laboratorio la pone `compose.yaml`; en un servidor, un archivo `.env` que git ignora.
- Se compara con `secrets.compare_digest`, que tarda lo mismo acierte o falle: con `==`, medir tiempos de respuesta da pistas sobre la clave.
- Sin `API_KEY` definida, la ruta responde 401 a todo: un olvido no la deja abierta.

## De vuelta a Obsidian

Cada nota que devuelve la API lleva su URI:

```json
"uri": "obsidian://open?vault=trabajo&file=domain%2FLuna"
```

Se construye con `quote(valor, safe="")` para el nombre del vault y para la ruta sin `.md`. Así cualquier cliente puede ofrecer un enlace "abrir en Obsidian": la API consulta sin Obsidian, pero lleva de vuelta a él.

## Dependencias fijadas

`api/pyproject.toml` fija cada paquete con `==` (`fastapi==0.165.0`) y añade:

```toml
[tool.uv]
exclude-newer = "2026-12-01T00:00:00Z"
```

`==` fija tus dependencias directas; `exclude-newer` impide que uv elija, para las **indirectas** (starlette, pydantic…), versiones publicadas después de esa fecha. `uv lock` escribe el resultado en `uv.lock`, con el hash de cada archivo, y `uv sync --frozen` instala exactamente eso o falla. Las versiones del bootcamp están en `docs/stack-versions.md`: todas con más de una semana publicadas y ninguna la última.

## Pruebas contra una base real

`fastapi.testclient.TestClient` llama a la API sin arrancar un servidor. Las pruebas del proyecto crean un vault pequeño en una carpeta temporal (`tmp_path` de pytest), lo indexan en un PostgreSQL de verdad (`DATABASE_URL=$(./scripts/postgres.sh temp)`) y comprueban cada comportamiento: un filtro, un 404, un 401, que reindexar no cambia nada. Probar contra la misma base que usas evita sorpresas que un simulador escondería, como el diccionario `spanish` de la búsqueda.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Indexar el vault en PostgreSQL](04-indexar-el-vault-en-postgresql.md) | [Índice de labs](../2-practicas/README.md) → |

[↑ Semana 15](../README.md)
