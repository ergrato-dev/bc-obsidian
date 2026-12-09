// Mutante del autograding (semana 19): reemplaza una función de tu src/logic.ts por una versión
// con un error y deja las demás como están. Tus tests tienen que fallar con él.
// Error: una línea que no es clave: valor deja la lista vacía en vez de lanzar Invalid line.
import { parseFilters as original } from "./logic.orig.ts";
export * from "./logic.orig.ts";
export function parseFilters(source: string): [string, string][] {
  try {
    return original(source);
  } catch {
    return [];
  }
}
