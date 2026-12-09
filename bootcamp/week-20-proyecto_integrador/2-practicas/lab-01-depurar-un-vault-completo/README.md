# Lab 01 — Depurar un vault completo

⏱ Duración estimada: ~90 min

## Objetivo

Escribir `auditoria.sh`, que revisa un vault capa por capa, y usarlo para encontrar y arreglar ocho errores repartidos por todo lo que aprendiste en el bootcamp: frontmatter, properties, enlaces, huérfanas, configuración, snippets, canvas y bases.

## Contexto

- `starter/` es un vault de astronomía con un error en cada capa. Obsidian lo abre sin quejarse: casi todos los errores son silenciosos (teoría [01](../../1-teoria/01-el-vault-como-sistema.md)).
- Arreglas **de abajo arriba**: primero el contenido, luego la configuración, al final las vistas. Un error de abajo produce síntomas arriba que desaparecen solos.
- `auditoria.sh` es la base de la auditoría del proyecto: guárdalo.

## Instrucciones

0. Dentro del laboratorio (`docker compose run --rm lab`):
   ```bash
   L=bootcamp/week-20-proyecto_integrador/2-practicas/lab-01-depurar-un-vault-completo
   cp -a $L/starter $L/trabajo
   cd $L/trabajo
   ```
   (sin salida). Todavía no abras el vault en Obsidian: hasta el paso 6, `app.json` está roto y Obsidian podría guardar encima sus valores de fábrica.

1. **El script de auditoría.** Crea `auditoria.sh` en la carpeta `trabajo/` con este contenido. Cada función revisa una capa con la herramienta que delata sus errores; `revisar` imprime `OK` o `FALLA` y el detalle:
   ```bash
   #!/usr/bin/env bash
   # Revisa un vault entero, capa por capa. Uso: ./auditoria.sh RUTA_DEL_VAULT
   V=${1:?falta la ruta del vault}
   fallos=0

   # Ejecuta una comprobación: OK si sale con 0; si no, FALLA y su salida, sangrada.
   revisar() {
     local nombre=$1
     shift
     if salida=$("$@" 2>&1); then
       echo "OK     $nombre"
     else
       echo "FALLA  $nombre"
       sed 's/^/         /' <<<"$salida"
       fallos=$((fallos + 1))
     fi
   }

   # Obsidian ignora en silencio un JSON roto: la configuración vuelve a la de fábrica.
   json() {
     local roto=0
     for f in "$V"/.obsidian/*.json "$V"/maps/*.canvas; do
       jq empty "$f" >/dev/null 2>&1 || { echo "${f#"$V"/}"; roto=1; }
     done
     return $roto
   }

   # Una tarjeta de nota cuyo archivo no existe sale en blanco en el canvas.
   canvas() {
     local roto=0 c f
     for c in "$V"/maps/*.canvas; do
       while IFS= read -r f; do
         [ -e "$V/$f" ] || { echo "${c#"$V"/}: $f"; roto=1; }
       done < <(jq -r '.nodes[] | select(.type == "file") | .file' "$c" 2>/dev/null)
     done
     return $roto
   }

   # Una nota de domain/ sin enlaces de entrada ni de salida no aparece en ningún recorrido.
   huerfanas() {
     ! vaultcheck orphans "$V" | grep '^domain/'
   }

   # Un snippet activado con un error deja de aplicar las reglas que siguen al error.
   snippets() {
     local s
     for s in $(jq -r '.enabledCssSnippets[]?' "$V/.obsidian/appearance.json"); do
       vaultcheck css "$V/.obsidian/snippets/$s.css" | jq -r 'select(.errors != []) | "\(.file): \(.errors[0])"' | grep . && return 1
     done
     return 0
   }

   revisar "JSON de .obsidian/ y canvas" json
   revisar "frontmatter" vaultcheck frontmatter "$V"
   revisar "properties de domain/" vaultcheck require-props "$V" --folder domain --keys type,status,created
   revisar "enlaces, con encabezados y bloques" vaultcheck broken-links "$V" --strict
   revisar "huérfanas de domain/" huerfanas
   revisar "tarjetas de los canvas" canvas
   revisar "bases" vaultcheck yaml "$V"/maps/*.base
   revisar "snippets activados" snippets
   echo "$fallos comprobaciones fallan."
   [ "$fallos" -eq 0 ]
   ```
   Dale permiso de ejecución y pásalo por el vault:
   ```bash
   chmod +x auditoria.sh
   ./auditoria.sh .
   ```
   Salida:
   ```text
   FALLA  JSON de .obsidian/ y canvas
            .obsidian/app.json
   FALLA  frontmatter
            domain/Saturno.md: linea 5: while parsing a flow sequence
   FALLA  properties de domain/
            domain/Pléyades.md: falta status
            domain/Saturno.md: falta type, status, created
   FALLA  enlaces, con encabezados y bloques
            domain/Júpiter.md -> Luna#Fases
   FALLA  huérfanas de domain/
            domain/Filtro lunar.md
   FALLA  tarjetas de los canvas
            maps/Cielo y equipo.canvas: domain/Telescopio.md
   FALLA  bases
            YAML invalido: while scanning for the next token
            found character '\t' that cannot start any token
              in "./maps/Catálogo.base", line 3, column 1
   FALLA  snippets activados
            ./.obsidian/snippets/fichas.css: linea 2: falta cerrar la regla '.ficha' con '}'
   8 comprobaciones fallan.
   ```
   Ocho errores, nueve síntomas: a `Saturno.md` le "faltan" tres properties que están escritas.

