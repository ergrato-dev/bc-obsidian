# Lab 03 — PostgreSQL con psql

⏱ Duración estimada: ~90 min

## Objetivo

Crear a mano, en una base de prueba, el esquema que guardará tu vault: una tabla de notas con tags (`text[]`), frontmatter (`jsonb`) y búsqueda en español (`tsvector` + índice GIN), y una tabla de enlaces de la que salen los backlinks. Cada decisión del esquema la compruebas con una consulta.

## Contexto

- Por qué estas tablas y estos tipos: [teoría 04](../../1-teoria/04-indexar-el-vault-en-postgresql.md).
- La imagen del laboratorio trae PostgreSQL 16. `./scripts/postgres.sh temp` crea una base nueva y vacía cada vez y escribe su dirección (DSN). Vive dentro del contenedor: al salir, desaparece. Es para practicar sin miedo.
- Esta semana la imagen cambió: si no la reconstruiste, hazlo en el paso 0.

## Instrucciones

0. En la terminal de tu equipo, en la raíz del repositorio:
   ```bash
   docker compose build lab
   docker compose run --rm lab
   ```
   La primera orden tarda unos minutos si la imagen es de la semana 14. Dentro del contenedor:
   ```bash
   dsn=$(./scripts/postgres.sh temp)
   echo $dsn
   ```
   Algo como (el número cambia cada vez):
   ```text
   postgresql:///t_1796758196094723659?host=/tmp/pg-temp
   ```
   Sin usuario ni contraseña: la base solo acepta conexiones por un socket dentro del contenedor.

1. **Conéctate.** Todo lo que sigue usa `psql "$dsn" -c "..."`: una orden SQL por comando.
   ```bash
   psql "$dsn" -c "SELECT current_user, current_database() LIKE 't_%' AS temporal;"
   ```
   Salida:
   ```text
    current_user | temporal 
   --------------+----------
    alumno       | t
   (1 row)
   ```

2. **La tabla de notas.** La clave primaria es la ruta: en un vault no hay dos archivos con la misma.
   ```bash
   psql "$dsn" -c "CREATE TABLE notes (path text PRIMARY KEY, title text NOT NULL, type text, tags text[] NOT NULL DEFAULT '{}', properties jsonb NOT NULL DEFAULT '{}', body text NOT NULL DEFAULT '');"
   ```
   Salida:
   ```text
   CREATE TABLE
   ```

3. **Tres notas.** Un `text[]` se escribe `'{a,b}'` y un `jsonb`, como JSON entre comillas simples:
   ```bash
   psql "$dsn" -c "INSERT INTO notes (path, title, type, tags, properties, body) VALUES
     ('domain/Luna.md', 'Luna', 'object', '{astro/luna}', '{\"type\": \"object\", \"distance_km\": 384400}', 'Los mares de la Luna son llanuras de basalto.'),
     ('domain/Júpiter.md', 'Júpiter', 'object', '{astro/planeta}', '{\"type\": \"object\", \"moons\": 95}', 'Sus cuatro lunas grandes se ven con binoculares.'),
     ('domain/Escala de Bortle.md', 'Escala de Bortle', 'concept', '{}', '{\"type\": \"concept\"}', 'Mide el brillo del cielo nocturno de 1 a 9.');"
   ```
   Salida:
   ```text
   INSERT 0 3
   ```

4. **Consulta por columna, por property y por tag.**
   ```bash
   psql "$dsn" -c "SELECT path, type FROM notes WHERE type = 'object' ORDER BY path;"
   psql "$dsn" -c "SELECT title, properties->>'moons' AS moons FROM notes WHERE properties ? 'moons';"
   psql "$dsn" -c "SELECT path FROM notes WHERE 'astro/luna' = ANY(tags);"
   psql "$dsn" -c "SELECT tag, count(*) FROM notes, unnest(tags) AS tag GROUP BY tag ORDER BY tag;"
   ```
   Salida:
   ```text
          path        |  type  
   -------------------+--------
    domain/Júpiter.md | object
    domain/Luna.md    | object
   (2 rows)

     title  | moons 
   ---------+-------
    Júpiter | 95
   (1 row)

         path      
   ----------------
    domain/Luna.md
   (1 row)

         tag      | count 
   ---------------+-------
    astro/luna    |     1
    astro/planeta |     1
   (2 rows)
   ```
   `type` es una columna; `moons` solo existe en el `jsonb` (`->>` lo lee como texto, `?` pregunta si está). `unnest` convierte el array en filas: así se cuentan los tags.

