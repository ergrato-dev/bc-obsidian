# Lab 03 — Un informe del vault con jq

⏱ Duración estimada: ~90 min

## Objetivo

Escribir `informe.sh`, que lee lo que sabe el MetadataCache (con `vaultcheck cache`) y genera la nota `maps/Estado del vault.md`: notas por carpeta y por `status`, las más enlazadas, las huérfanas, los enlaces sin resolver y los tags.

## Contexto

- `starter/` es el vault de astronomía limpio: ocho notas en `domain/`, dos mapas, un canvas y una base.
- `vaultcheck cache` imprime en JSON lo mismo que `app.metadataCache` le da a un plugin (semana 17): `files` (frontmatter, enlaces, encabezados, tags de cada nota), `resolvedLinks` y `unresolvedLinks`. Es la misma fuente que usa `companion-health` en el proyecto.
- Es la segunda de las tres formas de ver el estado del vault de la teoría [02](../../1-teoria/02-mantener-el-vault-vivo.md): un informe que se genera cuando quieres y se puede comparar entre semanas.

## Instrucciones

0. Dentro del laboratorio (`docker compose run --rm lab`):
   ```bash
   L=bootcamp/week-20-proyecto_integrador/2-practicas/lab-03-informe-del-vault-con-jq
   cp -a $L/starter $L/trabajo
   cd $L/trabajo
   ```
   (sin salida)

1. **Qué hay en el cache.**
   ```bash
   vaultcheck cache . | jq -c keys
   vaultcheck cache . | jq '.files["domain/Luna.md"]'
   vaultcheck cache . | jq -c '.resolvedLinks["maps/Mapa del equipo.md"]'
   ```
   Salida:
   ```text
   ["files","resolvedLinks","unresolvedLinks"]
   {
     "frontmatter": {
       "type": "object",
       "status": "done",
       "created": "2026-10-20",
       "tags": [
         "topic/solar-system"
       ]
     },
     "embeds": [
       {
         "link": "luna-llena.png",
         "original": "![[luna-llena.png]]"
       }
     ],
     "headings": [
       {
         "heading": "Luna",
         "level": 1
       },
       {
         "heading": "Qué buscar",
         "level": 2
       }
     ]
   }
   {"domain/Binoculares 10x50.md":1,"domain/Telescopio refractor.md":1}
   ```
   `resolvedLinks` va de nota a nota: para cada nota, a qué rutas enlaza y cuántas veces. Los enlaces **de entrada** de una nota no están escritos en ningún sitio: se calculan dando la vuelta a este objeto. Es lo que hace el panel de backlinks de Obsidian.

2. **Una consulta antes del script.** Notas por carpeta: las claves de `files` son rutas; te quedas con lo que va antes de la primera `/` y cuentas.
   ```bash
   vaultcheck cache . | jq -r '.files | keys | map(split("/") | if length > 1 then .[0] + "/" else "(raíz)" end) | group_by(.) | .[] | "- \(.[0]) \(length)"'
   ```
   Salida:
   ```text
   - (raíz) 1
   - domain/ 8
   - journal/ 1
   - maps/ 2
   - templates/ 1
   ```
   `group_by` junta los iguales en listas; `length` de cada lista es la cuenta. El resto de secciones son la misma idea con otras rutas del JSON.

3. **El script.** Crea `informe.sh` en la carpeta `trabajo/`:
   ```bash
   #!/usr/bin/env bash
   # Escribe maps/Estado del vault.md con lo que sabe el MetadataCache (vaultcheck cache).
   # Uso: ./informe.sh RUTA_DEL_VAULT
   V=${1:?falta la ruta del vault}
   R="maps/Estado del vault.md"
   # El informe no se cuenta a sí mismo: sus enlaces cambiarían los números en cada ejecución.
   C=$(vaultcheck cache "$V" | jq --arg r "$R" 'del(.files[$r], .resolvedLinks[$r], .unresolvedLinks[$r])')

   {
     echo "---"
     echo "type: report"
     echo "generated: $(date +%F)"
     echo "---"
     echo "# Estado del vault"
     echo
     echo "> [!warning] Nota generada por informe.sh"
     echo "> Lo que escribas aquí se pierde en la siguiente ejecución."
     echo
     echo "## Notas por carpeta"
     echo
     jq -r '.files | keys | map(split("/") | if length > 1 then .[0] + "/" else "(raíz)" end)
       | group_by(.) | .[] | "- \(.[0]) \(length)"' <<<"$C"
     echo
     echo "## domain/ por status"
     echo
     jq -r '[.files | to_entries[] | select(.key | startswith("domain/")) | .value.frontmatter.status // "none"]
       | group_by(.) | .[] | "- \(.[0]): \(length)"' <<<"$C"
     echo
     echo "## Las cinco más enlazadas"
     echo
     jq -r '[.resolvedLinks | to_entries[] | .key as $s | .value | keys[] | select(. != $s)]
       | group_by(.) | map({nota: .[0], entradas: length}) | sort_by(-.entradas, .nota) | .[:5][]
       | "- [[\(.nota | split("/") | last | sub("\\.md$"; ""))]]: \(.entradas)"' <<<"$C"
     echo
     echo "## Huérfanas de domain/"
     echo
     # Sin [[ ]]: si el informe las enlazara, dejarían de ser huérfanas.
     jq -r '.resolvedLinks as $r | [$r | to_entries[] | .key as $s | .value | keys[] | select(. != $s)] as $in
       | [.files | keys[] | select(startswith("domain/"))
          | select(. as $f | ($in | index($f) | not) and ([$r[$f] // {} | keys[] | select(. != $f)] | length == 0))]
       | if length == 0 then "Ninguna." else .[] | "- `\(.)`" end' <<<"$C"
     echo
     echo "## Enlaces sin resolver"
     echo
     jq -r '[.unresolvedLinks | to_entries[] | .key as $s | .value | keys[] | "- `\(.)`, desde [[\($s | sub("\\.md$"; ""))]]"]
       | if length == 0 then "Ninguno." else .[] end' <<<"$C"
     echo
     echo "## Tags"
     echo
     jq -r '[.files[] | (.frontmatter.tags // []) + (.tags // []) | .[] | ltrimstr("#")]
       | group_by(.) | map("- #\(.[0]): \(length)") | .[]' <<<"$C"
   } > "$V/$R"
   echo "Escrito $R"
   ```
   Las tres decisiones que no son de `jq`:
   - **El informe no se cuenta a sí mismo** (`del(...)` al principio): enlaza a cinco notas, y en la siguiente ejecución esas cinco tendrían un enlace de entrada más.
   - **Las huérfanas van sin `[[ ]]`**: si el informe las enlazara, dejarían de ser huérfanas.
   - **Los enlaces sin resolver, tampoco**: `[[Oposición]]` en el informe sería un enlace roto más.

   Ejecútalo:
   ```bash
   chmod +x informe.sh
   ./informe.sh .
   cat "maps/Estado del vault.md"
   ```
   Salida (algo como; `generated` es la fecha de hoy):
   ```text
   Escrito maps/Estado del vault.md
   ---
   type: report
   generated: 2026-12-15
   ---
   # Estado del vault

   > [!warning] Nota generada por informe.sh
   > Lo que escribas aquí se pierde en la siguiente ejecución.

   ## Notas por carpeta

   - (raíz) 1
   - domain/ 8
   - journal/ 1
   - maps/ 2
   - templates/ 1

   ## domain/ por status

   - done: 4
   - draft: 1
   - review: 3

   ## Las cinco más enlazadas

   - [[Binoculares 10x50]]: 5
   - [[Pléyades]]: 4
   - [[Contaminación lumínica]]: 3
   - [[Júpiter]]: 3
   - [[Telescopio refractor]]: 3

   ## Huérfanas de domain/

   Ninguna.

   ## Enlaces sin resolver

   Ninguno.

   ## Tags

   - #topic/deep-sky: 1
   - #topic/equipment: 2
   - #topic/sky-conditions: 2
   - #topic/solar-system: 4
   ```

