# Proyecto Semana 15 — API FastAPI que indexa el vault en PostgreSQL

⏱ Duración estimada: 4 h

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Declara el uso de IA.** Tu entrega incluye un archivo `USO-IA.md`, también si no usaste IA. Sin él
> no se evalúa. Copia la [plantilla](../../../docs/plantillas/USO-IA.md) y lee la [política de uso de IA](../../../docs/uso-de-ia.md).
<!-- uso-ia:fin -->

## Objetivo

Que tu `knowledge-vault` se pueda consultar **sin Obsidian**: un indexador que lo guarda en PostgreSQL y una API con FastAPI que lista, filtra, busca en español y devuelve, para cada nota, su enlace `obsidian://` para volver a la app. Todo vive en `api/`, dentro del repositorio del vault, con dependencias fijadas, pruebas contra una base real y fuera de lo que ven Obsidian y Quartz. Además, el vault gana un `AGENTS.md` con sus reglas para agentes de IA.

## Contexto

- Partes del vault de la semana 14, **con su repositorio git**.
- Los labs 04 y 05 usaron el vault de astronomía; aquí el índice es de **tu dominio**. Si hiciste esos labs, puedes copiar tu `schema.sql`, `index.py` y `main.py` sobre los del starter; las pruebas y lo demás son nuevos.
- El starter trae solo `api/`: `vaultapi/parse.py` hecho (lee el vault como `vaultcheck`) y el resto con TODOs.
- Las versiones son las de `docs/stack-versions.md`. No cambies ninguna.

## Requisitos

| # | Requisito | Lo comprueba |
|---|---|---|
| 1 | El vault de la semana 14 está completo: 21 notas o más en `domain/` con `type`, `status` y `created`, sin enlaces rotos | autograding |
| 2 | `api/pyproject.toml` fija cada dependencia con `==` (las versiones del bootcamp), tiene `exclude-newer` y `api/uv.lock` coincide | autograding |
| 3 | `api/schema.sql` se carga dos veces sin error: `search` `tsvector` con índice GIN y `links` con `ON DELETE CASCADE` | autograding |
| 4 | El indexador guarda todas las notas, sus properties en columnas y solo enlaces resueltos; los backlinks coinciden con `vaultcheck` | autograding |
| 5 | Indexar dos veces no cambia nada y una nota borrada sale del índice | autograding |
| 6 | `/health`, `/notes` (con filtros), `/notes/{ruta}` (con URI `obsidian://` y 404), `/search` y `/tags` responden bien | autograding |
| 7 | `POST /index` exige `X-API-Key` | autograding |
| 8 | 14 pruebas o más en `api/tests/`, todas pasan contra PostgreSQL | autograding |
| 9 | Obsidian excluye `api/` y Quartz no la publica | autograding |
| 10 | `AGENTS.md` en la raíz con las carpetas y las properties del vault | autograding |
| 11 | Sin `.venv`, cachés ni `.env` en git; código, lockfile y pruebas en git; árbol limpio y commits `tipo: texto` | autograding |
| 12 | Pruebas que comprueban comportamientos de tu dominio, `AGENTS.md` útil para tu vault y una consulta propia documentada | instructor |

## Paso a paso

### Paso 0 — Traer tu vault de la semana 14

En la raíz del repositorio, en la terminal de tu equipo:
```bash
cp -a bootcamp/week-14-publicar_el_vault_con_quartz/3-proyecto/starter/. bootcamp/week-15-uri_rest_api_y_fastapi/3-proyecto/starter/
```
(sin salida)

