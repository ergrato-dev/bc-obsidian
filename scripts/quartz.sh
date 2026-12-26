#!/usr/bin/env bash
#
# quartz.sh — Quartz 5.3.1 fijado, instalado con pnpm y listo para compilar un vault.
#
# Uso (dentro del laboratorio):
#   ./scripts/quartz.sh setup                     instala Quartz en trabajo/quartz
#   ./scripts/quartz.sh build VAULT [--config ARCHIVO] [--out CARPETA]
#                                                 compila VAULT y deja el sitio en CARPETA
#                                                 (trabajo/sitio). Sin --config usa la
#                                                 configuración por defecto de Quartz
#   ./scripts/quartz.sh serve [SITIO] [PUERTO]    sirve SITIO en el puerto (8080)
#   ./scripts/quartz.sh cached VAULT              (autograding) compila una vez por contenido
#                                                 e imprime la carpeta del sitio
#
# Versión, commit y lockfile están fijados en docs/stack-versions.md. Nunca se
# usa la rama de Quartz ni npm: el commit se comprueba y el lockfile de pnpm
# (lab/quartz/pnpm-lock.yaml) se instala con --frozen-lockfile.

set -euo pipefail

RAIZ="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
QUARTZ_TAG=v5.3.1
QUARTZ_COMMIT=5a740b3ae06569c5d67a911fcd58cb1353db8110
DIR="$RAIZ/trabajo/quartz"

setup() {
  if [[ ! -d "$DIR/.git" ]]; then
    mkdir -p "$RAIZ/trabajo"
    git clone -q -c advice.detachedHead=false --depth 1 --branch "$QUARTZ_TAG" https://github.com/jackyzha0/quartz.git "$DIR"
  fi
  # Si el commit no coincide, la etiqueta fue movida: no se instala nada.
  if [[ "$(git -C "$DIR" rev-parse HEAD)" != "$QUARTZ_COMMIT" ]]; then
    echo "El commit de $QUARTZ_TAG no es $QUARTZ_COMMIT: no instalo." >&2
    exit 1
  fi
  cp "$RAIZ/lab/quartz/pnpm-lock.yaml" "$RAIZ/lab/quartz/pnpm-workspace.yaml" "$DIR/"
  (cd "$DIR" && pnpm install --frozen-lockfile --reporter=silent)
  echo "Quartz $QUARTZ_TAG listo en trabajo/quartz"
}

build() {
  local vault="${1:?falta VAULT}" config="" sitio="$RAIZ/trabajo/sitio"
  shift
  while (( $# )); do
    case "$1" in
      --config) config="${2:?falta el archivo}"; shift 2 ;;
      --out)    sitio="${2:?falta la carpeta}"; shift 2 ;;
      *) echo "opción desconocida: $1" >&2; exit 1 ;;
    esac
  done
  [[ -d "$DIR/node_modules" ]] || setup
  mkdir -p "$sitio"
  sitio="$(cd "$sitio" && pwd)"
  # Quartz respeta los .gitignore del vault Y de todas las carpetas padre hasta la
  # raíz del repositorio: un vault dentro de trabajo/ (ignorado por este repo) daría
  # 0 notas. Se compila una copia fuera del repo, con su .git para las fechas.
  local copia
  copia="$(mktemp -d)"
  # copia es local: se expande ahora porque al salir del script ya no existe.
  # shellcheck disable=SC2064
  trap "rm -rf '$copia'" EXIT
  cp -a "$vault/." "$copia/"
  local args=(build -d "$copia" -o "$sitio")
  [[ -n "$config" ]] && args+=(-C "$(cd "$(dirname "$config")" && pwd)/$(basename "$config")")
  (cd "$DIR" && pnpm quartz "${args[@]}")
}

# Sitio compilado y guardado por contenido: los checks del autograding lo piden
# muchas veces y así se compila una sola. Imprime la carpeta; sale con 1 si no compila.
cached() {
  local vault="${1:?falta VAULT}" key out
  key="$(cd "$vault" && find . \( -path ./.git -o -path ./.obsidian \) -prune -o -type f -print0 \
         | sort -z | xargs -0 sha256sum | sha256sum | cut -c1-16)"
  out="$RAIZ/trabajo/sitio-check/$key"
  if [[ ! -e "$out.rc" ]]; then
    mkdir -p "$RAIZ/trabajo/sitio-check"
    if [[ -f "$vault/publish/quartz.config.yaml" ]] &&
       build "$vault" --config "$vault/publish/quartz.config.yaml" --out "$out" >"$out.log" 2>&1; then
      echo 0 >"$out.rc"
    else
      echo 1 >"$out.rc"
    fi
  fi
  echo "$out"
  [[ "$(cat "$out.rc")" == 0 ]]
}

serve() {
  local sitio="${1:-$RAIZ/trabajo/sitio}" puerto="${2:-8080}"
  # Quartz genera file.html y enlaza sin extensión; python no lo resuelve, por eso
  # se usa un servidor que prueba .html (ver docs de hosting de Quartz).
  python3 "$RAIZ/scripts/servir-sitio.py" "$sitio" "$puerto"
}

case "${1:-}" in
  setup) setup ;;
  build) shift; build "$@" ;;
  cached) shift; cached "$@" ;;
  serve) shift; serve "$@" ;;
  *)     sed -n '3,18p' "${BASH_SOURCE[0]}" | sed 's|^# \?||'; exit 1 ;;
esac
