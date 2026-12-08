# Lab 01 — La API del editor

⏱ Duración estimada: ~90 min

## Objetivo

Dar a `hello-vault` cuatro comandos que trabajan sobre el texto que estás escribiendo: uno que lee la posición del cursor, uno que cambia la selección, uno que reescribe una línea y uno que inserta texto y mueve el cursor. Todos con la API `Editor` de Obsidian, sin tocar el archivo en disco.

## Contexto

- `Editor`, `EditorPosition`, `editorCallback` y `editorCheckCallback`: [teoría 01](../../1-teoria/01-la-api-del-editor.md).
- `starter/` es el vault de astronomía con `hello-vault` tal como quedó en el lab 01 de la semana 17, más una nota nueva: `inbox/Borrador.md`.
- El harness (`scripts/plugin-harness.cjs`) carga la nota de `--file` en un editor falso. Con `--cursor L:C` coloca el cursor y con `--select L:C-L:C` selecciona; **líneas y columnas empiezan en 0**, como en Obsidian. Si el comando cambia el texto o el cursor, la salida de `run` trae `editor`: `lines` (el texto, línea a línea), `anchor` y `head` (los extremos de la selección).
- El harness escribe en stderr lo que el plugin manda a `console` (`hello-vault: onload`); `2>/dev/null` lo oculta.

`inbox/Borrador.md`, con el número de línea que usa la API a la izquierda:

```text
0  # Borrador de observación
1
2  Esta noche vi la Luna llena desde el balcón.
3  - revisar el ocular de 25 mm
4  - [ ] anotar el seeing
5  Luna y Júpiter muy juntos.
6
```

## Instrucciones

0. Dentro del laboratorio (`docker compose run --rm lab`):
   ```bash
   L=bootcamp/week-18-editor_codemirror_y_postprocessors/2-practicas/lab-01-la-api-del-editor
   cp -a $L/starter $L/trabajo
   P=$L/trabajo/.obsidian/plugins/hello-vault
   H="node scripts/plugin-harness.cjs $P $L/trabajo"
   pnpm -C $P install --frozen-lockfile
   pnpm -C $P build
   ```
   La última línea es `$ tsc && node esbuild.config.mjs production`. En Obsidian: **Manage vaults…** → **Open folder as vault** → la carpeta `trabajo` de este lab, y **Trust author and enable plugins** si te lo pregunta. Abre `inbox/Borrador.md`.

1. **Leer el cursor.** En `$P/src/main.ts`, antes de `this.addRibbonIcon(`, añade:
   ```ts
       this.addCommand({
         id: "show-cursor",
         name: "Show cursor position",
         editorCallback: (editor: Editor) => {
           const { line, ch } = editor.getCursor();
           // Obsidian cuenta líneas y columnas desde 0; las personas, desde 1.
           new Notice(`Line ${line + 1}, column ${ch + 1} of ${editor.lineCount()} lines`);
         },
       });
   ```
   Compila y pruébalo con el cursor en la línea 3, columna 2, y sin nota abierta:
   ```bash
   pnpm -C $P build
   $H run show-cursor --file inbox/Borrador.md --cursor 3:2 2>/dev/null | jq -c '{available, notices}'
   $H run show-cursor 2>/dev/null | jq -c '{available, notices}'
   ```
   Salida:
   ```text
   {"available":true,"notices":["Line 4, column 3 of 7 lines"]}
   {"available":false,"notices":[]}
   ```
   La línea 3 de la API es la cuarta para ti. El archivo acaba en un salto de línea, así que hay una séptima línea vacía. Sin nota en un editor, un comando con `editorCallback` no está disponible: Obsidian no lo muestra en la paleta.

   En Obsidian, recarga el plugin (**Settings → Community plugins**, desactiva y activa **Hello Vault**), pon el cursor en cualquier sitio y ejecuta **Hello Vault: Show cursor position** con `Ctrl+P` (`Cmd+P` en macOS).

2. **Cambiar la selección.** Debajo, añade:
   ```ts
       this.addCommand({
         id: "uppercase-selection",
         name: "Uppercase selection",
         editorCheckCallback: (checking: boolean, editor: Editor) => {
           // Sin selección no hay nada que cambiar: el comando ni aparece en la paleta.
           if (!editor.somethingSelected()) return false;
           if (!checking) editor.replaceSelection(editor.getSelection().toUpperCase());
           return true;
         },
       });
   ```
   Selecciona «llena» (línea 2, columnas 22 a 27) y prueba también sin selección:
   ```bash
   pnpm -C $P build
   $H run uppercase-selection --file inbox/Borrador.md --select 2:22-2:27 2>/dev/null | jq -c '{available, line: .editor.lines[2], head: .editor.head}'
   $H run uppercase-selection --file inbox/Borrador.md --cursor 2:22 2>/dev/null | jq -c '{available, editor}'
   ```
   Salida:
   ```text
   {"available":true,"line":"Esta noche vi la Luna LLENA desde el balcón.","head":{"line":2,"ch":27}}
   {"available":false,"editor":null}
   ```
   `replaceSelection` deja el cursor al final del texto nuevo. Con el cursor quieto el comando no existe y el texto no cambia (`editor` no aparece). En Obsidian: con nada seleccionado, busca **Uppercase selection** en la paleta (no sale); selecciona una palabra y vuelve a buscarlo.

