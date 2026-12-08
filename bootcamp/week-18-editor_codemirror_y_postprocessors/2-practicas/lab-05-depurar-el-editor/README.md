# Lab 05 — Depurar el editor

⏱ Duración estimada: ~90 min

## Objetivo

Encontrar y arreglar cinco errores en los comandos de editor, las decoraciones y los bloques de código de `hello-vault`. Ninguno impide compilar. Cada uno se ve con el harness y se comprueba antes de pasar al siguiente; uno de ellos permite que una nota ejecute código en tu Obsidian.

## Contexto

- `starter/` es el resultado del lab 04 con cinco cambios, en `src/main.ts`, `src/todo-marks.ts` y `src/code-blocks.ts`, y una nota nueva: `inbox/Nota compartida.md`, que te pasaron por un grupo.
- Los cinco errores están en la teoría: [01](../../1-teoria/01-la-api-del-editor.md), [03](../../1-teoria/03-decoraciones-y-view-plugins.md) y [04](../../1-teoria/04-post-processors-y-bloques-de-codigo.md).
- Las notas `inbox/Borrador.md` (lab 01), `inbox/Pendientes.md` (lab 03) e `inbox/Conteo.md` (lab 04) son las de siempre: compara con las salidas de esos labs.

## Instrucciones

0. Dentro del laboratorio (`docker compose run --rm lab`):
   ```bash
   L=bootcamp/week-18-editor_codemirror_y_postprocessors/2-practicas/lab-05-depurar-el-editor
   cp -a $L/starter $L/trabajo
   P=$L/trabajo/.obsidian/plugins/hello-vault
   H="node scripts/plugin-harness.cjs $P $L/trabajo"
   pnpm -C $P install --frozen-lockfile
   pnpm -C $P build
   ```
   Compila sin errores: la última línea es `$ tsc && node esbuild.config.mjs production`. **No** abras todavía el vault en Obsidian: el error 4 ejecuta código de la nota compartida.

1. **Error 1: la tarea aparece en la línea de abajo.**
   ```bash
   $H run toggle-task --file inbox/Borrador.md --cursor 3:0 2>/dev/null | jq -c '.editor.lines[3:5]'
   ```
   Salida:
   ```text
   ["- revisar el ocular de 25 mm","- anotar el seeing"]
   ```
   Con el cursor en la línea 3, la que cambió es la 4: era una tarea y dejó de serlo. Busca:
   ```bash
   grep -n -A3 'toggle-task' $P/src/main.ts
   ```
   El comentario es falso: `EditorPosition.line` empieza en 0, igual que `getLine` y `setLine`. Arreglo: `const { line } = editor.getCursor();`, sin `+ 1`, y borra el comentario. Compila y repite:
   ```text
   ["- [ ] revisar el ocular de 25 mm","- [ ] anotar el seeing"]
   ```

2. **Error 2: un comando que no debería estar en la paleta.**
   ```bash
   $H run uppercase-selection --file inbox/Borrador.md --cursor 2:22 2>/dev/null | jq -c '{available}'
   ```
   Salida:
   ```text
   {"available":true}
   ```
   Sin nada seleccionado, **Uppercase selection** sigue disponible y, al ejecutarlo, sustituye la selección vacía por otra vacía. Un `editorCallback` solo comprueba que haya un editor. Arreglo: vuelve al `editorCheckCallback` del lab 01 (paso 2), que devuelve `false` si `!editor.somethingSelected()`. Compila y repite: `{"available":false}`.

3. **Error 3: un TODO nuevo no se marca.**
   ```bash
   $H editor --file inbox/Pendientes.md --insert 'TODO ' --at 13 2>/dev/null | jq -c '[.afterInsert[] | select(.kind == "mark") | .text]'
   ```
   Salida:
   ```text
   ["TODO","FIXME"]
   ```
   Las marcas viejas siguen en su sitio, pero falta la del `TODO` que acabas de escribir. Es la segunda variante del paso 2 del lab 03: `update` solo hace `marks.map(tr.changes)`, que mueve lo que ya había y nunca busca de nuevo. Arreglo en `src/todo-marks.ts`: `update: (marks, tr) => (tr.docChanged ? build(tr.state) : marks),` y quita el comentario, que ya no es cierto. Compila y repite: `["TODO","TODO","FIXME"]`.