El `.` final copia también `.git/`, `.obsidian/` y `.gitignore`. La carpeta `api/` del starter no existe en tu vault de la 14, así que nada se pisa. Todo lo siguiente ocurre **en el laboratorio** (reconstruido esta semana, lab 03 paso 0):
```bash
docker compose run --rm lab
```
Dentro del contenedor:
```bash
V=bootcamp/week-15-uri_rest_api_y_fastapi/3-proyecto/starter
git -C $V status --short
vaultcheck notes $V --folder domain
./scripts/verificar-semana.sh 15 | tail -1
```
Algo como (el número de notas es el tuyo; si tu historial ya tenía 9 commits, pasa también ese check):
```text
?? api/
23
2/26 comprobaciones superadas.
```
Pasan las dos primeras: tu vault de la semana 14 está completo. Abre `bootcamp/week-15-uri_rest_api_y_fastapi/3-proyecto/starter` como vault en Obsidian (**Manage vaults…** → **Open folder as vault**).

### Paso 1 — Dependencias fijadas y lo que git no debe ver

1. **TODO de `dependencies`.** En `api/pyproject.toml`, la lista con versión exacta:
   ```toml
   dependencies = [
       "fastapi==0.165.0",
       "uvicorn==0.55.0",
       "psycopg[binary]==3.3.9",
       "pyyaml==6.0.3",
   ]
   ```
2. **TODO del grupo `dev`.** Debajo, en lugar del comentario:
   ```toml
   [dependency-groups]
   dev = [
       "pytest==9.1.1",
       "httpx==0.28.1",
   ]
   ```
3. **TODO de `[tool.uv]`.** En lugar del último comentario:
   ```toml
   [tool.uv]
   exclude-newer = "2026-12-01T00:00:00Z"
   ```
   Comprueba que el archivo es TOML válido y lo que leerá el autograding:
   ```bash
   vaultcheck toml $V/api/pyproject.toml | jq -c '[.project.dependencies[], .["dependency-groups"].dev[]], .tool.uv'
   ```
   Salida:
   ```text
   ["fastapi==0.165.0","uvicorn==0.55.0","psycopg[binary]==3.3.9","pyyaml==6.0.3","pytest==9.1.1","httpx==0.28.1"]
   {"exclude-newer":"2026-12-01T00:00:00Z"}
   ```
4. **El lockfile.**
   ```bash
   (cd $V/api && uv lock && uv sync --frozen -q)
   ```
   Algo como:
   ```text
   Using CPython 3.12.3 interpreter at: /usr/bin/python3
   Resolved 28 packages in 726ms
   ```
   `uv.lock` fija también las 22 dependencias indirectas, con hash. Desde ahora `uv sync --frozen` instala exactamente eso.
5. **Lo que no va a git.** `uv sync` creó `api/.venv/` (cientos de MB que cualquiera recrea con `uv sync`), Python dejará `__pycache__/` y en un servidor tendrías un `.env` con claves. Añade al final del `.gitignore` del vault:
   ```text
   # Entorno y cachés de Python de api/: uv sync los vuelve a crear.
   .venv/
   __pycache__/
   .pytest_cache/
   # Claves de la API y de la base de datos: nunca a git.
   .env
   ```
   ```bash
   git -C $V check-ignore api/.venv/x api/vaultapi/__pycache__/x.pyc api/.env
   git -C $V status --short
   ```
   Salida:
   ```text
   api/.venv/x
   api/vaultapi/__pycache__/x.pyc
   api/.env
    M .gitignore
   ?? api/
   ```
   Commit:
   ```bash
   git -C $V add .gitignore api/pyproject.toml api/uv.lock
   git -C $V commit -qm "chore(api): dependencias fijadas y lockfile"
   ```
   (sin salida)

### Paso 2 — El esquema

