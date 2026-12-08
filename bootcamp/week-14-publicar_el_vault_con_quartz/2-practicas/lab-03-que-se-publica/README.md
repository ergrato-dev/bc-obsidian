# Lab 03 — Qué se publica y qué no

⏱ Duración estimada: ~90 min

## Objetivo

Compilar un vault que tiene datos privados repartidos por varias carpetas, comprobar en el sitio qué se cuela y cerrarlo con las tres capas de la teoría: `ignorePatterns`, `publishAssets: referenced` y `explicit-publish`. Terminas con una comprobación que dice, nota por nota, que nada privado salió.

## Contexto

- Las tres capas y por qué se suman: [teoría 03](../../1-teoria/03-que-se-publica-y-que-no.md).
- `starter/` es el vault del lab 2 con su `publish/quartz.config.yaml`, al que se le añadió material que **no** debe publicarse. Todo lo «secreto» es inventado y lleva la palabra `FAKE`, `EJEMPLO` o un dato de ejemplo:
  - `journal/2026-12-08.md` y `journal/2026-12-09.md`: diario con una dirección y una cita médica.
  - `inbox/Clave del Wi-Fi del club.md`: una clave.
  - `scripts/subir.sh`: un script con un token de ejemplo.
  - `attachments/carnet-socio.txt`: un archivo con datos personales.
  - `domain/Marte.md`: un borrador con `draft: true`.

## Instrucciones

