import { RangeSetBuilder, StateField, type EditorState, type Extension } from "@codemirror/state";
import { Decoration, EditorView, type DecorationSet } from "@codemirror/view";
import type { App } from "obsidian";

// [[destino]], [[destino|alias]] o [[destino#encabezado]]: el grupo 1 es el destino.
const WIKILINK = /\[\[([^\]|#^]*)[^\]]*\]\]/g;

// TODO 1: una decoración Decoration.mark con la clase "vc-unresolved", guardada en una constante.

// Texto que puede ser el nombre de una nota: una línea, sin corchetes.
export function linkableSelection(text: string): boolean {
  // TODO 2: true si text no queda vacío al quitarle los espacios y no tiene saltos de línea ni corchetes.
  return false;
}

function build(app: App, state: EditorState): DecorationSet {
  const builder = new RangeSetBuilder<Decoration>();
  // matchAll recorre el texto en orden: RangeSetBuilder exige añadir de menor a mayor.
  for (const m of state.doc.toString().matchAll(WIKILINK)) {
    // TODO 3: si el destino (m[1] sin espacios) no está vacío y getFirstLinkpathDest no lo encuentra,
    // añade la decoración del TODO 1 de m.index a m.index + m[0].length.
  }
  return builder.finish();
}

// Subraya en el editor los enlaces internos que no llevan a ninguna nota.
export function unresolvedLinks(app: App): Extension {
  // TODO 4: devuelve un StateField<DecorationSet> con create (build), update (build solo si
  // tr.docChanged) y provide (EditorView.decorations.from).
  return [];
}
