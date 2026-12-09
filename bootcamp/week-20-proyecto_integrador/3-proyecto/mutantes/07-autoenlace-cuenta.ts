// Mutante del autograding (semana 20): reemplaza summarizeVault de tu src/summary.ts por una versión
// con un error. Tus tests tienen que fallar con él.
// Error: una nota que solo se enlaza a sí misma no cuenta como huérfana.
import { summarizeVault as original, type NoteLinks, type VaultSummary } from "./summary.orig.ts";
export * from "./summary.orig.ts";
export function summarizeVault(notes: NoteLinks[], folder: string): VaultSummary {
  const summary = original(notes, folder);
  const selfLinked = new Set(notes.filter((n) => n.links.includes(n.path)).map((n) => n.path));
  return { ...summary, orphans: summary.orphans.filter((path) => !selfLinked.has(path)) };
}