**TODOs de `api/schema.sql`.** Escribe las dos tablas y el índice como en la [teoría 04](../1-teoria/04-indexar-el-vault-en-postgresql.md) y el lab 04 (paso 4): `notes` con `path` como clave primaria, `title`, `type`, `status`, `created date`, `tags text[]`, `properties jsonb`, `body`, `mtime timestamptz` y `search` generada con `to_tsvector('spanish', title || ' ' || body)`; el índice GIN; y `links` con `ON DELETE CASCADE`. Todo con `IF NOT EXISTS`. Compruébalo dos veces seguidas:
```bash
dsn=$(./scripts/postgres.sh temp)
psql "$dsn" -qX -f $V/api/schema.sql && psql "$dsn" -qX -f $V/api/schema.sql; echo $?
```
Salida (los números de línea dependen de tu archivo):
```text
psql:bootcamp/week-15-uri_rest_api_y_fastapi/3-proyecto/starter/api/schema.sql:14: NOTICE:  relation "notes" already exists, skipping
psql:bootcamp/week-15-uri_rest_api_y_fastapi/3-proyecto/starter/api/schema.sql:17: NOTICE:  relation "notes_search_idx" already exists, skipping
psql:bootcamp/week-15-uri_rest_api_y_fastapi/3-proyecto/starter/api/schema.sql:24: NOTICE:  relation "links" already exists, skipping
0
```

### Paso 3 — El indexador

1. **TODO del `UPSERT`** en `api/vaultapi/index.py`: `INSERT ... ON CONFLICT (path) DO UPDATE` con parámetros con nombre (lab 04, paso 5).
2. **TODO de cada nota**: `type`, `status` y `created` salen de `n["properties"]`; `created` pasa por `to_date()`; `properties` va con `json.dumps(..., default=str)`.
3. **TODO de las notas borradas**: `DELETE FROM notes WHERE path <> ALL(%s)` y `removed = cur.rowcount`; devuelve `removed`.
4. **TODO de los enlaces**: borra `links` e inserta los `n["links"]` de cada nota.

Indexa tu vault y compáralo con `vaultcheck`:
```bash
(cd $V/api && DATABASE_URL="$dsn" uv run python -m vaultapi.index ..)
vaultcheck notes $V
psql "$dsn" -tAX -c "SELECT count(*) FILTER (WHERE type IS NULL OR status IS NULL OR created IS NULL) FROM notes WHERE path LIKE 'domain/%'"
```
Algo como (los dos primeros números son iguales; el tercero, siempre 0):
```text
{"indexed": 41, "removed": 0}
41
0
```
Ejecuta el indexador otra vez: `"removed": 0` y el mismo `indexed`. Commit:
```bash
git -C $V add api/schema.sql api/vaultapi
git -C $V commit -qm "feat(api): esquema e indexador del vault en PostgreSQL"
```
(sin salida)

### Paso 4 — La API y sus pruebas

1. **TODO de `obsidian_uri`** en `api/vaultapi/main.py`: `OBSIDIAN_VAULT` o el nombre de la carpeta del vault, y `quote(..., safe="")` para los dos valores (lab 05, paso 5).
2. **TODOs de las rutas**: `GET /notes` con `type`, `status`, `tag` y `limit`; `GET /notes/{path:path}` con `links`, `backlinks`, `properties` y `uri`, y 404; `GET /search`; `GET /tags`; `POST /index` con `X-API-Key` comparada con `secrets.compare_digest` (lab 05, pasos 3 a 8). Todo valor que llega de fuera va como parámetro `%s`.
3. **TODO de las pruebas** en `api/tests/test_api.py`: 12 o más además de las dos que trae, una por comportamiento de la lista del TODO. Puedes cambiar el vault de prueba (`NOTES`) por notas de tu dominio; las pruebas no deben depender de tu vault real.

```bash
(cd $V/api && DATABASE_URL=$(/bc-obsidian/scripts/postgres.sh temp) uv run pytest -q -p no:cacheprovider | tail -1)
```
Algo como (14 o más, ninguna fallida):
```text
18 passed, 1 warning in 1.02s
```
Pruébala contra **tu** vault como la verá el autograding:
```bash
d=$(./scripts/vaultapi.sh cached $V) && u=$(cat $d/url)
curl -s $u/health; echo
curl -s $u/tags | jq -c '.[:3]'
```
Algo como (tus números y tus tags):
```text
{"status":"ok","notes":41}
[{"tag":"type/concept","count":12},{"tag":"status/draft","count":9},{"tag":"type/source","count":5}]
```
`vaultapi.sh cached` crea una base temporal, indexa y deja la API escuchando dentro del contenedor; imprime la carpeta con su URL. Si cambias el vault, la siguiente llamada crea otra. Para usarla desde tu navegador, sal del contenedor y en la raíz del repositorio:
```bash
docker compose --profile api run --rm --service-ports api bootcamp/week-15-uri_rest_api_y_fastapi/3-proyecto/starter
```
y abre `http://localhost:8000/docs` (lab 05, paso 11). Vuelve al laboratorio con `docker compose run --rm lab` y define `V` de nuevo. Commits:
```bash
git -C $V add api/vaultapi/main.py
git -C $V commit -qm "feat(api): consultas, búsqueda y reindexado con FastAPI"
git -C $V add api/tests
git -C $V commit -qm "test(api): pruebas contra PostgreSQL"
```
(sin salida)

