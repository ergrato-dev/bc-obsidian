#!/usr/bin/env bash
#
# vaultapi.sh — arranca la API de la semana 15 (VAULT/api) en el laboratorio.
#
# Uso: ./scripts/vaultapi.sh serve VAULT    la API en 0.0.0.0:8000 (servicio "api"
#                                           de compose.yaml, con la base del servicio "db")
#      ./scripts/vaultapi.sh cached VAULT   para el autograding: indexa VAULT en una
#                                           base temporal, deja la API escuchando en
#                                           127.0.0.1 e imprime una carpeta con url,
#                                           dsn y key. Una vez por contenido del vault.
#
# Instala las dependencias con uv sync --frozen: exactamente las de api/uv.lock.

set -euo pipefail

RAIZ="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cmd="${1:-}"
vault="${2:-}"
if [[ -z "$vault" || ! -f "$vault/api/pyproject.toml" ]]; then
  sed -n '3,12p' "${BASH_SOURCE[0]}" | sed 's|^# \?||'
  exit 2
fi
vault="$(cd "$vault" && pwd)"
export VAULT_PATH="$vault"

case "$cmd" in
  serve)
    cd "$vault/api"
    uv sync --frozen --quiet
    # Indexa al arrancar: sin esto, la API empieza con la base vacía y cada consulta da 500.
    uv run --frozen python -m vaultapi.index "$vault"
    # 0.0.0.0 dentro del contenedor; compose.yaml solo lo publica en 127.0.0.1.
    exec uv run --frozen uvicorn vaultapi.main:app --host 0.0.0.0 --port 8000
    ;;
  cached)
    # Huella del contenido (sin git, entornos ni cachés de Python).
    key=$(cd "$vault" && find . \( -name .git -o -name .venv -o -name __pycache__ -o -name .pytest_cache \) -prune \
      -o -type f -print0 | sort -z | xargs -0 sha256sum | sha256sum | cut -c1-16)
    d=/tmp/vaultapi-$key
    if [[ -f $d/url ]] && curl -sf "$(cat "$d/url")/health" >/dev/null; then
      echo "$d"; exit 0
    fi
    rm -rf "$d"; mkdir -p "$d"
    cd "$vault/api"
    uv sync --frozen --quiet
    dsn=$("$RAIZ/scripts/postgres.sh" temp)
    echo "$dsn" >"$d/dsn"
    echo "check-$key" >"$d/key"
    DATABASE_URL="$dsn" uv run --frozen --quiet python -m vaultapi.index "$vault" >"$d/index.log" 2>&1
    port=$(python3 -c 'import socket; s = socket.socket(); s.bind(("127.0.0.1", 0)); print(s.getsockname()[1])')
    # En segundo plano y sin heredar la salida: quien llama lee esta con $(...).
    DATABASE_URL="$dsn" API_KEY="check-$key" setsid uv run --frozen --quiet \
      uvicorn vaultapi.main:app --host 127.0.0.1 --port "$port" </dev/null >"$d/api.log" 2>&1 &
    for _ in $(seq 50); do
      if curl -sf "http://127.0.0.1:$port/health" >/dev/null; then
        echo "http://127.0.0.1:$port" >"$d/url"
        echo "$d"; exit 0
      fi
      sleep 0.2
    done
    echo "la API no arrancó: $d/api.log" >&2
    exit 1
    ;;
  *)
    sed -n '3,12p' "${BASH_SOURCE[0]}" | sed 's|^# \?||'
    exit 2
    ;;
esac
