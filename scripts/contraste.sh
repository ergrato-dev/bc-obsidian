#!/usr/bin/env bash
#
# contraste.sh — relación de contraste WCAG entre dos colores hex.
#
# Uso: ./scripts/contraste.sh '#dadada' '#0d1117'
# Imprime la relación (4.5 o más es lo que pide WCAG AA para texto normal).
# Sin esto, un par de colores "que se ve bien" puede ser ilegible para otra persona.

set -euo pipefail

[[ $# -eq 2 ]] || { echo "uso: $0 '#texto' '#fondo'" >&2; exit 2; }

jq -n -r --arg a "$1" --arg b "$2" '
  def lum:
    ltrimstr("#") as $h
    | [range(0; 3)
       | ($h[2 * .: 2 * . + 2] | explode | map(if . >= 97 then . - 87 else . - 48 end))
       | (.[0] * 16 + .[1]) / 255
       | if . <= 0.03928 then . / 12.92 else pow((. + 0.055) / 1.055; 2.4) end]
    | .[0] * 0.2126 + .[1] * 0.7152 + .[2] * 0.0722;
  ($a | lum) as $x | ($b | lum) as $y
  | ([$x, $y] | max) as $hi | ([$x, $y] | min) as $lo
  | ((($hi + 0.05) / ($lo + 0.05)) * 10 | round) / 10'
