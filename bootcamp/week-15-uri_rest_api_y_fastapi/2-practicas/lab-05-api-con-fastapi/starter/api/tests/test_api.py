"""Pruebas de la API contra un PostgreSQL real (DATABASE_URL) y un vault de prueba."""
import os

import psycopg
import pytest
from fastapi.testclient import TestClient

from vaultapi.index import index_vault
from vaultapi.main import app

NOTES = {
    "domain/Luna.md": "---\ntype: concept\nstatus: draft\ncreated: 2026-11-03\ntags: [astro/luna]\n---\nCráteres y mares. Ver [[Marte]].\n",
    "domain/Marte.md": "---\ntype: object\nstatus: done\ncreated: 2026-11-04\n---\nPlaneta rojo, vecino de la [[Luna]]. #astro/planeta\n",
    "maps/Mapa del cielo.md": "---\ntype: moc\nstatus: done\ncreated: 2026-11-05\n---\n- [[Luna]]\n- [[Marte]]\n- [[No existe]]\n",
    "inbox/Roto.md": "---\ntype: [sin cerrar\n---\nYAML roto, pero la nota se indexa.\n",
    "inbox/Codigo.md": "```\n[[Luna]] #no-es-tag\n```\n",
}


@pytest.fixture
def vault(tmp_path):
    for rel, text in NOTES.items():
        f = tmp_path / "Mi vault" / rel
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text(text, encoding="utf-8")
    return tmp_path / "Mi vault"


@pytest.fixture
def conn(vault, monkeypatch):
    monkeypatch.setenv("VAULT_PATH", str(vault))
    monkeypatch.setenv("API_KEY", "clave-de-prueba")
    monkeypatch.delenv("OBSIDIAN_VAULT", raising=False)
    with psycopg.connect(os.environ["DATABASE_URL"]) as c:
        c.execute("DROP TABLE IF EXISTS links, notes")
        index_vault(c, vault)
        yield c


@pytest.fixture
def client(conn):
    return TestClient(app)


def count(conn, table):
    return conn.execute(f"SELECT count(*) FROM {table}").fetchone()[0]


def test_health(client):
    assert client.get("/health").json() == {"status": "ok", "notes": 5}


def test_404(client):
    assert client.get("/notes/no/existe.md").status_code == 404


# TODO (lab 05): al menos 12 pruebas más, una por comportamiento:
#   properties en columnas, YAML roto que no detiene el índice, solo enlaces resueltos,
#   código que no cuenta como enlace ni tag, cada filtro de /notes, detalle con backlinks,
#   URI codificada, búsqueda con y sin resultados, /tags, /index sin clave,
#   reindexar sin cambios y nota borrada que desaparece.