0. Abre la terminal del laboratorio, deja la ruta en una variable, haz la copia y define el comando de compilación para no repetirlo:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   L=bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-03-que-se-publica
   cp -a $L/starter $L/trabajo
   B="./scripts/quartz.sh build $L/trabajo --config $L/trabajo/publish/quartz.config.yaml --out $L/sitio"
   ```
   (sin salida)

   Abre `trabajo` como vault en Obsidian (**Manage vaults…** → **Open folder as vault**) y recorre `journal/`, `inbox/` y `scripts/`. Busca en el vault todo lo que te molestaría ver en internet:
   ```bash
   (cd $L/trabajo && grep -rlE 'FAKE|EJEMPLO|Calle Falsa|Persona Ejemplo' . | sort)
   ```
   Salida:
   ```text
   ./attachments/carnet-socio.txt
   ./inbox/Clave del Wi-Fi del club.md
   ./journal/2026-12-08.md
   ./scripts/subir.sh
   ```

1. **Compila con la configuración del lab 2 y busca esas mismas cadenas en el sitio:**
   ```bash
   $B 2>&1 | grep -E 'Found|Filtered|Emitted'
   grep -rlE 'FAKE|EJEMPLO|Calle Falsa|Persona Ejemplo' $L/sitio | sed "s|$L/sitio/||" | sort
   ```
   Salida, algo como (los tiempos y la carpeta temporal cambian):
   ```text
   Found 14 input files from `/tmp/tmp.qwKNwBdsqO` in 19ms
   Filtered out 1 files in 85μs
   Emitted 246 files to `/bc-obsidian/bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-03-que-se-publica/sitio` in 3s
   attachments/carnet-socio.txt
   inbox/clave-del-wi-fi-del-club.html
   journal/2026-12-08.html
   scripts/subir.sh
   static/contentIndex.json
   ```
   Cuatro fugas más una quinta: **`static/contentIndex.json`**, el índice de búsqueda, contiene el texto de las notas y por eso también delata lo que se publicó. De las 14 entradas filtró solo **una**: `domain/Marte.md`, porque tiene `draft: true`. Lo comprobarás: `ls $L/sitio/domain | grep -ci marte` imprime `0`.

2. **Capa 1 — carpetas.** En `trabajo/publish/quartz.config.yaml` añade tres líneas al final de `ignorePatterns`, justo debajo de `- publish`:
   ```yaml
       - journal
       - inbox
       - scripts
   ```
   Recompila y vuelve a buscar:
   ```bash
   $B 2>&1 | grep -E 'Found|Emitted'
   grep -rlE 'FAKE|EJEMPLO|Calle Falsa|Persona Ejemplo' $L/sitio | sed "s|$L/sitio/||" | sort
   ```
   Salida:
   ```text
   Found 11 input files from `/tmp/tmp.i9ZdkTYpJI` in 16ms
   Emitted 234 files to `/bc-obsidian/bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-03-que-se-publica/sitio` in 3s
   attachments/carnet-socio.txt
   ```
   Quartz ya no encuentra 14 archivos sino 11, y el índice de búsqueda quedó limpio. Queda el `.txt`: es un archivo adjunto, no una nota, y `ignorePatterns` no lo toca porque su carpeta es `attachments/`, la misma donde viven las imágenes que sí quieres.

3. **Capa 3 — adjuntos.** Añade esta línea a `configuration`, justo encima de `ignorePatterns:`:
   ```yaml
     publishAssets: referenced
   ```
   Recompila y mira qué queda en `attachments/`:
   ```bash
   $B > /dev/null 2>&1
   find $L/sitio/attachments -type f | sed "s|$L/sitio/||"
   ```
   Salida:
   ```text
   attachments/luna-llena.png
   ```
   Con `referenced` solo sale lo que una nota publicada enlaza: `luna-llena.png`, que la nota **Luna** inserta. El `.txt`, que nadie referencia, se quedó fuera.

4. **Capa 2 — notas.** Hasta aquí publicas todas las notas que no están en una carpeta ignorada. Dale la vuelta: que nada salga salvo lo que tú marques. Añade al **final** del archivo de configuración:
   ```yaml
   plugins:
     - source: "@quartz-community/explicit-publish"
       enabled: true
   ```
   Recompila:
   ```bash
   $B 2>&1 | grep -E 'Found|Filtered'
   jq -r 'keys[]' $L/sitio/static/contentIndex.json
   ```
   Salida:
   ```text
   Found 11 input files from `/tmp/tmp.W5iUl0TF4R` in 15ms
   Filtered out 11 files in 448μs
   tags/index
   ```
   **El sitio está vacío**: las 11 notas quedaron filtradas porque ninguna dice `publish: true`. Es justo el comportamiento seguro: una nota nueva nace privada.

5. **Decide qué publicas y márcalo.** Publica la portada, el mapa y las notas de `domain/`, salvo `Marte` (es un borrador). En Obsidian puedes añadir la property `publish` (tipo **Checkbox**) a cada nota desde el panel **Properties**; por terminal, para las diez de una vez, el comando inserta `publish: true` como primera línea del frontmatter:
   ```bash
   sed -i '1a publish: true' $L/trabajo/Home.md $L/trabajo/maps/*.md
   find $L/trabajo/domain -name '*.md' ! -name 'Marte.md' -print0 | xargs -0 sed -i '1a publish: true'
   head -4 $L/trabajo/Home.md
   ```
   Salida:
   ```text
   ---
   publish: true
   title: Astronomía observacional
   permalink: index
   ```
   (El comando funciona porque todas esas notas empiezan con `---`; una nota sin frontmatter necesitaría crearlo.) Mira el estado de todo el vault:
   ```bash
   vaultcheck publish-state $L/trabajo | awk -F'\t' '{print $2}' | sort | uniq -c
   vaultcheck publish-state $L/trabajo | grep -E 'Marte|journal'
   ```
   Salida:
   ```text
         5 false
        10 true
   domain/Marte.md	false
   journal/2026-12-08.md	false
   journal/2026-12-09.md	false
   ```
   Son 10 notas publicables; las 5 `false` son `Marte`, los dos diarios, la nota del Wi-Fi y la plantilla.

6. **Comprobación final.** Compila y cruza dos listas: las notas del índice de búsqueda y las que el vault marca como `false`. Su intersección debe ser vacía.
   ```bash
   $B 2>&1 | grep -E 'Found|Filtered|ℹ'
   jq -r '.[].filePath' $L/sitio/static/contentIndex.json | sort -u > /tmp/en-sitio.txt
   wc -l < /tmp/en-sitio.txt
   vaultcheck publish-state $L/trabajo | awk -F'\t' '$2 == "false" {print $1}' | sort -u | comm -12 - /tmp/en-sitio.txt
   grep -rlE 'FAKE|EJEMPLO|Calle Falsa|Persona Ejemplo' $L/sitio | wc -l
   vaultcheck site-links $L/sitio; echo "exit=$?"
   ```
   Salida, algo como:
   ```text
   Found 11 input files from `/tmp/tmp.iJgRwNrWj3` in 14ms
   Filtered out 1 files in 168μs
   18
   0
   exit=0
   ```
   El `comm` no imprime nada (**ninguna** nota privada está en el sitio), ninguna cadena secreta aparece en ningún archivo y no hay enlaces rotos. Las 18 entradas son 10 notas más páginas de carpeta y de tags que Quartz genera.

7. **`unlisted` no es privado.** Añade `unlisted: true` a `domain/Saturno.md` (como línea justo después de `publish: true`), recompila y comprueba:
   ```bash
   $B > /dev/null 2>&1
   jq 'has("domain/saturno")' $L/sitio/static/contentIndex.json
   ls $L/sitio/domain/saturno.html
   grep -c saturno $L/sitio/sitemap.xml
   ```
   Salida:
   ```text
   false
   bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-03-que-se-publica/sitio/domain/saturno.html
   0
   ```
   Saturno desapareció de la búsqueda y del mapa del sitio, pero **la página existe** y cualquiera con la dirección la abre. Quita `unlisted: true`.

## Criterios de éxito

- [ ] Tras el paso 2, el único archivo con cadenas secretas es `attachments/carnet-socio.txt`.
- [ ] Tras el paso 3, `attachments/` del sitio solo contiene `luna-llena.png`.
- [ ] Con el plugin activado y sin `publish: true`, el sitio queda vacío (paso 4).
- [ ] `vaultcheck publish-state` da 10 notas `true`, y el `comm` del paso 6 no imprime nada.
- [ ] Ninguna cadena secreta aparece en el sitio (paso 6).
- [ ] Sabes explicar por qué `Marte` quedó fuera aunque no sea de ninguna carpeta ignorada.

## Reto extra

Pon `publish: true` en `journal/2026-12-09.md` y recompila. ¿Sale? ¿Qué capa lo detiene? Después, quita `journal` de `ignorePatterns` y repite: ahora sale. ¿Qué te dice eso sobre el orden de las capas?

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 02 — Configurar el sitio](../lab-02-configuracion/README.md) | [Lab 04 — Lo que Quartz no entiende](../lab-04-lo-que-quartz-no-entiende/README.md) → |

[↑ Semana 14](../../README.md)
