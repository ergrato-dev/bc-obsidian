#!/usr/bin/env bash
#
# verificar-semana.sh — autograding declarativo del bootcamp.
#
# Uso:
#   ./scripts/verificar-semana.sh 03        comprueba la Semana 03
#   ./scripts/verificar-semana.sh --doctor  comprueba tu entorno
#   ENTREGA=solucion ./scripts/verificar-semana.sh 03
#                                           comprueba la solucion de referencia
#                                           (repo privado, ver docs/autograding.md)
#
# Los checks corren dentro del laboratorio Docker (compose.yaml), asi todos
# obtienen el mismo resultado. Leen los archivos del vault: no hace falta
# tener Obsidian abierto.
#
# Este script no sabe nada de ninguna semana en concreto: lee las
# comprobaciones de bootcamp/week-NN-*/checks.json y las ejecuta. Si necesitas
# logica especifica de una semana, el sitio es el checks.json, nunca este
# archivo. El contrato completo esta en docs/autograding.md.

set -euo pipefail

RAIZ="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$RAIZ"

rojo()  { printf '\033[0;31m%s\033[0m\n' "$*"; }
verde() { printf '\033[0;32m%s\033[0m\n' "$*"; }
gris()  { printf '\033[0;90m%s\033[0m\n' "$*"; }

# ---------------------------------------------------------------------------
# --doctor: comprueba las dependencias antes de culpar al material
# ---------------------------------------------------------------------------
doctor() {
  local fallos=0

  comprobar() {
    local etiqueta="$1" resultado="$2" detalle="${3:-}"
    if [[ "$resultado" == ok ]]; then
      printf '  \033[0;32m✅\033[0m %-10s %s\n' "$etiqueta" "$detalle"
    else
      printf '  \033[0;31m❌\033[0m %-10s %s\n' "$etiqueta" "$detalle"
      fallos=$(( fallos + 1 ))
    fi
  }

  # Fuera del laboratorio solo hace falta Docker: el resto vive en la imagen.
  if [[ -z "${BC_OBSIDIAN_LAB:-}" ]]; then
    if command -v docker >/dev/null 2>&1 && docker info >/dev/null 2>&1; then
      comprobar "docker" ok "$(docker compose version 2>/dev/null | head -1)"
    else
      comprobar "docker" no "no disponible — el autograding corre en el laboratorio (docs/setup-entorno.md)"
    fi
  fi

  local herramienta
  for herramienta in bash jq git uv; do
    if command -v "$herramienta" >/dev/null 2>&1; then
      comprobar "$herramienta" ok "$("$herramienta" --version 2>&1 | head -1)"
    else
      comprobar "$herramienta" no "no instalado"
    fi
  done

  if vaultcheck --help >/dev/null 2>&1; then
    comprobar "vaultcheck" ok "scripts/vaultcheck"
  else
    comprobar "vaultcheck" no "no arranca — dentro del laboratorio: docker compose build"
  fi

  echo
  if (( fallos == 0 )); then
    verde "Todo listo."
    return 0
  fi
  rojo "$fallos comprobacion(es) del entorno fallaron."
  return 1
}

# Mismo checker para el estudiante, el instructor y CI. --frozen: nunca
# cambia uv.lock; si el entorno ya esta instalado (imagen del lab), no descarga nada.
vaultcheck() {
  # En el laboratorio, el comando de la imagen (usa el entorno /opt/vaultcheck).
  if [[ -n "${BC_OBSIDIAN_LAB:-}" ]]; then command vaultcheck "$@"; return; fi
  uv run --quiet --frozen --project "$RAIZ/scripts/vaultcheck" \
    python "$RAIZ/scripts/vaultcheck/vaultcheck.py" "$@"
}
export -f vaultcheck
export RAIZ

# ---------------------------------------------------------------------------
# Evaluacion de una asercion
#   exit0        el comando sale con 0
#   exit!=0      el comando sale distinto de 0
#   exit=N       el comando sale exactamente con N
#   stdout~RE    la salida casa con la expresion regular extendida RE
#   stdout!~RE   la salida NO casa con RE
# ---------------------------------------------------------------------------
evaluar() {
  local asercion="$1" codigo="$2" salida="$3"

  case "$asercion" in
    exit0)      [[ "$codigo" -eq 0 ]] ;;
    "exit!=0")  [[ "$codigo" -ne 0 ]] ;;
    exit=*)     [[ "$codigo" -eq "${asercion#exit=}" ]] ;;
    "stdout!~"*) ! grep -qE "${asercion#stdout!~}" <<<"$salida" ;;
    stdout~*)   grep -qE "${asercion#stdout~}" <<<"$salida" ;;
    *)
      rojo "ASERCION DESCONOCIDA: '$asercion'"
      gris "Validas: exit0, exit!=0, exit=N, stdout~RE, stdout!~RE"
      return 2
      ;;
  esac
}

