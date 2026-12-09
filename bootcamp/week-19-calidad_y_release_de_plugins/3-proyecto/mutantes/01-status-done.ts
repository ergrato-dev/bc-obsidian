// Mutante del autograding (semana 19): reemplaza una función de tu src/logic.ts por una versión
// con un error y deja las demás como están. Tus tests tienen que fallar con él.
// Error: done también "avanza" (a done).
import { nextStatus as original } from "./logic.orig.ts";
export * from "./logic.orig.ts";
export function nextStatus(status: unknown): string | null {
  return original(status) ?? (status === "done" ? "done" : null);
}
