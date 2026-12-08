#!/usr/bin/env bash
#
# plugin.sh — compila el plugin vault-companion de un vault
# (.obsidian/plugins/vault-companion) en una copia aparte,
# una sola vez por contenido (autograding desde la semana 16).
#
# Uso:
#   ./scripts/plugin.sh cached VAULT   imprime la carpeta de la copia compilada
#                                      (con main.js y manifest.json); sale con 1 si
#                                      pnpm install --frozen-lockfile o pnpm build fallan
#
# Compilar en una copia evita tocar el vault del estudiante y comprueba que el
# plugin se construye solo con su código y su lockfile: sin el node_modules,
# el main.js ni el data.json del estudiante.
set -euo pipefail

RAIZ="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

[[ "${1:-}" == cached && -n "${2:-}" ]] || { echo "uso: plugin.sh cached VAULT" >&2; exit 2; }
src="$2/.obsidian/plugins/vault-companion"
[[ -f "$src/package.json" ]] || { echo "no existe $src/package.json" >&2; exit 1; }

hash=$(cd "$src" && find . -path ./node_modules -prune -o -type f ! -name main.js ! -name data.json -print0 | sort -z | xargs -0 sha256sum | sha256sum | cut -c1-16)
dir="$RAIZ/trabajo/plugin-check/$hash"

if [[ ! -f "$dir/ok" && ! -f "$dir/fail" ]]; then
  rm -rf "$dir"
  mkdir -p "$dir/vault-companion"
  (cd "$src" && tar --exclude=./node_modules --exclude=./main.js --exclude=./data.json -cf - .) | tar -xf - -C "$dir/vault-companion"
  if (cd "$dir/vault-companion" && pnpm install --frozen-lockfile --reporter=silent && pnpm build) >"$dir/build.log" 2>&1; then
    touch "$dir/ok"
  else
    touch "$dir/fail"
  fi
fi

if [[ -f "$dir/fail" ]]; then
  tail -20 "$dir/build.log" >&2
  exit 1
fi
echo "$dir/vault-companion"
