// Mutante del autograding (semana 19): reemplaza una función de tu src/logic.ts por una versión
// con un error y deja las demás como están. Tus tests tienen que fallar con él.
// Error: una selección de varias líneas se acepta como nombre de nota.
import { linkableSelection as original } from "./logic.orig.ts";
export * from "./logic.orig.ts";
export function linkableSelection(text: string): boolean {
  return original(text.replace(/\n/g, " "));
}