3. **Reescribir una línea.** Encima de `export default class HelloVault`, añade la función:
   ```ts
   // "- texto" pasa a "- [ ] texto" y al revés; cualquier otra línea se convierte en tarea.
   export function toggleTask(line: string): string {
     const task = line.match(/^(\s*)- \[[ x]\] (.*)$/);
     if (task) return `${task[1]}- ${task[2]}`;
     const item = line.match(/^(\s*)- (.*)$/);
     if (item) return `${item[1]}- [ ] ${item[2]}`;
     return `- [ ] ${line}`;
   }
   ```
   Y el comando, debajo del anterior:
   ```ts
       this.addCommand({
         id: "toggle-task",
         name: "Toggle task on this line",
         editorCallback: (editor: Editor) => {
           const { line } = editor.getCursor();
           editor.setLine(line, toggleTask(editor.getLine(line)));
         },
       });
   ```
   Pruébalo en las líneas 3 (lista), 4 (tarea) y 5 (texto):
   ```bash
   pnpm -C $P build
   for c in 3:0 4:5 5:0; do $H run toggle-task --file inbox/Borrador.md --cursor $c 2>/dev/null | jq -c --argjson n ${c%%:*} '.editor.lines[$n]'; done
   ```
   Salida:
   ```text
   "- [ ] revisar el ocular de 25 mm"
   "- anotar el seeing"
   "- [ ] Luna y Júpiter muy juntos."
   ```
   `${c%%:*}` se queda con lo que hay antes de `:`, el número de línea. Da igual en qué columna esté el cursor: `setLine` sustituye la línea entera.

4. **Insertar y mover el cursor.** Debajo, añade:
   ```ts
       this.addCommand({
         id: "duplicate-line",
         name: "Duplicate line",
         editorCallback: (editor: Editor) => {
           const { line, ch } = editor.getCursor();
           const text = editor.getLine(line);
           // Insertar al final de la línea (sin to): no se borra nada.
           editor.replaceRange("\n" + text, { line, ch: text.length });
           editor.setCursor({ line: line + 1, ch });
         },
       });
   ```
   ```bash
   pnpm -C $P build
   $H run duplicate-line --file inbox/Borrador.md --cursor 5:4 2>/dev/null | jq -c '{lines: .editor.lines[5:7], head: .editor.head}'
   ```
   Salida:
   ```text
   {"lines":["Luna y Júpiter muy juntos.","Luna y Júpiter muy juntos."],"head":{"line":6,"ch":4}}
   ```
   El cursor baja a la copia, en la misma columna. Sin `setCursor` se quedaría en la línea original.

5. **Deshacer y atajo.** En Obsidian, recarga el plugin y en `inbox/Borrador.md` ejecuta **Duplicate line** y **Toggle task on this line**. Pulsa `Ctrl+Z` (`Cmd+Z` en macOS): cada comando se deshace de una vez, porque el editor agrupa cada llamada en una transacción. Luego abre **Settings → Hotkeys**, busca **Toggle task on this line**, pulsa el **+** y luego `Alt+T` (`Option+T` en macOS). En el laboratorio:
   ```bash
   jq -c '."hello-vault:toggle-task"' $L/trabajo/.obsidian/hotkeys.json
   ```
   Algo como (cambia la tecla si elegiste otra):
   ```text
   [{"modifiers":["Alt"],"key":"T"}]
   ```
   La clave es `id-del-plugin:id-del-comando`: por eso los `id` no se cambian una vez publicados.

## Criterios de éxito

- [ ] **Show cursor position** dice `Line 4, column 3 of 7 lines` con el cursor en 3:2 y no está disponible sin nota (paso 1)
- [ ] **Uppercase selection** cambia solo la selección y no aparece sin ella (paso 2)
- [ ] **Toggle task on this line** convierte lista en tarea, tarea en lista y texto en tarea (paso 3)
- [ ] **Duplicate line** copia la línea y deja el cursor en la copia (paso 4)
- [ ] Cada comando se deshace con un solo `Ctrl+Z` y `hotkeys.json` guarda tu atajo (paso 5)

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Índice de labs](../README.md) | [Lab 02 — Estado y transacciones de CodeMirror 6](../lab-02-estado-y-transacciones/README.md) → |

[↑ Semana 18](../../README.md)
