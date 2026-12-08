import { StateField } from "@codemirror/state";
import { ViewPlugin, type EditorView, type ViewUpdate } from "@codemirror/view";

const countLinks = (text: string): number => (text.match(/\[\[[^\]]+\]\]/g) ?? []).length;

// Número de enlaces internos de la nota, recalculado solo cuando cambia el texto.
export const linkCount = StateField.define<number>({
  create: (state) => countLinks(state.doc.toString()),
  update: (value, tr) => (tr.docChanged ? countLinks(tr.state.doc.toString()) : value),
});

// Muestra linkCount en la barra de estado. Un ViewPlugin vive mientras vive el editor y ve cada actualización.
export function linkCounter(statusEl: HTMLElement) {
  return ViewPlugin.fromClass(
    class {
      constructor(view: EditorView) {
        this.show(view);
      }
      update(update: ViewUpdate): void {
        // focusChanged: al pasar a otra nota abierta, la barra muestra la suya.
        if (update.docChanged || update.focusChanged) this.show(update.view);
      }
      show(view: EditorView): void {
        statusEl.setText(`Links: ${view.state.field(linkCount)}`);
      }
    },
  );
}