2. **Frontmatter (contenido).** Mira las primeras líneas de la nota:
   ```bash
   sed -n '1,6p' domain/Saturno.md
   ```
   Salida:
   ```text
   ---
   type: object
   status: review
   created: 2026-11-05
   tags: [topic/solar-system
   ---
   ```
   El `[` de `tags` abre una lista que nunca se cierra. Con el YAML roto, Obsidian no lee **ninguna** property de la nota: por eso `require-props` dice que le faltan las tres. Abre `domain/Saturno.md` con tu editor de texto y deja la property como lista de YAML:
   ```markdown
   ---
   type: object
   status: review
   created: 2026-11-05
   tags:
     - topic/solar-system
   ---
   ```
   Comprueba:
   ```bash
   ./auditoria.sh . | grep -A1 -E 'frontmatter|properties'
   ```
   Salida:
   ```text
   OK     frontmatter
   FALLA  properties de domain/
            domain/Pléyades.md: falta status
   ```
   Un arreglo, dos síntomas menos.

3. **Una property con otro nombre.** `Pléyades.md` tiene `Status: review`. Para Obsidian es otra property: la nota sale de cualquier filtro por `status`. Cambia `Status` por `status` en tu editor y comprueba:
   ```bash
   ./auditoria.sh . | grep properties
   ```
   Salida:
   ```text
   OK     properties de domain/
   ```

4. **Un enlace a un encabezado que no existe.**
   ```bash
   grep -n 'Luna#' domain/Júpiter.md
   grep -n '^## ' domain/Luna.md
   ```
   Salida:
   ```text
   12:Con un [[Telescopio refractor]] de 80 mm aparecen las bandas de nubes ecuatoriales. Como con las [[Luna#Fases|fases de la Luna]], lo que ves cambia de una noche a otra: las lunas galileanas se mueven.
   12:## Qué buscar
   ```
   `Luna.md` no tiene encabezado `Fases`: el enlace abre la nota, pero arriba. En `domain/Júpiter.md`, cambia `[[Luna#Fases|fases de la Luna]]` por `[[Luna#Qué buscar|fases de la Luna]]`. En Obsidian, al escribir `[[Luna#` te propone los encabezados que existen.

5. **Una nota huérfana.** `Filtro lunar.md` no enlaza a nada y nada la enlaza. Añade al final de `maps/Mapa del equipo.md`:
   ```markdown
   - [[Filtro lunar]]: para la Luna llena; quita brillo, no da detalle.
   ```
   Comprueba:
   ```bash
   ./auditoria.sh . | grep -E 'enlaces|huérfanas'
   ```
   Salida:
   ```text
   OK     enlaces, con encabezados y bloques
   OK     huérfanas de domain/
   ```

