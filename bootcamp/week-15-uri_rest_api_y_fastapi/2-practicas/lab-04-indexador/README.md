# Lab 04 — El indexador

⏱ Duración estimada: ~90 min

## Objetivo

Escribir el programa que lee el vault de astronomía y lo guarda en PostgreSQL: el esquema definitivo (`schema.sql`) y el indexador (`vaultapi/index.py`). Comprobarás que el índice coincide con `vaultcheck` y que ejecutarlo de nuevo, borrar una nota o encontrar un YAML roto dejan la base como debe quedar.

## Contexto

- Esquema, upsert e idempotencia: [teoría 04](../../1-teoria/04-indexar-el-vault-en-postgresql.md). Lo que probaste a mano en el [lab 03](../lab-03-postgresql/README.md) se convierte aquí en archivos.
- `starter/` es el vault de astronomía con una carpeta `api/`:
  - `pyproject.toml` y `uv.lock`: dependencias con versión fija (las escribirás tú en el proyecto).
  - `vaultapi/parse.py`: **ya hecho**. Lee las notas con las mismas reglas que `vaultcheck` y entrega, por nota, `path`, `title`, `properties`, `body`, `tags`, `mtime` y `links` (ya resueltos a rutas).
  - `schema.sql` y `vaultapi/index.py`: con TODOs. Son tu trabajo.
- Trabajas en una copia, `trabajo/`, que git ignora.

## Instrucciones

