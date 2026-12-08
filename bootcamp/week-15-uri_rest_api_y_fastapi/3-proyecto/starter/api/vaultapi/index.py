"""Indexa el vault en PostgreSQL: uv run python -m vaultapi.index RUTA_DEL_VAULT"""
import json
import os
import sys
from pathlib import Path

import psycopg

from vaultapi.parse import read_notes, to_date

SCHEMA = Path(__file__).resolve().parent.parent / "schema.sql"

# TODO (paso 3): INSERT ... ON CONFLICT (path) DO UPDATE con parámetros con nombre
# (%(path)s, %(title)s, ...), para que indexar dos veces no duplique filas.
UPSERT = """
"""


def index_vault(conn, root) -> dict:
    """Deja la base igual que el vault. Repetirlo no cambia nada."""
    notes = list(read_notes(root))
    conn.execute(SCHEMA.read_text())
    # TODO (paso 3): cada nota con UPSERT. type, status y created salen de n["properties"];
    #   created pasa por to_date() y properties va como json.dumps(..., default=str).
    # TODO (paso 3): borra de notes las rutas que ya no están en el vault y cuenta cuántas.
    # TODO (paso 3): rehaz la tabla links con los n["links"] de cada nota.
    conn.commit()
    return {"indexed": len(notes), "removed": 0}


if __name__ == "__main__":
    root = sys.argv[1] if len(sys.argv) > 1 else os.environ.get("VAULT_PATH", "..")
    with psycopg.connect(os.environ["DATABASE_URL"]) as conn:
        print(json.dumps(index_vault(conn, root)))
