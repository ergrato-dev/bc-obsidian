# La API del editor

Hasta ahora tu plugin trabajaba con **archivos**: `vault.process`, `processFrontMatter`. Cuando la nota está abierta y la estás escribiendo, hay otra puerta: el **editor**. Cambiar el editor es cambiar lo que ves, con el cursor, la selección y `Ctrl+Z` funcionando como esperas; Obsidian guarda el archivo después.

## Dos niveles: Editor y CodeMirror

![El plugin habla con la API Editor de Obsidian, que traduce a CodeMirror 6: EditorView dibuja en pantalla y EditorState guarda texto, selección y extensiones](../0-assets/01-editor-y-codemirror.svg)

El editor de Obsidian es **CodeMirror 6**, una biblioteca de código abierto. Obsidian lo envuelve en una clase propia, `Editor`, con métodos sencillos y estables: leer una línea, cambiar la selección, mover el cursor. Para el 90 % de los comandos basta con `Editor`. Cuando necesitas pintar sobre el texto o reaccionar a cada tecla, bajas a CodeMirror (teorías 02 y 03).

## Posiciones: línea y columna desde 0

Una posición es un `EditorPosition`: `{ line, ch }`. **Las dos empiezan en 0**: la primera línea de la nota es la 0 y el primer carácter de una línea es el 0. El frontmatter cuenta: si la nota empieza por `---`, esa es la línea 0.

| Método | Qué hace |
|---|---|
| `getCursor()` | Posición del cursor. Con `"from"` o `"to"`, el inicio o el final de la selección |
| `getLine(n)` / `lineCount()` | Texto de la línea `n` / número de líneas |
| `getSelection()` / `somethingSelected()` | Texto seleccionado / si hay algo seleccionado |
| `replaceSelection(texto)` | Sustituye la selección (o inserta en el cursor); el cursor queda al final |
| `replaceRange(texto, desde, hasta?)` | Sustituye un rango; sin `hasta`, inserta en `desde` |
| `setLine(n, texto)` | Sustituye la línea entera |
| `setCursor(pos)` / `setSelection(a, b)` | Mueve el cursor / selecciona |
| `getValue()` / `setValue(texto)` | Todo el texto / reemplazarlo entero |

`setValue` existe, pero casi nunca es lo que quieres: reescribe la nota completa, pierde el cursor y convierte un cambio pequeño en uno enorme. Cambia solo el trozo que te interesa.

## Comandos de editor

En la semana 16 viste `callback` y `checkCallback`. Hay dos variantes más que reciben el editor de la nota activa:

```ts
this.addCommand({
  id: "uppercase-selection",
  name: "Uppercase selection",
  editorCheckCallback: (checking: boolean, editor: Editor) => {
    if (!editor.somethingSelected()) return false;   // sin selección, el comando no existe
    if (!checking) editor.replaceSelection(editor.getSelection().toUpperCase());
    return true;
  },
});
```

- `editorCallback: (editor, view) => …`: disponible siempre que haya una nota abierta en un editor. Sin editor, no aparece en la paleta.
- `editorCheckCallback: (checking, editor, view) => …`: como `checkCallback`. Obsidian la llama con `checking = true` para saber si mostrar el comando (devuelve `true` o `false`, sin cambiar nada) y con `checking = false` para ejecutarlo.

El segundo argumento, `view`, es la `MarkdownView` o el canvas que contiene el editor: `view.file` es la nota.

## Una llamada, un Ctrl+Z

Cada llamada al editor se convierte en una **transacción** de CodeMirror y se deshace de una vez. Si tu comando hace tres `replaceRange`, son tres pasos de deshacer. Para agrupar varios cambios en uno, `editor.transaction({ changes: [...] })` los aplica juntos.

## Editor o vault

| Quieres… | Usa |
|---|---|
| Cambiar la nota que la persona está escribiendo, respetando cursor y deshacer | `Editor` |
| Cambiar una nota cerrada, o muchas | `vault.process` |
| Cambiar solo el frontmatter | `fileManager.processFrontMatter` |

Si cambias con `vault.process` una nota que está abierta, Obsidian lleva el texto nuevo al editor. Pero lo que depende del cursor o de la selección (insertar donde está el cursor, cambiar lo seleccionado) solo lo sabe el `Editor`.

## Para practicar

[Lab 01](../2-practicas/lab-01-la-api-del-editor/README.md): cuatro comandos de editor, del cursor a `replaceRange`.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Semana 18 — Editor, CodeMirror 6 y post processors](../README.md) | [Teoría — CodeMirror 6: estado, transacciones y extensiones](02-codemirror-6.md) → |

[↑ Semana 18](../README.md)