0. En la terminal de tu equipo, en la raíz del repositorio:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   L=bootcamp/week-15-uri_rest_api_y_fastapi/2-practicas/lab-04-indexador
   cp -a $L/starter $L/trabajo
   cd $L/trabajo/api
   ```
   (sin salida). Desde aquí, el vault es `..` (la carpeta de arriba).

1. **Instala las dependencias** exactamente como dice el lockfile:
   ```bash
   uv sync --frozen
   uv run python -c "import fastapi, psycopg, yaml; print(fastapi.__version__, psycopg.__version__, yaml.__version__)"
   ```
   Salida, algo como (la primera vez descarga los paquetes):
   ```text
   Using CPython 3.12.3 interpreter at: /usr/bin/python3
   Creating virtual environment at: .venv
   Installed 25 packages in 92ms
   0.165.0 3.3.9 6.0.3
   ```
   `--frozen` instala lo que dice `uv.lock` y falla si no coincide con `pyproject.toml`: nunca resuelve versiones nuevas por su cuenta.

2. **Mira lo que entrega el parseo.**
   ```bash
   uv run python -c "
   from vaultapi.parse import read_notes
   notes = list(read_notes('..'))
   print(len(notes))
   print([n for n in notes if n['path'] == 'domain/Luna.md'][0] | {'body': '...', 'mtime': '...'})
   "
   ```
   Salida:
   ```text
   12
   {'path': 'domain/Luna.md', 'title': 'Luna', 'properties': {'type': 'object', 'status': 'done', 'created': datetime.date(2026, 10, 20), 'tags': ['topic/solar-system']}, 'body': '...', 'tags': ['topic/solar-system'], 'mtime': '...', 'links': []}
   ```
   Compáralo con `vaultcheck notes ..` (también 12). Fíjate en `created`: PyYAML ya lo convirtió en fecha. Y en `links`: Luna no enlaza a nadie, pero otras notas la enlazan a ella.

3. **El indexador del starter no escribe nada.** Pruébalo:
   ```bash
   dsn=$(/bc-obsidian/scripts/postgres.sh temp)
   DATABASE_URL="$dsn" uv run python -m vaultapi.index ..
   psql "$dsn" -c "\dt"
   ```
   Salida:
   ```text
   {"indexed": 12, "removed": 0}
   Did not find any relations.
   ```
   Dice 12, pero no hay tablas: `schema.sql` solo tiene comentarios y el bucle está vacío. Un número en pantalla no demuestra nada; la base, sí.

4. **Escribe `schema.sql`.** Sustituye el archivo entero por esto (desde tu editor, en `bootcamp/week-15-uri_rest_api_y_fastapi/2-practicas/lab-04-indexador/trabajo/api/schema.sql`):
   ```sql
   -- Esquema del indice. Idempotente: el indexador lo ejecuta cada vez.
   CREATE TABLE IF NOT EXISTS notes (
       path       text PRIMARY KEY,
       title      text NOT NULL,
       type       text,
       status     text,
       created    date,
       tags       text[] NOT NULL DEFAULT '{}',
       properties jsonb NOT NULL DEFAULT '{}',
       body       text NOT NULL DEFAULT '',
       mtime      timestamptz NOT NULL,
       -- PostgreSQL lo recalcula solo al cambiar title o body; 'spanish' quita tildes de raiz y plurales.
       search     tsvector GENERATED ALWAYS AS (to_tsvector('spanish', title || ' ' || body)) STORED
   );

   -- Sin este indice, cada busqueda recorre todas las notas.
   CREATE INDEX IF NOT EXISTS notes_search_idx ON notes USING gin (search);

   CREATE TABLE IF NOT EXISTS links (
       -- Al borrar una nota se borran sus enlaces salientes.
       source text REFERENCES notes (path) ON DELETE CASCADE,
       target text NOT NULL,
       PRIMARY KEY (source, target)
   );
   ```
   Respecto al lab 03, añade `status`, `created` (fecha) y `mtime` (cuándo cambió el archivo), y todo lleva `IF NOT EXISTS`. Cárgalo **dos veces**:
   ```bash
   psql "$dsn" -qX -f schema.sql && psql "$dsn" -qX -f schema.sql; echo $?
   ```
   Salida:
   ```text
   psql:schema.sql:14: NOTICE:  relation "notes" already exists, skipping
   psql:schema.sql:17: NOTICE:  relation "notes_search_idx" already exists, skipping
   psql:schema.sql:24: NOTICE:  relation "links" already exists, skipping
   0
   ```
   La segunda vez solo avisa: el indexador puede ejecutarlo siempre.

5. **El upsert.** En `vaultapi/index.py`, sustituye el `UPSERT` vacío por:
   ```python
   UPSERT = """
   INSERT INTO notes (path, title, type, status, created, tags, properties, body, mtime)
   VALUES (%(path)s, %(title)s, %(type)s, %(status)s, %(created)s, %(tags)s, %(properties)s, %(body)s, %(mtime)s)
   ON CONFLICT (path) DO UPDATE SET
       title = EXCLUDED.title, type = EXCLUDED.type, status = EXCLUDED.status,
       created = EXCLUDED.created, tags = EXCLUDED.tags, properties = EXCLUDED.properties,
       body = EXCLUDED.body, mtime = EXCLUDED.mtime
   """
   ```
   `%(path)s` es un parámetro con nombre: psycopg lo rellena desde un diccionario y nunca lo pega en el texto del SQL.

6. **El bucle.** En `index_vault`, sustituye los tres comentarios `TODO` por:
   ```python
       with conn.cursor() as cur:
           for n in notes:
               fm = n["properties"]
               cur.execute(UPSERT, n | {
                   "type": fm.get("type"),
                   "status": fm.get("status"),
                   "created": to_date(fm.get("created")),
                   # default=str: las fechas del YAML no son JSON.
                   "properties": json.dumps(fm, default=str),
               })
           paths = [n["path"] for n in notes]
           cur.execute("DELETE FROM notes WHERE path <> ALL(%s)", (paths,))
           removed = cur.rowcount
           # Los enlaces se rehacen enteros: es mas simple que calcular cuales cambiaron.
           cur.execute("DELETE FROM links")
           cur.executemany("INSERT INTO links (source, target) VALUES (%s, %s)",
                           [(n["path"], t) for n in notes for t in n["links"]])
   ```
   Y cambia la última línea para devolver lo borrado:
   ```python
       return {"indexed": len(notes), "removed": removed}
   ```
   - `n | {...}` une el diccionario de la nota con las columnas que salen de sus properties.
   - `path <> ALL(%s)`: borra las filas cuya ruta no está en la lista actual. `rowcount` dice cuántas.
   - Los enlaces se borran y se insertan de nuevo: más simple que calcular la diferencia.
   - `conn.commit()` al final: si algo falla antes, nada queda a medias.

7. **Indexa y compara.**
   ```bash
   DATABASE_URL="$dsn" uv run python -m vaultapi.index ..
   psql "$dsn" -c "SELECT path, type, status, created, tags FROM notes WHERE path LIKE 'domain/%' ORDER BY path;"
   ```
   Salida:
   ```text
   {"indexed": 12, "removed": 0}
                  path               |    type    | status |  created   |          tags          
   ----------------------------------+------------+--------+------------+------------------------
    domain/Binoculares 10x50.md      | instrument | done   | 2026-10-05 | {topic/equipment}
    domain/Contaminación lumínica.md | concept    | review | 2026-10-12 | {topic/sky-conditions}
    domain/Escala de Bortle.md       | concept    | done   | 2026-10-12 | {topic/sky-conditions}
    domain/Júpiter.md                | object     | draft  | 2026-11-02 | {topic/solar-system}
    domain/Luna.md                   | object     | done   | 2026-10-20 | {topic/solar-system}
    domain/Pléyades.md               | object     | review | 2026-11-09 | {topic/deep-sky}
    domain/Saturno.md                | object     | review | 2026-11-05 | {topic/solar-system}
    domain/Telescopio refractor.md   | instrument | done   | 2026-10-05 | {topic/equipment}
   (8 rows)
   ```

8. **Backlinks: índice contra `vaultcheck`.**
   ```bash
   psql "$dsn" -c "SELECT source FROM links WHERE target = 'domain/Luna.md' ORDER BY source;"
   vaultcheck backlinks .. Luna
   ```
   Salida:
   ```text
            source         
   ------------------------
    domain/Pléyades.md
    maps/Mapa del cielo.md
   (2 rows)

   domain/Pléyades.md
   maps/Mapa del cielo.md
   ```
   Los mismos dos. Es lo que verás en el panel **Backlinks** de Luna en Obsidian.

9. **Lo que no es `domain/`.**
   ```bash
   psql "$dsn" -c "SELECT path, type, created FROM notes WHERE path NOT LIKE 'domain/%' ORDER BY path;"
   ```
   Salida:
   ```text
             path          |  type  |  created   
   ------------------------+--------+------------
    Home.md                |        | 
    journal/2026-12-08.md  | daily  | 2026-12-08
    maps/Mapa del cielo.md | moc    | 
    templates/Object.md    | object | 
   (4 rows)
   ```
   La plantilla `templates/Object.md` cuenta como un `object` más. Obsidian también la ve como nota. Anota qué harías: ¿excluir `templates/` del índice o filtrarla en cada consulta? (No hay una respuesta única; la retomas en el lab 05.)

10. **Idempotencia y borrado.**
    ```bash
    DATABASE_URL="$dsn" uv run python -m vaultapi.index ..
    mv ../domain/Saturno.md /tmp/
    DATABASE_URL="$dsn" uv run python -m vaultapi.index ..
    mv /tmp/Saturno.md ../domain/
    DATABASE_URL="$dsn" uv run python -m vaultapi.index ..
    ```
    Salida:
    ```text
    {"indexed": 12, "removed": 0}
    {"indexed": 11, "removed": 1}
    {"indexed": 12, "removed": 0}
    ```
    Repetir no cambia nada; una nota que desaparece sale del índice; al volver, entra de nuevo.

11. **Un YAML roto no tumba el índice.** Crea una nota con el frontmatter mal cerrado:
    ```bash
    printf -- '---\ntype: [concept\n---\nNota a medias sobre [[Saturno]].\n' > ../inbox/Anillos.md
    DATABASE_URL="$dsn" uv run python -m vaultapi.index ..
    psql "$dsn" -c "SELECT path, type, properties FROM notes WHERE path = 'inbox/Anillos.md';"
    vaultcheck frontmatter .. | head -1
    ```
    Salida:
    ```text
    {"indexed": 13, "removed": 0}
           path       | type | properties 
    ------------------+------+------------
     inbox/Anillos.md |      | {}
    (1 row)

    inbox/Anillos.md: linea 2: while parsing a flow sequence
    ```
    El índice la guarda sin properties y sigue; `vaultcheck` te dice dónde está el error. Arréglala (`type: concept`), reindexa y comprueba que `type` ya no está vacío.

12. **Busca.**
    ```bash
    psql "$dsn" -c "SELECT path, round(ts_rank(search, q)::numeric, 3) AS rank FROM notes, websearch_to_tsquery('spanish', 'lunas') q WHERE search @@ q ORDER BY rank DESC;"
    ```
    Salida, algo como (con `Anillos.md` arreglada, igual):
    ```text
                path             | rank  
    -----------------------------+-------
     domain/Luna.md              | 0.089
     domain/Binoculares 10x50.md | 0.061
     domain/Júpiter.md           | 0.061
     domain/Pléyades.md          | 0.061
     maps/Mapa del cielo.md      | 0.061
    (5 rows)
    ```
    Guarda tu `trabajo/api`: el lab 05 parte de este mismo punto (su starter ya trae el indexador hecho).

## Criterios de éxito

- [ ] `schema.sql` se carga dos veces sin error (paso 4).
- [ ] El indexador devuelve el mismo número de notas que `vaultcheck notes` (pasos 2 y 7).
- [ ] Las 8 notas de `domain/` tienen `type`, `status` y `created` en columnas (paso 7).
- [ ] Los backlinks de Luna en `links` y en `vaultcheck` coinciden (paso 8).
- [ ] Reindexar no cambia nada y una nota borrada sale del índice (paso 10).
- [ ] Una nota con YAML roto se indexa sin properties y el resto sigue (paso 11).

## Si algo falla

| Síntoma | Causa probable | Arreglo |
|---|---|---|
| `KeyError: 'DATABASE_URL'` | Falta la variable | Antepón `DATABASE_URL="$dsn"` al comando |
| `psycopg.errors.UndefinedTable` | `schema.sql` vacío o sin guardar | Paso 4 |
| `duplicate key value` | El `INSERT` no tiene `ON CONFLICT` | Paso 5 |
| `removed` siempre 0 tras borrar | Falta el `DELETE ... <> ALL` | Paso 6 |
| `TypeError: Object of type date is not JSON serializable` | Falta `default=str` en `json.dumps` | Paso 6 |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 03 — PostgreSQL con psql](../lab-03-postgresql/README.md) | [Lab 05 — Una API con FastAPI](../lab-05-api-con-fastapi/README.md) → |

[↑ Semana 15](../../README.md)