5. **Insertar dos veces.** Repite una ruta:
   ```bash
   psql "$dsn" -c "INSERT INTO notes (path, title) VALUES ('domain/Luna.md', 'Luna');"
   ```
   Salida:
   ```text
   ERROR:  duplicate key value violates unique constraint "notes_pkey"
   DETAIL:  Key (path)=(domain/Luna.md) already exists.
   ```
   Un indexador que hace esto falla la segunda vez que se ejecuta. El *upsert* lo arregla:
   ```bash
   psql "$dsn" -c "INSERT INTO notes (path, title, type) VALUES ('domain/Luna.md', 'Luna', 'concept') ON CONFLICT (path) DO UPDATE SET type = EXCLUDED.type;"
   psql "$dsn" -c "SELECT path, type FROM notes ORDER BY path;"
   ```
   Salida:
   ```text
   INSERT 0 1
               path            |  type   
   ----------------------------+---------
    domain/Escala de Bortle.md | concept
    domain/Júpiter.md          | object
    domain/Luna.md             | concept
   (3 rows)
   ```
   `EXCLUDED` es la fila que intentabas insertar: la que ya estaba se actualiza con sus valores.

6. **Texto en español.** Compara los dos diccionarios:
   ```bash
   psql "$dsn" -c "SELECT to_tsvector('spanish', 'Sus cuatro lunas grandes se ven con binoculares');"
   psql "$dsn" -c "SELECT to_tsvector('simple', 'Sus cuatro lunas grandes se ven con binoculares');"
   psql "$dsn" -c "SELECT websearch_to_tsquery('spanish', 'lunas -saturno');"
   ```
   Salida:
   ```text
                       to_tsvector                    
   ---------------------------------------------------
    'binocular':8 'cuatr':2 'grand':4 'lun':3 'ven':6
   (1 row)

                                      to_tsvector                                   
   ---------------------------------------------------------------------------------
    'binoculares':8 'con':7 'cuatro':2 'grandes':4 'lunas':3 'se':5 'sus':1 'ven':6
   (1 row)

    websearch_to_tsquery 
   ----------------------
    'lun' & !'saturn'
   (1 row)
   ```
   `spanish` quita "sus", "se", "con" y reduce cada palabra a su raíz: "lunas" y "luna" son `lun`. `simple` solo pasa a minúsculas. El número es la posición de la palabra.

7. **Columna generada e índice GIN.**
   ```bash
   psql "$dsn" -c "ALTER TABLE notes ADD COLUMN search tsvector GENERATED ALWAYS AS (to_tsvector('spanish', title || ' ' || body)) STORED;"
   psql "$dsn" -c "SELECT path, ts_rank(search, query) AS rank FROM notes, websearch_to_tsquery('spanish', 'luna') AS query WHERE search @@ query ORDER BY rank DESC;"
   psql "$dsn" -c "CREATE INDEX notes_search_idx ON notes USING gin (search);"
   ```
   Salida:
   ```text
   ALTER TABLE
          path        |    rank     
   -------------------+-------------
    domain/Luna.md    | 0.075990885
    domain/Júpiter.md |  0.06079271
   (2 rows)

   CREATE INDEX
   ```
   Júpiter aparece porque habla de sus "lunas". Luna va primero: la palabra está en el título y en el texto.

   Con tres notas, PostgreSQL prefiere leerlas todas antes que usar el índice. Para ver que el índice funciona, prohíbele leer la tabla entera en esta consulta:
   ```bash
   psql "$dsn" -c "SET enable_seqscan = off;" -c "EXPLAIN (COSTS OFF) SELECT path FROM notes WHERE search @@ websearch_to_tsquery('spanish', 'luna');"
   ```
   Salida:
   ```text
   SET
                        QUERY PLAN                     
   ----------------------------------------------------
    Bitmap Heap Scan on notes
      Recheck Cond: (search @@ '''lun'''::tsquery)
      ->  Bitmap Index Scan on notes_search_idx
            Index Cond: (search @@ '''lun'''::tsquery)
   (4 rows)
   ```

