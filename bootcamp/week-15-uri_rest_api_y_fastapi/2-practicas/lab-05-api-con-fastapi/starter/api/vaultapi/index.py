"""Indexa el vault en PostgreSQL: uv run python -m vaultapi.index RUTA_DEL_VAULT"""
import json
import os
import sys
from pathlib import Path

import psycopg

from vaultapi.parse import read_notes, to_date

SCHEMA = Path(__file__).resolve().parent.parent / "schema.sql"

UPSERT = """
INSERT INTO notes (path, title, type, status, created, tags, properties, body, mtime)
VALUES (%(path)s, %(title)s, %(type)s, %(status)s, %(created)s, %(tags)s, %(properties)s, %(body)s, %(mtime)s)
ON CONFLICT (path) DO UPDATE SET
    title = EXCLUDED.title, type = EXCLUDED.type, status = EXCLUDED.status,
    created = EXCLUDED.created, tags = EXCLUDED.tags, properties = EXCLUDED.properties,
    body = EXCLUDED.body, mtime = EXCLUDED.mtime
"""


def index_vault(conn, root) -> dict:
    """Deja la base igual que el vault. Repetirlo no cambia nada."""
    notes = list(read_notes(root))
    conn.execute(SCHEMA.read_text())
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
    conn.commit()
    return {"indexed": len(notes), "removed": removed}


if __name__ == "__main__":
    root = sys.argv[1] if len(sys.argv) > 1 else os.environ.get("VAULT_PATH", "..")
    with psycopg.connect(os.environ["DATABASE_URL"]) as conn:
        print(json.dumps(index_vault(conn, root)))