# ---------------------------------------------------------------------------
# Ejecucion de una semana
# ---------------------------------------------------------------------------
verificar_semana() {
  local semana="$1" entrega="${ENTREGA:-starter}"

  if ! [[ "$semana" =~ ^[0-9]{2}$ ]]; then
    rojo "La semana se indica con dos digitos: 01, 02 ... 20"
    exit 1
  fi

  local dir
  dir=$(find "$RAIZ/bootcamp" -maxdepth 1 -type d -name "week-${semana}-*" | head -1)
  if [[ -z "$dir" ]]; then
    rojo "No existe la carpeta de la Semana $semana."
    exit 1
  fi

  if [[ ! -d "$dir/3-proyecto/$entrega" ]]; then
    rojo "No existe $dir/3-proyecto/$entrega."
    # Las soluciones viven en el repo privado; sin copiarlas no hay nada que corregir.
    [[ "$entrega" == solucion ]] &&
      gris "Las soluciones están en ergrato-dev/bc-instructor: ver docs/autograding.md"
    exit 1
  fi

  local archivo="$dir/checks.json"
  if [[ ! -f "$archivo" ]] || ! jq -e . "$archivo" >/dev/null 2>&1; then
    rojo "Falta o es invalido: $archivo"
    exit 1
  fi

  echo "Semana $semana — $(jq -r '.titulo' "$archivo")"
  echo

  local total pasados=0 i descripcion cmd asercion pista codigo salida
  total=$(jq '.checks | length' "$archivo")

  # Un jq por campo y no @tsv: @tsv duplica las barras invertidas y cambiaria
  # el significado de las regex de los checks.
  for (( i = 0; i < total; i++ )); do
    campo() { jq -r ".checks[$i].$1" "$archivo"; }
    descripcion=$(campo descripcion)
    cmd=$(campo cmd)
    asercion=$(campo assert)
    pista=$(campo pista)

    # Los marcadores dejan el checks.json independiente de rutas y plataforma.
    cmd=${cmd//\{semana\}/$dir}
    cmd=${cmd//\{raiz\}/$RAIZ}
    # El estudiante trabaja en starter/; el instructor valida solucion/.
    cmd=${cmd//\{proyecto\}/$dir/3-proyecto/$entrega}

    # `if` alrededor: con `set -e`, capturar el codigo de un comando que falla
    # a proposito requiere que la ejecucion este en un contexto condicional.
    if salida=$(bash -c "$cmd" 2>&1); then codigo=0; else codigo=$?; fi

    if evaluar "$asercion" "$codigo" "$salida"; then
      printf '  \033[0;32m✅\033[0m %s\n' "$descripcion"
      pasados=$(( pasados + 1 ))
    else
      printf '  \033[0;31m❌\033[0m %s\n' "$descripcion"
      printf '     \033[0;90mpista: %s\033[0m\n' "$pista"
    fi
  done

  echo
  if (( pasados == total )); then
    verde "$pasados/$total comprobaciones superadas."
    return 0
  fi
  rojo "$pasados/$total comprobaciones superadas."
  gris "Cada pista dice en que paso del proyecto se arregla."
  return 1
}

# ---------------------------------------------------------------------------
# Fuera del laboratorio, la semana se verifica dentro del contenedor.
if [[ -z "${BC_OBSIDIAN_LAB:-}" && "${1:-}" =~ ^[0-9]{2}$ ]]; then
  exec docker compose run --rm -T -e ENTREGA="${ENTREGA:-starter}" lab \
    ./scripts/verificar-semana.sh "$1"
fi

case "${1:-}" in
  --doctor)      doctor ;;
  -h|--help|"")  sed -n '3,19p' "${BASH_SOURCE[0]}" | sed 's|^# \?||' ;;
  *)             verificar_semana "$1" ;;
esac
