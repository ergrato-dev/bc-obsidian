-- Esquema del índice. El indexador lo ejecuta cada vez: todo con IF NOT EXISTS.

-- TODO (lab 04): tabla notes, una fila por nota.
--   path (clave primaria), title, type, status, created (date), tags (text[]),
--   properties (jsonb), body, mtime (timestamptz) y
--   search: tsvector generado con to_tsvector('spanish', title || ' ' || body).

-- TODO (lab 04): índice GIN sobre search.

-- TODO (lab 04): tabla links (source, target), clave primaria de las dos columnas.
--   source apunta a notes(path) y se borra con la nota (ON DELETE CASCADE).
