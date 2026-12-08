# Indexar el vault en PostgreSQL

Obsidian sabe responder "¿qué notas enlazan a Luna?" porque mantiene en memoria un índice de todo el vault (la **MetadataCache**). Si quieres esas respuestas sin Obsidian, necesitas tu propio índice: leer los archivos una vez, guardar lo que significan en una base de datos y consultarla con SQL.

![Del vault a la API: el indexador lee los archivos, los guarda en PostgreSQL y FastAPI responde consultas con enlaces obsidian:// de vuelta a la app](../0-assets/03-del-vault-a-la-api.svg)

## Por qué PostgreSQL

- Es libre, estable y corre en el mismo laboratorio (Ubuntu 24.04 trae la versión 16).
- Tiene tipos que encajan con una nota: **`text[]`** para los tags, **`jsonb`** para el frontmatter entero y **`tsvector`** para la búsqueda de texto en español.
- Un índice en SQL se puede consultar desde cualquier lenguaje, no solo desde tu API.

En el laboratorio, `./scripts/postgres.sh temp` crea una base vacía en segundos y te da su dirección (DSN). Para servir la API a tu equipo, `compose.yaml` trae el servicio `db`, con los datos en un volumen.

## El esquema

Dos tablas bastan:

```sql
CREATE TABLE IF NOT EXISTS notes (
    path text PRIMARY KEY,        -- domain/Luna.md: única en el vault
    title text NOT NULL,          -- el nombre del archivo sin .md
    type text, status text,       -- properties que se consultan mucho: columnas
    created date,
    tags text[] NOT NULL DEFAULT '{}',
    properties jsonb NOT NULL DEFAULT '{}',   -- el frontmatter completo
    body text NOT NULL DEFAULT '',
    mtime timestamptz NOT NULL,
    search tsvector GENERATED ALWAYS AS (to_tsvector('spanish', title || ' ' || body)) STORED
);
CREATE TABLE IF NOT EXISTS links (
    source text REFERENCES notes (path) ON DELETE CASCADE,
    target text NOT NULL,
    PRIMARY KEY (source, target)
);
```

- Las properties más usadas van en **columnas** (filtrar por `type` es rápido y claro). Todas, también las que no conoces, van en `properties` (`jsonb`): `properties->>'moons'` lee una y `properties ? 'moons'` pregunta si existe.
- Los **backlinks no se guardan**: son la misma tabla `links` leída al revés (`WHERE target = ...`). Guardar los dos sentidos sería duplicar datos que se pueden contradecir.
- `ON DELETE CASCADE` borra los enlaces salientes de una nota al borrar la nota.
- `IF NOT EXISTS` hace que el esquema se pueda ejecutar cada vez sin error.

## Búsqueda de texto en español

`to_tsvector('spanish', 'Sus cuatro lunas grandes')` devuelve `'cuatr':2 'grand':4 'lun':3`: quita palabras vacías (sus, se, con) y reduce cada palabra a su **raíz**. Por eso buscar "luna" encuentra "lunas". La consulta se escribe con `websearch_to_tsquery('spanish', 'lunas -saturno')`, que entiende la sintaxis de un buscador (comillas, `-` para excluir, `or`), y se ordena por relevancia con `ts_rank`.

La columna `search` es **generada**: PostgreSQL la recalcula solo cada vez que cambian `title` o `body`. Con un índice `GIN` sobre ella, buscar no recorre todas las notas.

## El indexador: idempotente

Indexar es: leer cada nota, sacar sus properties, tags y enlaces resueltos, y escribirlo. La regla de oro es que **ejecutarlo dos veces deje lo mismo**:

1. Cada nota se escribe con `INSERT ... ON CONFLICT (path) DO UPDATE` (un *upsert*): si ya existía, se actualiza en vez de duplicarse.
2. Las filas de notas que ya no están en el vault se borran (`DELETE ... WHERE path <> ALL(...)`).
3. Los enlaces se rehacen enteros. Calcular cuáles cambiaron es más código y más errores que borrarlos y volver a insertarlos.
4. Todo dentro de una transacción: si algo falla a mitad, la base queda como estaba.

## Leer como Obsidian

El índice solo sirve si coincide con lo que ves en la app. Las reglas difíciles (qué es un tag, qué enlace es roto, cómo se resuelve `[[Luna]]` por nombre, que el código y los comentarios `%% %%` no cuentan) ya las tiene `vaultcheck`. El starter trae `vaultapi/parse.py` con esas mismas reglas, así el autograding puede comparar tu índice con `vaultcheck` nota a nota. Tu trabajo empieza donde termina el parseo: decidir qué se guarda y cómo.

Dos decisiones más del parseo que verás en el índice:

- Un frontmatter con YAML roto **no detiene** el índice: la nota entra sin properties. Un indexador que se cae por una nota deja sin servicio a todas las demás.
- Solo se guardan enlaces **resueltos a notas**: un enlace roto no es un backlink de nadie, y un adjunto no es una nota.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Local REST API, MCP y agentes](03-local-rest-api-mcp-y-agentes.md) | [Teoría — Una API con FastAPI](05-una-api-con-fastapi.md) → |

[↑ Semana 15](../README.md)
