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
