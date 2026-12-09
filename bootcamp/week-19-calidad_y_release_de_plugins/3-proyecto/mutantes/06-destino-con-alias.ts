// Mutante del autograding (semana 19): reemplaza una función de tu src/logic.ts por una versión
// con un error y deja las demás como están. Tus tests tienen que fallar con él.
// Error: el destino incluye el alias o el encabezado ([[Júpiter|el gigante]] da "Júpiter|el gigante").
import { findWikilinks as original } from "./logic.orig.ts";
export * from "./logic.orig.ts";
export function findWikilinks(text: string): { from: number; to: number; target: string }[] {
  return original(text).map((link) => ({ ...link, target: text.slice(link.from + 2, link.to - 2) }));
}
