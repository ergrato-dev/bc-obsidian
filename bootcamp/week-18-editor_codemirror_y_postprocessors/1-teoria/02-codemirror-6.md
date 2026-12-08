# CodeMirror 6: estado, transacciones y extensiones

`Editor` te deja cambiar el texto. Para ir más allá (recordar algo por cada nota abierta, reaccionar a cada tecla, pintar sobre el texto) necesitas el modelo de CodeMirror 6. Tiene tres ideas.

## 1. El estado es inmutable

Un `EditorState` contiene **todo** lo que hay en un editor: el documento (`state.doc`), la selección y la configuración. No se modifica nunca. Para cambiar algo creas una **transacción** y obtienes un estado nuevo:

```ts
import { EditorState } from "@codemirror/state";

const state = EditorState.create({ doc: "Luna\nJúpiter" });
const tr = state.update({ changes: { from: 0, insert: "La " } });
tr.state.doc.toString();   // "La Luna\nJúpiter"
state.doc.toString();      // "Luna\nJúpiter": el viejo no cambió
```

Las posiciones de CodeMirror son **un solo número**: caracteres desde el inicio del documento, saltos de línea incluidos. `state.doc.line(n)` da la línea `n` con su `from`, `to` y `text`, y aquí **las líneas empiezan en 1**. `Editor` traduce entre los dos mundos (`posToOffset`, `offsetToPos`).

## 2. La transacción describe el cambio

![Un EditorState más una transacción producen un EditorState nuevo; cada StateField recibe su valor anterior y la transacción y devuelve su valor nuevo](../0-assets/02-transaccion.svg)

Una transacción (`Transaction`) guarda qué cambió: `tr.changes` (los cambios del texto), `tr.selection`, `tr.docChanged` (si el texto cambió; mover el cursor también es una transacción, sin cambio de texto). Con `tr.changes.mapPos(pos)` sabes dónde acaba una posición vieja tras el cambio: si insertas 3 caracteres al principio, la posición 5 pasa a ser la 8. Así se mantienen en su sitio el cursor y todo lo que marques en el texto.

## 3. Todo lo demás son extensiones

CodeMirror trae muy poco de serie. Los números de línea, el resaltado, el plegado, el autocompletado: cada cosa es una **extensión** (`Extension`) que se pasa al crear el estado. Una extensión puede ser un valor, un `StateField`, un `ViewPlugin` o un arreglo de extensiones.

Un `StateField` guarda un valor propio dentro del estado y lo recalcula con cada transacción:

```ts
import { StateField } from "@codemirror/state";

const countLinks = (text: string) => (text.match(/\[\[[^\]]+\]\]/g) ?? []).length;

export const linkCount = StateField.define<number>({
  create: (state) => countLinks(state.doc.toString()),
  update: (value, tr) => (tr.docChanged ? countLinks(tr.state.doc.toString()) : value),
});
// Luego: state.field(linkCount)
```

`create` calcula el valor inicial; `update` recibe el valor anterior y la transacción. Si nada relevante cambió, devolver el mismo valor cuesta nada; eso importa porque `update` se ejecuta en **cada** transacción, también al mover el cursor.

## En Obsidian: registerEditorExtension

```ts
this.registerEditorExtension([linkCount, linkCounter(statusEl)]);
```

Obsidian añade tus extensiones a **todos** los editores Markdown, los que ya están abiertos y los que se abran, y las quita al desactivar el plugin. No hace falta `onunload`.

Si quieres activarlas y desactivarlas con un ajuste, registra un arreglo y cámbialo después: `registerEditorExtension(this.extensions)`; al cambiar el ajuste vacías o rellenas `this.extensions` y llamas a `this.app.workspace.updateOptions()`.

## Una sola copia de CodeMirror

Tu plugin importa `@codemirror/state` y `@codemirror/view`, pero no los empaqueta: en `esbuild.config.mjs` están en `external`, y en tiempo de ejecución Obsidian entrega su propia copia. Tiene que ser la misma: CodeMirror reconoce sus piezas por identidad, y un `StateField` creado con otra copia no le sirve. Por eso en `package.json` van como `devDependencies` (solo para los tipos) y en las versiones exactas que declara el paquete `obsidian` (`docs/stack-versions.md`).

Obsidian también exporta algunos campos propios para usar desde tus extensiones: `editorInfoField` (qué nota hay en ese editor: `state.field(editorInfoField).file`) y `editorLivePreviewField` (`true` en **Live Preview**, `false` en **Source mode**).

## Para practicar

[Lab 02](../2-practicas/lab-02-estado-y-transacciones/README.md): un estado en Node, un `StateField` y un contador en la barra de estado.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — La API del editor](01-la-api-del-editor.md) | [Teoría — Decoraciones y view plugins](03-decoraciones-y-view-plugins.md) → |

[↑ Semana 18](../README.md)
