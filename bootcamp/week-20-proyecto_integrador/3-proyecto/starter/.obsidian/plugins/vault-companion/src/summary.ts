// Resumen del estado de una carpeta del vault: lógica pura, sin la API de Obsidian, para probarla
// con node --test. health.ts la conecta con el vault y el MetadataCache.
import { matchesFilter } from "./logic.ts";

// Lo que el resumen necesita de cada nota: su ruta, su status y las rutas a las que enlaza.
export interface NoteLinks {
  path: string;
  status: unknown;
  links: string[];
}

export interface VaultSummary {
  total: number;
  byStatus: [string, number][];
  orphans: string[];
}

// TODO 1: devuelve el resumen de las notas de folder (usa matchesFilter con la clave "folder"):
// - total: cuántas notas hay en folder.
// - byStatus: pares [status, cuántas], ordenados por status; "none" si el status no es texto o está vacío.
// - orphans: rutas de las notas de folder sin enlaces de salida ni de entrada, ordenadas. Los enlaces
//   de entrada llegan desde cualquier nota del vault, y un enlace de una nota a sí misma no cuenta.
export function summarizeVault(notes: NoteLinks[], folder: string): VaultSummary {
  void matchesFilter;
  void notes;
  void folder;
  return { total: 0, byStatus: [], orphans: [] };
}