4. **El mismo resultado cada vez.** Un informe que cambia sin que cambie el vault no sirve para comparar:
   ```bash
   ./informe.sh . > /dev/null; md5sum "maps/Estado del vault.md"
   ./informe.sh . > /dev/null; md5sum "maps/Estado del vault.md"
   ```
   Las dos sumas coinciden (cambian de un día a otro por `generated`). Prueba a quitar el `del(...)` del script: la segunda ejecución da otra suma, porque las más enlazadas suben. Vuelve a ponerlo.

5. **Que el informe encuentre algo.** Crea dos notas de prueba desde la terminal:
   ```bash
   printf -- '---\ntype: object\nstatus: draft\ncreated: 2026-12-15\ntags:\n  - topic/solar-system\n---\n# Marte\n\nSolo merece la pena cerca de la oposición. Ver [[Oposición]].\n' > domain/Marte.md
   printf -- '---\ntype: object\nstatus: draft\ncreated: 2026-12-15\n---\n# Cometa\n\nPendiente de escribir.\n' > domain/Cometa.md
   ./informe.sh . > /dev/null
   sed -n '/^## domain/,/^## Tags/p' "maps/Estado del vault.md"
   ```
   Salida:
   ```text
   ## domain/ por status

   - done: 4
   - draft: 3
   - review: 3

   ## Las cinco más enlazadas

   - [[Binoculares 10x50]]: 5
   - [[Pléyades]]: 4
   - [[Contaminación lumínica]]: 3
   - [[Júpiter]]: 3
   - [[Telescopio refractor]]: 3

   ## Huérfanas de domain/

   - `domain/Cometa.md`
   - `domain/Marte.md`

   ## Enlaces sin resolver

   - `Oposición`, desde [[domain/Marte]]

   ## Tags
   ```
   `Marte` enlaza a `Oposición` y aun así es huérfana: un enlace a una nota que no existe no une `Marte` con nada. Obsidian piensa igual.

6. **En Obsidian.** Abre el vault (**Open folder as vault** → `trabajo` de este lab) y `maps/Estado del vault.md` en vista de lectura: el callout de aviso, los enlaces de las más enlazadas funcionan y las huérfanas salen como código. Compara con **Graph view** con **Orphans** activado: aparecen `Marte` y `Cometa`. Arregla las dos: enlaza `Marte` desde `maps/Mapa del cielo.md` y crea la nota `Oposición` (o quita el enlace), y borra `Cometa`. Vuelve a ejecutar `./informe.sh .`: las secciones vuelven a decir `Ninguna.` y `Ninguno.`

## Criterios de éxito

- [ ] `informe.sh` en `trabajo/` genera `maps/Estado del vault.md` con las seis secciones (paso 3)
- [ ] Dos ejecuciones seguidas dan el mismo archivo (paso 4)
- [ ] Con las notas de prueba, el informe muestra las dos huérfanas y el enlace sin resolver; arregladas, vuelve a `Ninguna.` (pasos 5 y 6)
- [ ] Puedes explicar por qué el informe no se cuenta a sí mismo y por qué las huérfanas van sin `[[ ]]`

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 02 — La revisión semanal](../lab-02-revision-semanal/README.md) | [Lab 04 — Copia de seguridad y restauración](../lab-04-copia-y-restauracion/README.md) → |

[↑ Semana 20](../../README.md)
