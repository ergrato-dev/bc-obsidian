import type { Note } from "./notes.ts";

// Tres errores a propósito: tsc los encuentra antes de ejecutar nada.
const total: number = "4";

const saturn: Note = {
  title: "Saturno",
  type: "object",
  links: ["Telescopio refractor"],
};

console.log(`${saturn.titel} tiene ${saturn.links.length} enlace(s); total: ${total}`);
