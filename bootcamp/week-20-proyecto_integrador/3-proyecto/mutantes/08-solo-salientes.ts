// Mutante del autograding (semana 20): reemplaza summarizeVault de tu src/summary.ts por una versión
// con un error. Tus tests tienen que fallar con él.
// Error: una nota sin enlaces de salida es huérfana aunque otras la enlacen.
import { summarizeVault as original, type NoteLinks, type VaultSummary } from "./summary.orig.ts";
export * from "./summary.orig.ts";
export function summarizeVault(notes: NoteLinks[], folder: string): VaultSummary {
  const summary = original(notes, folder);
  const extra = notes
    .filter((n) => n.path.startsWith(folder.replace(/\/?$/, "/")) && n.links.every((t) => t === n.path))
    .map((n) => n.path);
  return { ...summary, orphans: [...new Set([...summary.orphans, ...extra])].sort() };
}
