# Glosario — Semana 18

| Término | Definición en una línea | Ejemplo |
|---|---|---|
| `Editor` | API de Obsidian para leer y cambiar el texto de la nota abierta, por encima de CodeMirror | `editor.replaceSelection("[[Luna]]")` |
| `EditorPosition` | Posición en el editor como línea y columna, las dos desde 0 | `{ line: 3, ch: 2 }` |
| `editorCheckCallback` | Comando de editor que decide si está disponible; con `checking` no cambia nada | `if (!editor.somethingSelected()) return false;` |
| CodeMirror 6 | Biblioteca de editor de texto sobre la que está construido el editor de Obsidian | `import { EditorState } from "@codemirror/state"` |
| `EditorState` | Estado inmutable de un editor: documento, selección y extensiones | `state.doc.line(2).text` |
| Transacción | Descripción de un cambio que produce un estado nuevo | `state.update({ changes: { from: 0, insert: "La " } })` |
| `mapPos` | Dónde acaba una posición vieja después de un cambio | `tr.changes.mapPos(5)` → `8` |
| Extensión | Pieza que se añade al editor: un campo, un plugin de vista o un arreglo de ellas | `this.registerEditorExtension([linkCount])` |
| `StateField` | Valor propio guardado en el estado, recalculado con cada transacción | `state.field(linkCount)` |
| `ViewPlugin` | Clase que vive con la vista del editor y ve cada actualización y la pantalla | `ViewPlugin.fromClass(class { update(u) {} })` |
| Decoración | Cambio visual sobre el texto sin cambiar el texto: mark, line, widget o replace | `Decoration.mark({ class: "vc-unresolved" })` |
| `RangeSetBuilder` | Construye un conjunto de decoraciones; exige añadirlas de menor a mayor posición | `builder.add(14, 18, todoMark)` |
| Post processor | Función que retoca el HTML de cada sección en Reading view | `registerMarkdownPostProcessor((el) => …)` |
| Code block processor | Función que dibuja un bloque de código con un lenguaje propio | `registerMarkdownCodeBlockProcessor("companion-list", …)` |
| `MarkdownRenderChild` | Componente atado a una sección dibujada: se descarga cuando la sección desaparece | `ctx.addChild(new Timer(el))` |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Recursos — web](../4-recursos/webgrafia/README.md) | — |

[↑ Semana 18](../README.md)
