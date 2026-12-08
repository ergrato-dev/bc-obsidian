# Lab 05 — Depurar una vista rota

⏱ Duración estimada: ~90 min

## Objetivo

Encontrar y arreglar cinco errores en la vista **Note stats** de `hello-vault`. Ninguno impide compilar: `tsc` y esbuild terminan bien. Cada uno se ve con una herramienta distinta (el harness, `grep`, la consola de Obsidian) y cada arreglo se comprueba antes de pasar al siguiente.

## Contexto

- `starter/` es el resultado del lab 04 con cinco cambios, en `src/main.ts` y `src/stats-view.ts`, y una nota nueva: `inbox/Nota sospechosa.md`, copiada de una web.
- Repasa [teoría 03](../../1-teoria/03-eventos.md) y [teoría 04](../../1-teoria/04-vistas.md): los cinco errores están ahí.
- La consola de Obsidian (`Ctrl+Shift+I`, `Cmd+Option+I` en macOS) muestra los errores del plugin con la línea de `main.js`.

## Instrucciones

0. Dentro del laboratorio (`docker compose run --rm lab`):
   ```bash
   L=bootcamp/week-17-vault_api_metadatacache_y_vistas/2-practicas/lab-05-depurar-una-vista
   cp -a $L/starter $L/trabajo
   P=$L/trabajo/.obsidian/plugins/hello-vault
   H="node scripts/plugin-harness.cjs $P $L/trabajo"
   pnpm -C $P install --frozen-lockfile
   pnpm -C $P build
   ```
   Compila sin errores: la última línea es `$ tsc && node esbuild.config.mjs production`. **No** abras todavía el vault en Obsidian: el error 5 ejecuta código de la nota sospechosa.

1. **Error 1: el panel se abre vacío.** Síntoma en Obsidian: **Open note stats** abre una pestaña vacía, sin **Note stats** ni su icono (algo así). Con el harness:
   ```bash
   $H info 2>/dev/null | jq -c .views
   $H run open-stats 2>/dev/null | jq -c .leaves
   ```
   Salida:
   ```text
   ["hello-vault-stats"]
   [{"type":"hello-vault-stat","side":"right","revealed":true}]
   ```
   El plugin registra `hello-vault-stats` y la hoja pide `hello-vault-stat`: ninguna vista se llama así y Obsidian deja la hoja vacía, sin error. Búscalo:
   ```bash
   grep -n 'setViewState' $P/src/main.ts
   ```
   Arreglo: en esa línea, `type: VIEW_TYPE_STATS` en lugar del texto. Con la constante, un error de tecleo lo detecta `tsc` (`Cannot find name`) en vez de pasar en silencio. Compila y repite el `run`: `"type":"hello-vault-stats"`.

2. **Error 2: cada ejecución abre otro panel.**
   ```bash
   $H run open-stats --repeat 2 2>/dev/null | jq -c '.leaves | length'
   ```
   Salida:
   ```text
   2
   ```
   `activateStats()` pide siempre una hoja nueva. Arreglo: antes de `getRightLeaf`, busca la que ya existe con `getLeavesOfType(VIEW_TYPE_STATS)[0]` y reutilízala, como en el paso 3 del lab 04. Compila y repite: `1`.

3. **Error 3: una suscripción que nunca se suelta.**
   ```bash
   $H info 2>/dev/null | jq -c '[.events[] | select(.registered | not)]'
   ```
   Salida:
   ```text
   [{"source":"workspace","name":"file-open","registered":false}]
   ```
   El `file-open` se suscribe sin `registerEvent`: tras cada recarga del plugin queda una copia viva (lab 03, paso 4). Arreglo: envuélvelo en `this.registerEvent(...)`. Compila y repite: `[]`.

4. **Error 4: el panel se rompe con algunas notas.** Prueba con una nota que no tiene encabezados, la plantilla **Object**:
   ```bash
   $H view hello-vault-stats --file templates/Object.md 2>/dev/null | jq -r .error
   ```
   Algo como (la columna de `main.js` varía):
   ```text
   TypeError: Cannot read properties of undefined (reading 'length') |     at r.render (/bc-obsidian/bootcamp/week-17-vault_api_metadatacache_y_vistas/2-practicas/lab-05-depurar-una-vista/trabajo/.obsidian/plugins/hello-vault/main.js:1:1248) | ...
   ```
   `r.render` es `render` con el nombre acortado por esbuild. En `src/stats-view.ts`, `cache!.headings!`: el `!` le dice a `tsc` "confía en mí, no es `undefined`", y `tsc` deja de avisar. En una nota sin encabezados, `headings` no existe. Arreglo:
   ```ts
   const headings = cache?.headings ?? [];
   ```
   Compila y repite: la vista muestra **No headings** en lugar del error.

5. **Error 5: la vista ejecuta código de una nota.** Mira qué escribe la vista para la nota sospechosa:
   ```bash
   $H view hello-vault-stats --file "inbox/Nota sospechosa.md" 2>/dev/null | jq -c .innerHTML
   ```
   Salida:
   ```text
   ["<li>H1 Nota sospechosa</li><li>H2 <img src=\"x\" onerror=\"console.log('hello-vault: código ajeno ejecutado')\"></li>"]
   ```
   La lista se construye con `innerHTML` pegando el texto de los encabezados: el del segundo es una etiqueta `<img>` con un `onerror` que el navegador **ejecuta**. Aquí solo escribe en la consola; podría leer cualquier archivo de tu disco. Compruébalo: abre ahora la carpeta `trabajo` como vault en Obsidian, con la consola abierta, abre **Nota sospechosa** y ejecuta **Open note stats**: la consola muestra `hello-vault: código ajeno ejecutado`.

   Arreglo: en `src/stats-view.ts`, cambia la línea de `innerHTML` por:
   ```ts
   for (const h of headings) {
     list.createEl("li", { text: `H${h.level} ${h.heading}` });
   }
   ```
   Compila y comprueba:
   ```bash
   pnpm -C $P build
   $H view hello-vault-stats --file "inbox/Nota sospechosa.md" 2>/dev/null | jq -c '{innerHTML, last: .lines[-1]}'
   grep -rn innerHTML $P/src
   ```
   Salida (el `grep` no imprime nada):
   ```text
   {"innerHTML":null,"last":{"tag":"li","text":"H2 <img src=\"x\" onerror=\"console.log('hello-vault: código ajeno ejecutado')\">"}}
   ```
   El encabezado sale como **texto**. En Obsidian, recarga el plugin y vuelve a abrir la nota con el panel: la consola ya no muestra el mensaje.

6. **Todo junto.** En Obsidian, ejecuta **Open note stats** tres veces (un solo panel), recorre **Luna**, **Object** y **Nota sospechosa** (el panel cambia con cada una, sin errores en la consola) y desactiva y activa **Hello Vault** dos veces antes de abrir otra nota (sigue funcionando una sola vez).

## Criterios de éxito

- [ ] La hoja abre la vista `hello-vault-stats`, escrita con la constante (error 1)
- [ ] `open-stats` ejecutado dos veces deja una sola hoja (error 2)
- [ ] Ningún evento queda sin `registerEvent` (error 3)
- [ ] La vista funciona con una nota sin encabezados, sin `!` (error 4)
- [ ] Ni `innerHTML` en `src/` ni mensaje en la consola con la nota sospechosa (error 5)
- [ ] Puedes explicar con qué herramienta encontraste cada error

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 04 — Una vista lateral](../lab-04-una-vista-lateral/README.md) | [Proyecto — vault-companion: un panel con datos del MetadataCache](../../3-proyecto/README.md) → |

[↑ Semana 17](../../README.md)