8. **Enlaces y backlinks.**
   ```bash
   psql "$dsn" -c "CREATE TABLE links (source text REFERENCES notes (path) ON DELETE CASCADE, target text NOT NULL, PRIMARY KEY (source, target));"
   psql "$dsn" -c "INSERT INTO links VALUES ('domain/Júpiter.md', 'domain/Luna.md'), ('domain/Luna.md', 'domain/Júpiter.md');"
   psql "$dsn" -c "SELECT source FROM links WHERE target = 'domain/Luna.md';"
   ```
   Salida:
   ```text
   CREATE TABLE
   INSERT 0 2
         source       
   -------------------
    domain/Júpiter.md
   (1 row)
   ```
   Esa última consulta son los **backlinks** de Luna: la misma tabla, leída al revés.

9. **Borrar una nota.**
   ```bash
   psql "$dsn" -c "DELETE FROM notes WHERE path = 'domain/Júpiter.md';"
   psql "$dsn" -c "SELECT * FROM links;"
   ```
   Salida:
   ```text
   DELETE 1
        source     |      target       
   ----------------+-------------------
    domain/Luna.md | domain/Júpiter.md
   (1 row)
   ```
   `ON DELETE CASCADE` borró el enlace **de** Júpiter a Luna. Pero queda el enlace **a** Júpiter, que ya no existe: es un enlace roto, como en Obsidian cuando borras una nota. Por eso el indexador del lab 04 rehace la tabla `links` entera en cada ejecución.

10. **Mira el resultado.**
    ```bash
    psql "$dsn" -c "\d notes"
    ```
    Salida (recortada a la derecha):
    ```text
                    Table "public.notes"
       Column   |   Type   | Collation | Nullable | Default
    ------------+----------+-----------+----------+---------------------------------------
     path       | text     |           | not null | 
     title      | text     |           | not null | 
     type       | text     |           |          | 
     tags       | text[]   |           | not null | '{}'::text[]
     properties | jsonb    |           | not null | '{}'::jsonb
     body       | text     |           | not null | ''::text
     search     | tsvector |           |          | generated always as (to_tsvector('spanish'::regconfig, ...
    Indexes:
        "notes_pkey" PRIMARY KEY, btree (path)
        "notes_search_idx" gin (search)
    Referenced by:
        TABLE "links" CONSTRAINT "links_source_fkey" FOREIGN KEY (source) REFERENCES notes(path) ON DELETE CASCADE
    ```
    Copia estas órdenes `CREATE` en un archivo tuyo: en el lab 04 las convertirás en `schema.sql`, con `IF NOT EXISTS` y las columnas `status`, `created` y `mtime`.

11. **Pregunta tuya.** Escribe la consulta que lista las notas sin tags (pista: `cardinality(tags) = 0`) y otra que cuenta notas por `type` (`GROUP BY type`). Ejecútalas y anota en tu cuaderno qué devuelve cada una.

## Criterios de éxito

- [ ] `notes` tiene `tags text[]`, `properties jsonb` y `search tsvector` generado (pasos 2 y 7).
- [ ] Sabes leer una property del `jsonb` y filtrar por tag (paso 4).
- [ ] Viste el error de clave duplicada y lo resolviste con `ON CONFLICT` (paso 5).
- [ ] Puedes explicar por qué "lunas" encuentra "luna" con `spanish` y no con `simple` (paso 6).
- [ ] El plan de `EXPLAIN` usa `notes_search_idx` (paso 7).
- [ ] Los backlinks salen de `links` leída al revés, y viste qué deja `ON DELETE CASCADE` (pasos 8 y 9).
- [ ] Tus dos consultas propias funcionan (paso 11).

## Si algo falla

| Síntoma | Causa probable | Arreglo |
|---|---|---|
| `postgres.sh: No such file` o `initdb: command not found` | Imagen de la semana 14 | `docker compose build lab` (paso 0) |
| `psql: error: ... No such file or directory` | Saliste del contenedor y `$dsn` es de otra sesión | Repite `dsn=$(./scripts/postgres.sh temp)` |
| `syntax error at or near` | Comillas: el SQL va entre comillas dobles y los textos entre simples | Copia la orden entera desde el bloque |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 02 — Local REST API y MCP](../lab-02-local-rest-api-y-mcp/README.md) | [Lab 04 — El indexador](../lab-04-indexador/README.md) → |

[↑ Semana 15](../../README.md)
