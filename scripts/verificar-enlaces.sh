#!/usr/bin/env bash
# Verifica la integridad estructural del bootcamp:
#   1. Nombres de carpeta week-NN-slug y lab-NN-slug bien formados.
#   2. Enlaces relativos en markdown que resuelven a una ruta real.
#   3. Seccion "Navegacion" en el README de cada semana publicada y tabla
#      anterior/siguiente al pie del resto de sus documentos.
#   4. Diagramas de 0-assets/: solo SVG (ningun .md) y cada SVG enlazado
#      desde algun .md.
#   5. checks.json valido como JSON.
#   6. Todo .sh con shebang `env bash`, `set -euo pipefail` y bit de ejecucion.
#   7. Archivos de teoria de semanas publicadas con 800 palabras o menos.
#   8. Los JSON de los starter/ (.obsidian/*.json, *.canvas) son validos.
#
# Las comprobaciones 3, 7 y 8 solo se aplican a las semanas marcadas con ✅ en
# bootcamp/README.md: una semana todavia sin refactorizar fallaria por diseno.
#
# Uso: scripts/verificar-enlaces.sh
# Salida: lista de problemas encontrados; exit code 1 si hay al menos uno.

set -u
cd "$(dirname "$0")/.." || exit 1

fail=0

# Semanas ya refactorizadas, segun el indice de bootcamp/README.md.
publicadas=$(grep -oE '^\| \[[0-9]{2}\]\(([a-z0-9_-]+)/README\.md\).*\| ✅ \|$' bootcamp/README.md 2>/dev/null \
             | sed -E 's/^\| \[[0-9]{2}\]\(([a-z0-9_-]+)\/README\.md\).*/\1/')

esta_publicada() {
  # $1 = ruta que contiene el slug de la semana
  local ruta="$1" slug
  for slug in $publicadas; do
    case "$ruta" in *"$slug"*) return 0 ;; esac
  done
  return 1
}

if [ -z "$publicadas" ]; then
  echo "AVISO: ninguna semana marcada como ✅ en bootcamp/README.md."
  echo "       Se omiten las comprobaciones 3, 7 y 8."
fi

echo "== 1. Nombres de carpeta =="
while IFS= read -r d; do
  name=$(basename "$d")
  if ! [[ "$name" =~ ^week-[0-9]{2}-[a-z0-9_]+$ ]]; then
    echo "NOMBRE INVALIDO (week): $d"
    fail=1
  fi
done < <(find bootcamp -mindepth 1 -maxdepth 1 -type d -iname "week-*")
while IFS= read -r d; do
  name=$(basename "$d")
  if ! [[ "$name" =~ ^lab-[0-9]{2}-[a-z0-9-]+$ ]]; then
    echo "NOMBRE INVALIDO (lab): $d"
    fail=1
  fi
done < <(find bootcamp -path "*/2-practicas/*" -mindepth 3 -maxdepth 3 -type d -iname "lab-*")

echo "== 2. Enlaces relativos en markdown =="
# No parsea markdown de verdad: quita los bloques ``` y ~~~, el codigo en
# linea (los ejemplos de sintaxis no son enlaces) y busca "](...)".
while IFS= read -r f; do
  content=$(awk '/^ *(```|~~~)/{c=!c; next} !c' "$f" | sed 's/`[^`]*`//g')
  while IFS= read -r link; do
    [ -z "$link" ] && continue
    clean="${link%%#*}"
    [ -z "$clean" ] && continue
    case "$clean" in http*|\<http*|ws*|mailto:*|\#*|/*) continue ;; esac
    dir=$(dirname "$f")
    resolved=$(realpath -m "$dir/$clean")
    if [ ! -e "$resolved" ]; then
      echo "ENLACE ROTO: $f -> $link"
      fail=1
    fi
  done < <(printf '%s\n' "$content" | grep -oE '\]\([^)]+\)' | sed -E 's/^\]\(//;s/\)$//')
# .claude/ y .github/ contienen plantillas con rutas de ejemplo que no resuelven
# por diseno; PLANTILLA-SEMANA.md tambien.
done < <(find . -iname "*.md" -not -path "./.git/*" -not -path "./trabajo/*" -not -path "*/node_modules/*" \
           -not -path "./.claude/*" -not -path "./.github/*" \
           -not -name "PLANTILLA-SEMANA.md")

