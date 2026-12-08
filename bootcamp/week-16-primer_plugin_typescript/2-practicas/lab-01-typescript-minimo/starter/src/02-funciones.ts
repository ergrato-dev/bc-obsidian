import { notes } from "./notes.ts";
import type { Note } from "./notes.ts";

// TODO 1: devuelve una frase como "Luna (object, done) → 1 enlace(s)".
function describe(note: Note): string {
  return "";
}

// TODO 2: cuenta cuántas notas hay de cada status: { done: 2, review: 1, draft: 1 }.
function countByStatus(list: Note[]): Record<string, number> {
  const counts: Record<string, number> = {};
  return counts;
}

for (const note of notes) {
  console.log(describe(note));
}
console.log(countByStatus(notes));
// TODO 3: con filter y map, imprime los títulos de las notas que enlazan a "Luna".
