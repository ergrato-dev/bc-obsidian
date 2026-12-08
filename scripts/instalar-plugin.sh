#!/usr/bin/env bash
#
# instalar-plugin.sh — instala un community plugin en un vault con la version
# fijada en docs/stack-versions.md y comprueba su SHA-256.
#
# Uso: ./scripts/instalar-plugin.sh PLUGIN VAULT
#      ./scripts/instalar-plugin.sh dataview bootcamp/week-09-community_plugins_y_dataview/3-proyecto/starter
#
# Por que no el boton Install de Obsidian: instala siempre la ultima version,
# sin elegirla ni comprobarla. Un plugin es codigo con acceso a todo tu disco;
# aqui se descarga una version concreta y, si un archivo no coincide con su
# hash, no se copia nada al vault.
#
# Deja los archivos en VAULT/.obsidian/plugins/PLUGIN/ y anade PLUGIN a
# VAULT/.obsidian/community-plugins.json (la lista de plugins activados).

set -euo pipefail

if [[ $# -ne 2 ]]; then
  echo "uso: $0 PLUGIN VAULT" >&2
  exit 2
fi
plugin="$1"
vault="$2"

# repo, version y hash de cada archivo de la release. Para fijar otra version:
# docs/stack-versions.md, "Comprobar la fecha de una version".
case "$plugin" in
  dataview)
    repo=blacksmithgu/obsidian-dataview
    version=0.5.68
    hashes="794e9eaede73920bb8d54b0eda4f5de2182d698cc638774500f24f14bcd4da0b  main.js
9235db47112da81b85591c79ecb9ae2574e5e72207056e976472f90616286185  manifest.json
3306dd9032e00f989ba7233a37fd255bc4d3f4340cee661762e952f3f6aa1de9  styles.css"
    ;;
  templater-obsidian)
    repo=SilentVoid13/Templater
    version=2.26.0
    hashes="0acd45cfdb3a7337e2bef511699bc1f819dc64645ad3480df33579d42d2dcbaa  main.js
91c9fa8510082fffa0b3d022aac4986e3b392295b1126e847ead7ed7289169b8  manifest.json
67a6dd2d1d6dedca1287c334ca884ec4196433f71ca47388a0bd3eac14cf8b5f  styles.css"
    ;;
  obsidian-tasks-plugin)
    repo=obsidian-tasks-group/obsidian-tasks
    version=8.6.0
    hashes="500f8106d05ddb483bbfec135cac7948022bf6ba7386d1851b28f4d087866e8f  main.js
2efc88df9e973247360d486b420791c266c8824516919303b948d0192e159127  manifest.json
d70d8ebd41fc23bfd5d59873b1a93ed9554b154546a3e637bd4e042e62d1cf23  styles.css"
    ;;
  quickadd)
    repo=chhoumann/quickadd
    version=2.33.3
    hashes="4bd82a3b4c1016383e322c2a0f7d012956125101cb74ac71db22802bb43c2567  main.js
c045df3bf9601eef8a8f84335f65cd5c424cecee61ac3b3819f994a9a3aece6c  manifest.json
349a2972e2e274fbe6293a4479200114c5057a148c8f3edf3716d437ff89d39e  styles.css"
    ;;
  obsidian-livesync)
    repo=vrtmrz/obsidian-livesync
    version=1.0.50
    hashes="f1e22262d10adf2bfee42edba5853afc427ae4f393115e17d58f909413b22d27  main.js
00010e7ccf600208b0089b565c4808abc718a99895b3172c2058d22af447ac2e  manifest.json
b6af9d214c08f00583eb3fe35a291bed19a88c9ce4ef9e778c2df0afb3f3ab7d  styles.css"
    ;;
  obsidian-local-rest-api)
    repo=coddingtonbear/obsidian-local-rest-api
    version=5.5.2
    hashes="90494b6444c5fede5d12f97346aab839265b5c7a09520fe87b4efc22360b6cd8  main.js
2ce46dfa1ee9b6150dd8dd0dbcc68636ee15d5433f9a3fa24e9b6cc8446ebe25  manifest.json
19956deaf4d14142381f81fdf92cae8241fd0aa08a1a3a5464b0d007bae1924d  styles.css"
    ;;
  *)
    echo "plugin desconocido: $plugin (disponibles: dataview, templater-obsidian, obsidian-tasks-plugin, quickadd, obsidian-livesync, obsidian-local-rest-api)" >&2
    exit 2
    ;;
esac

if [[ ! -d "$vault/.obsidian" ]]; then
  echo "no es un vault (falta $vault/.obsidian)" >&2
  exit 1
fi

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

echo "Descargando $plugin $version de github.com/$repo"
for f in $(cut -d' ' -f3 <<<"$hashes"); do
  curl -fsSL -o "$tmp/$f" "https://github.com/$repo/releases/download/$version/$f"
done
(cd "$tmp" && sha256sum -c <<<"$hashes")

dest="$vault/.obsidian/plugins/$plugin"
mkdir -p "$dest"
cp "$tmp"/* "$dest/"

# Sin este paso el plugin queda instalado pero apagado.
list="$vault/.obsidian/community-plugins.json"
[[ -f "$list" ]] || echo '[]' >"$list"
jq --arg p "$plugin" '. + [$p] | unique' "$list" >"$tmp/list.json"
mv "$tmp/list.json" "$list"

echo "Instalado en $dest"