echo "== 3. Navegacion en README de cada semana publicada =="
while IFS= read -r rm; do
  esta_publicada "$rm" || continue
  if ! grep -q "Navegación" "$rm"; then
    echo "SIN NAVEGACION: $rm"
    fail=1
  fi
done < <(find bootcamp -mindepth 2 -maxdepth 2 -iname "README.md")
# El resto de documentos de la semana (teoría, labs, proyecto, rúbrica,
# recursos, glosario) llevan al pie la tabla anterior/siguiente que escribe
# scripts/generar-navegacion.sh; los README de starter/ y solucion/ no.
while IFS= read -r doc; do
  esta_publicada "$doc" || continue
  if ! grep -q '^<!-- nav -->$' "$doc"; then
    echo "SIN TABLA ANTERIOR/SIGUIENTE (scripts/generar-navegacion.sh NN): $doc"
    fail=1
  fi
done < <(find bootcamp -mindepth 3 -name "*.md" -not -path "*/starter/*" -not -path "*/solucion/*" -not -path "*/0-assets/*" -not -path "*/trabajo/*" -not -path "*/node_modules/*")

echo "== 4. Diagramas SVG en 0-assets/ =="
while IFS= read -r d; do
  echo "DIAGRAMA EN MARKDOWN (debe ser .svg, ver CLAUDE.md): $d"
  fail=1
done < <(find bootcamp -path "*/0-assets/*" -name "*.md" 2>/dev/null)
while IFS= read -r svg; do
  if ! grep -rqF "$(basename "$svg")" --include="*.md" bootcamp README.md README_EN.md; then
    echo "SVG HUERFANO (no enlazado desde ningun .md): $svg"
    fail=1
  fi
done < <(find bootcamp assets -iname "*.svg" 2>/dev/null)

echo "== 5. checks.json valido =="
if command -v jq >/dev/null 2>&1; then
  while IFS= read -r cj; do
    if ! jq -e . "$cj" > /dev/null 2>&1; then
      echo "JSON INVALIDO: $cj"
      fail=1
    fi
  done < <(find bootcamp -name "checks.json")
else
  echo "AVISO: jq no esta instalado, no se validan los checks.json"
fi

echo "== 6. Cabecera de los scripts bash =="
while IFS= read -r sh; do
  if [ "$(head -1 "$sh")" != "#!/usr/bin/env bash" ]; then
    echo "SHEBANG INCORRECTO (debe ser '#!/usr/bin/env bash'): $sh"
    fail=1
  fi
  if ! grep -q 'set -euo pipefail' "$sh"; then
    echo "SIN 'set -euo pipefail': $sh"
    fail=1
  fi
  if [ ! -x "$sh" ]; then
    echo "SIN BIT DE EJECUCION (chmod +x): $sh"
    fail=1
  fi
done < <(find scripts -name "*.sh" 2>/dev/null)

echo "== 7. Extension de los archivos de teoria (<= 800 palabras) =="
while IFS= read -r t; do
  esta_publicada "$t" || continue
  n=$(awk '/^<!-- nav -->$/{exit} /^```/{c=!c; next} !c' "$t" | wc -w)
  if [ "$n" -gt 800 ]; then
    echo "TEORIA DEMASIADO LARGA ($n palabras de prosa, max 800): $t"
    fail=1
  fi
done < <(find bootcamp -path "*/1-teoria/*" -name "*.md" 2>/dev/null)

echo "== 8. Los starter/ son vaults legibles =="
# Un JSON de .obsidian roto hace que Obsidian ignore la config en silencio; un
# .canvas roto no abre. Salvo labs rotos a proposito ("roto"/"rota"/"debug"/"depurar").
while IFS= read -r f; do
  esta_publicada "$f" || continue
  case "$f" in *rot[oa]*|*debug*|*depurar*) continue ;; esac
  if ! jq -e . "$f" >/dev/null 2>&1; then
    echo "JSON INVALIDO EN STARTER: $f"; fail=1
  fi
done < <(find bootcamp -path "*/starter/*" -not -path "*/node_modules/*" -type f \( -name "*.json" -o -name "*.canvas" \) -not -name tsconfig.json 2>/dev/null)

if [ "$fail" -eq 0 ]; then
  echo "OK: sin problemas detectados."
fi
exit "$fail"
