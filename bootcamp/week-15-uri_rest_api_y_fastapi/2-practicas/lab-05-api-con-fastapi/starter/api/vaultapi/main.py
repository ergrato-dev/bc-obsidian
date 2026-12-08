"""API de solo lectura sobre el índice: uv run uvicorn vaultapi.main:app"""
import os
import secrets
from pathlib import Path
from urllib.parse import quote

import psycopg
from fastapi import Depends, FastAPI, Header, HTTPException
from psycopg.rows import dict_row

from vaultapi.index import index_vault

app = FastAPI(title="vault-api")


def db():
    """Una conexión por petición; se cierra al responder."""
    with psycopg.connect(os.environ["DATABASE_URL"], row_factory=dict_row) as conn:
        yield conn


def vault_path() -> str:
    return os.environ.get("VAULT_PATH", "..")


def obsidian_uri(path: str) -> str:
    """Enlace obsidian://open que abre la nota en Obsidian."""
    # TODO (lab 05): vault = OBSIDIAN_VAULT o el nombre de la carpeta de vault_path();
    #   file = la ruta sin .md. Codifica los dos con quote(..., safe="").
    raise NotImplementedError


@app.get("/health")
def health(conn=Depends(db)):
    n = conn.execute("SELECT count(*) AS n FROM notes").fetchone()["n"]
    return {"status": "ok", "notes": n}


# TODO (lab 05): GET /notes con filtros opcionales type, status y tag, y limit (100 por defecto).
# TODO (lab 05): GET /notes/{path:path} con links, backlinks, properties y uri; 404 si no existe.
# TODO (lab 05): GET /search?q= con websearch_to_tsquery('spanish', ...) ordenado por ts_rank.
# TODO (lab 05): GET /tags con cada tag y su número de notas.
# TODO (lab 05): POST /index que reindexa solo con la cabecera X-API-Key igual a API_KEY (401 si no).