### Paso 5 — Fuera del vault, y reglas para agentes

1. **Obsidian no debe mostrar `api/`.** **Settings → Files and links → Excluded files → Manage** → escribe `api/` → **Add** → cierra la ventana. Comprueba:
   ```bash
   jq -c .userIgnoreFilters $V/.obsidian/app.json
   ```
   Salida:
   ```text
   ["api/"]
   ```
   La búsqueda, el grafo y **Quick switcher** dejan de ver lo que haya en `api/`.
2. **Quartz no debe publicarla.** En `publish/quartz.config.yaml`, añade `- api` a `ignorePatterns`:
   ```bash
   vaultcheck yaml $V/publish/quartz.config.yaml | jq -c .configuration.ignorePatterns
   ```
   Algo como (tu lista de la semana 14, más `api`):
   ```text
   ["private","templates",".obsidian","publish","api"]
   ```
3. **`AGENTS.md`.** Crea en Obsidian una nota `AGENTS` en la **raíz** del vault (no en `inbox/`: muévela si cae ahí). Escribe las reglas de **tu** vault, con estas secciones (adapta el ejemplo a tus carpetas, tipos y tags):
   ```markdown
   # AGENTS.md

   Reglas de este vault para cualquier agente de IA (o persona) que lea o escriba en él.

   ## Carpetas

   | Carpeta | Para qué |
   |---------|----------|
   | `inbox/` | Captura rápida. Toda nota nueva empieza aquí |
   | `domain/` | Notas del dominio, una idea por nota, ya revisadas |
   | `maps/` | MOCs que enlazan las notas de `domain/` |
   | `api/` | Código de la API. No es parte del vault |

   ## Properties obligatorias

   Toda nota de `domain/` lleva `type`, `status` y `created` (fecha ISO). Los tags van en `tags`, en inglés, kebab-case y jerárquicos.

   ## Cómo trabajar (CODE)

   1. Capture: lo nuevo va a `inbox/` con `status: draft`.
   2. Organize: mueve notas de `inbox/` solo cuando te lo pidan.
   3. Distill: resume arriba, sin borrar el texto original.
   4. Express: los textos largos van a `inbox/` para revisión.

   ## Límites

   - Nunca borres notas: cambia su `status` y avisa.
   - No toques `.obsidian/` ni `api/.env`.
   - Antes de terminar, `vaultcheck broken-links . --strict` sin salida, y un commit.
   ```
   Las rutas y nombres van entre comillas invertidas: así no cuentan como tags ni enlaces. Comprueba:
   ```bash
   for w in inbox/ domain/ type status created; do grep -qF "$w" $V/AGENTS.md && echo "ok $w"; done
   vaultcheck broken-links $V --strict
   ```
   Salida:
   ```text
   ok inbox/
   ok domain/
   ok type
   ok status
   ok created
   ```
4. **Una consulta tuya.** Añade a `AGENTS.md` una sección `## Consultar el vault sin Obsidian` con una consulta a tu API que tenga sentido en tu dominio (por ejemplo, `GET /notes?type=source&status=draft` para "fuentes por leer") y qué responde.