6. **Configuración: un JSON roto.**
   ```bash
   jq . .obsidian/app.json
   ```
   Salida:
   ```text
   jq: parse error: Expected another key-value pair at line 7, column 1
   ```
   La línea 6 termina en coma y no viene otra clave. JSON no admite esa coma final; Obsidian no muestra ningún error, simplemente no aplica este archivo: las notas nuevas irían a la raíz y no a `inbox/`. Abre `.obsidian/app.json` con tu editor (Obsidian no muestra la carpeta `.obsidian`), quita la coma de `"trashOption": "local",` y comprueba con `jq . .obsidian/app.json`: ahora imprime el JSON con colores.

   Ya puedes abrir el vault: en Obsidian, **Open folder as vault** → la carpeta `trabajo` de este lab. Crea una nota con `Ctrl+N` (`Cmd+N` en macOS): aparece en `inbox/`. Bórrala.

7. **Un snippet roto.** La auditoría dice que a `.ficha` le falta su `}`. El navegador de Obsidian sigue leyendo y mete la regla `.ficha h1` dentro de la anterior: el título nunca se subraya. Abre la carpeta de snippets en **Settings → Appearance → CSS snippets** (icono de carpeta), abre `fichas.css` con tu editor y cierra la regla:
   ```css
   .ficha {
     --file-line-width: 640px;
   }
   ```
   Vuelve a **CSS snippets** y pulsa el icono de recargar.

8. **Una tarjeta de canvas que apunta a la nada.**
   ```bash
   jq -r '.nodes[] | select(.type == "file") | .file' "maps/Cielo y equipo.canvas"
   ```
   Salida:
   ```text
   domain/Luna.md
   domain/Júpiter.md
   domain/Binoculares 10x50.md
   domain/Telescopio.md
   ```
   La nota se llama `Telescopio refractor.md`. Pasa cuando renombras una nota fuera de Obsidian: Obsidian actualiza enlaces y canvas al renombrar desde la app, pero no ve lo que haces con `mv`. Abre `maps/Cielo y equipo.canvas` en Obsidian: la tarjeta aparece vacía (algo como un aviso de archivo no encontrado). Arréglalo desde la terminal, cambiando solo ese nodo:
   ```bash
   jq '(.nodes[] | select(.file == "domain/Telescopio.md") | .file) = "domain/Telescopio refractor.md"' "maps/Cielo y equipo.canvas" > canvas.tmp && mv canvas.tmp "maps/Cielo y equipo.canvas"
   ```
   (sin salida). Cierra y vuelve a abrir el canvas: la tarjeta muestra la nota.

9. **Una base con un tabulador.**
   ```bash
   grep -nP '\t' maps/Catálogo.base | cat -A
   ```
   Salida:
   ```text
   3:^I- file.inFolder("domain")$
   ```
   `cat -A` muestra el tabulador como `^I`. YAML solo acepta espacios para sangrar. Abre `maps/Catálogo.base` con tu editor (en Obsidian ves la tabla, no el texto) y cambia el tabulador de la línea 3 por cuatro espacios.

10. **Auditoría final.**
    ```bash
    ./auditoria.sh .; echo "exit=$?"
    ```
    Salida:
    ```text
    OK     JSON de .obsidian/ y canvas
    OK     frontmatter
    OK     properties de domain/
    OK     enlaces, con encabezados y bloques
    OK     huérfanas de domain/
    OK     tarjetas de los canvas
    OK     bases
    OK     snippets activados
    0 comprobaciones fallan.
    exit=0
    ```
    En Obsidian, abre `maps/Catálogo.base` (la tabla lista las ocho notas de `domain/`, `Saturno` y `Pléyades` incluidas) y una nota con `cssclasses: ficha` si quieres ver el snippet: añade esa property a `domain/Luna.md`.

## Criterios de éxito

- [ ] `auditoria.sh` en `trabajo/`, con las ocho comprobaciones (paso 1)
- [ ] `./auditoria.sh .` termina con `0 comprobaciones fallan.` y `exit=0` (paso 10)
- [ ] Sabes por qué un solo error de frontmatter producía dos líneas de `FALLA` (paso 2)
- [ ] Puedes decir qué se veía en Obsidian con cada uno de los ocho errores, y cuáles no se veían en absoluto

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Índice de labs](../README.md) | [Lab 02 — La revisión semanal](../lab-02-revision-semanal/README.md) → |

[↑ Semana 20](../../README.md)
