import { notes } from "./notes.ts";
import type { Note } from "./notes.ts";

// Simula leer una nota del disco: tarda ms milisegundos y devuelve una Promise.
function loadNote(title: string, ms: number): Promise<Note> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const note = notes.find((n) => n.title === title);
      if (note) resolve(note);
      else reject(new Error(`No existe la nota ${title}`));
    }, ms);
  });
}

async function oneByOne(): Promise<void> {
  const start = Date.now();
  const a = await loadNote("Luna", 300);
  const b = await loadNote("Júpiter", 300);
  console.log(`Una tras otra: ${a.title} y ${b.title} en ~${Math.round((Date.now() - start) / 100) * 100} ms`);
}

// TODO 1: allAtOnce() carga las mismas dos notas a la vez con Promise.all.
async function allAtOnce(): Promise<void> {}

// TODO 2: missing() intenta cargar "Plutón" y, con try/catch, imprime el mensaje del error.
async function missing(): Promise<void> {}

await oneByOne();
await allAtOnce();
await missing();