4. **Error 4: la nota compartida ejecuta código.**
   ```bash
   cat "$L/trabajo/inbox/Nota compartida.md"
   $H render --file 'inbox/Nota compartida.md' 2>/dev/null | jq -c '{lines: .blocks[0].lines, innerHTML}'
   ```
   Salida (la del `render`):
   ```text
   {"lines":[{"tag":"ul","text":"domain: 8 notes: no such folder"}],"innerHTML":["<li>domain: 8 notes</li>","domain: 8 notes<li class=\"hv-error\"><img src=x onerror=\"alert('hola desde la nota')\">: no such folder</li>"]}
   ```
   `renderCount` construye la lista con `innerHTML` y mete en él el texto del bloque. La segunda línea del bloque es una etiqueta `<img>` rota cuyo `onerror` ejecuta JavaScript: en Obsidian, con acceso a todo el vault y a tus archivos. Aquí es un `alert`; podría ser cualquier cosa. Busca:
   ```bash
   grep -n 'innerHTML' $P/src/*.ts
   ```
   Arreglo: las dos líneas con `list.createEl("li", { text: …, cls: … })` del lab 04 (paso 1). Compila y repite:
   ```text
   {"lines":[{"tag":"li","text":"domain: 8 notes"},{"tag":"li","text":"<img src=x onerror=\"alert('hola desde la nota')\">: no such folder"}],"innerHTML":null}
   ```
   El texto sale tal cual y `innerHTML` ya no aparece. Ahora sí: abre el vault en Obsidian (**Open folder as vault** → `trabajo`) y la nota **Nota compartida**. Ves la etiqueta como texto y ningún aviso.

5. **Error 5: un temporizador que nadie para.**
   ```bash
   $H render --file inbox/Conteo.md 2>/dev/null | jq -c '.blocks[1]'
   ```
   Salida:
   ```text
   {"language":"hello-timer","lines":[],"links":[]}
   ```
   No hay texto ni `children`: el `Timer` no se añadió a la sección con `ctx.addChild`, se cargó a mano con `.load()`. En Obsidian funciona (el harness no ejecuta `load()`), pero nadie lo descarga: cada vez que la nota se vuelve a dibujar queda un intervalo más vivo, para siempre. Arreglo en `src/main.ts`: `(_source, el, ctx) => ctx.addChild(new Timer(el))`, con el comentario del lab 04. Compila y repite:
   ```text
   {"language":"hello-timer","lines":[{"tag":"div","text":"0 s"}],"links":[],"children":1}
   ```

6. **Repaso.** Ejecuta las cinco comprobaciones seguidas y confirma que todas dan la salida arreglada. Luego, en Obsidian, recarga el plugin y prueba a mano lo que el harness no puede: **Toggle task on this line** en `inbox/Borrador.md`, escribir `TODO` en `inbox/Pendientes.md` y abrir `inbox/Conteo.md`, ir a otra nota y volver (el contador empieza de 0).

## Criterios de éxito

- [ ] **Toggle task on this line** cambia la línea del cursor, no la siguiente (paso 1)
- [ ] **Uppercase selection** no está disponible sin selección (paso 2)
- [ ] Un `TODO` recién escrito se marca y los viejos no se mueven (paso 3)
- [ ] `grep -n 'innerHTML' $P/src/*.ts` no devuelve nada y la nota compartida se ve como texto (paso 4)
- [ ] `hello-timer` sale con `children: 1` (paso 5)
- [ ] Sabes con qué herramienta se ve cada uno de los cinco errores

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 04 — Bloques de código y post processors](../lab-04-bloques-de-codigo/README.md) | [Proyecto — vault-companion: el editor y un bloque de código propio](../../3-proyecto/README.md) → |

[↑ Semana 18](../../README.md)
