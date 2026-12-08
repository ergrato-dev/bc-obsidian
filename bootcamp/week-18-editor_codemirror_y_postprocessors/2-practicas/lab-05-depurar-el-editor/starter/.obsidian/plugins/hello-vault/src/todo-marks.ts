import { RangeSetBuilder, StateField, type EditorState } from "@codemirror/state";
import { Decoration, EditorView, type DecorationSet } from "@codemirror/view";

const TODO = /\b(TODO|FIXME)\b/g;
// Una decoración describe el estilo; dónde se aplica lo dice el RangeSet.
const todoMark = Decoration.mark({ class: "hv-todo" });
const todoLine = Decoration.line({ class: "hv-todo-line" });

function build(state: EditorState): DecorationSet {
  const builder = new RangeSetBuilder<Decoration>();
  for (let n = 1; n <= state.doc.lines; n++) {
    const line = state.doc.line(n);
    const found = [...line.text.matchAll(TODO)];
    if (found.length === 0) continue;
    // Primero la de línea: empieza en line.from, antes que cualquier marca de esa línea.
    builder.add(line.from, line.from, todoLine);
    for (const m of found) builder.add(line.from + m.index, line.from + m.index + m[0].length, todoMark);
  }
  return builder.finish();
}

export const todoMarks = StateField.define<DecorationSet>({
  create: build,
  // Las marcas se mueven con el texto.
  update: (marks, tr) => marks.map(tr.changes),
  // Sin provide, el campo calcula las marcas pero el editor no las pinta.
  provide: (field) => EditorView.decorations.from(field),
});
