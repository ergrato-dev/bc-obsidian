// Mutante del autograding (semana 20): reemplaza summarizeVault de tu src/summary.ts por una versión
// con un error. Tus tests tienen que fallar con él.
// Error: las notas sin status no se cuentan en byStatus.
import { summarizeVault as original, type NoteLinks, type VaultSummary } from "./summary.orig.ts";
export * from "./summary.orig.ts";
export function summarizeVault(notes: NoteLinks[], folder: string): VaultSummary {
  const summary = original(notes, folder);
  return { ...summary, byStatus: summary.byStatus.filter(([status]) => status !== "none") };
}
