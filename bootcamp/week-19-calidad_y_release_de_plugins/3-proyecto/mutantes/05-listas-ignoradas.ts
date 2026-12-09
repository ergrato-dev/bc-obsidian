// Mutante del autograding (semana 19): reemplaza una función de tu src/logic.ts por una versión
// con un error y deja las demás como están. Tus tests tienen que fallar con él.
// Error: una property que es lista (tags, aliases) nunca casa.
import { matchesFilter as original } from "./logic.orig.ts";
export * from "./logic.orig.ts";
export function matchesFilter(path: string, frontmatter: Record<string, unknown> | undefined, key: string, value: string): boolean {
  if (Array.isArray(frontmatter?.[key])) return false;
  return original(path, frontmatter, key, value);
}