Commits:
```bash
git -C $V add .obsidian/app.json publish/quartz.config.yaml
git -C $V commit -qm "chore: api/ fuera de Obsidian y de Quartz"
git -C $V add AGENTS.md
git -C $V commit -qm "docs: AGENTS.md con las reglas del vault para agentes"
```
(sin salida)

### Paso 6 — Historial limpio y verificación

```bash
git -C $V status --short
git -C $V log --oneline | head -6
```
Algo como (la primera orden no imprime nada; los hashes son otros):
```text
d4e5f6a docs: AGENTS.md con las reglas del vault para agentes
c3d4e5f chore: api/ fuera de Obsidian y de Quartz
b2c3d4e test(api): pruebas contra PostgreSQL
a1b2c3d feat(api): consultas, búsqueda y reindexado con FastAPI
9f8e7d6 feat(api): esquema e indexador del vault en PostgreSQL
8e7d6c5 chore(api): dependencias fijadas y lockfile
```
Si `status` muestra algo, decide: o va a un commit o va al `.gitignore`. Después:
```bash
./scripts/verificar-semana.sh 15
```
Salida:
```text
Semana 15 — URI, CLI, Local REST API, MCP y FastAPI

  ✅ domain/ tiene al menos 21 notas con type, status y created
  ✅ Ningún enlace interno roto en el vault, tampoco a encabezados ni bloques
  ✅ Cada dependencia de api/pyproject.toml está fijada con == y hay exclude-newer
  ✅ Las versiones son las de docs/stack-versions.md (FastAPI, uvicorn, psycopg, PyYAML, pytest, httpx)
  ✅ api/uv.lock existe y coincide con pyproject.toml
  ✅ schema.sql se carga dos veces sin error y crea la columna search (tsvector) con índice GIN y links con ON DELETE CASCADE
  ✅ Las pruebas de api/tests pasan contra PostgreSQL (14 o más)
  ✅ El índice tiene una fila por cada nota del vault
  ✅ Las notas de domain/ tienen type, status y created en sus columnas
  ✅ links tiene 21 enlaces o más y todos apuntan a notas que existen en el índice
  ✅ La nota más enlazada tiene en el índice los mismos backlinks que cuenta vaultcheck
  ✅ Indexar dos veces deja el mismo número de notas y de enlaces
  ✅ Una nota borrada del vault desaparece del índice al reindexar
  ✅ GET /health responde status ok y el número de notas indexadas
  ✅ GET /notes?type= devuelve todas las notas de ese tipo y solo esas
  ✅ GET /notes/{ruta} devuelve la nota con links, backlinks y su URI obsidian://open
  ✅ Una nota que no existe responde 404
  ✅ GET /search?q= encuentra una nota de domain/ por la palabra más larga de su título
  ✅ GET /tags devuelve cada tag del vault con su número de notas
  ✅ POST /index exige la API key: 401 sin ella o con otra, y con ella reindexa todo
  ✅ Obsidian excluye api/ (Excluded files) y Quartz no la publica (ignorePatterns)
  ✅ AGENTS.md en la raíz explica a los agentes las carpetas inbox/ y domain/ y las properties type, status y created
  ✅ git ignora .venv, __pycache__ y .env, y ninguno está en el repositorio
  ✅ El código, el esquema, el lockfile y las pruebas de la API están en git
  ✅ No quedan cambios sin commit
  ✅ Todos los commits tienen mensaje tipo feat:, fix:, docs:, chore:, refactor: o test: (un Revert de git también vale)

26/26 comprobaciones superadas.
```

## Entrega

- El repositorio del vault (`3-proyecto/starter`) con `api/`, `AGENTS.md` y el historial.
- La base de datos no se entrega: quien corrige la recrea con `./scripts/vaultapi.sh cached`.
- En `AGENTS.md`, la sección de la consulta propia (paso 5).

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 05 — Una API con FastAPI](../2-practicas/lab-05-api-con-fastapi/README.md) | [Rúbrica de evaluación](../rubrica-evaluacion.md) → |

[↑ Semana 15](../README.md)
