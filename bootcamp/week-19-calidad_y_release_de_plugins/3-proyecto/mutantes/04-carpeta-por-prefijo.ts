// Mutante del autograding (semana 19): reemplaza una función de tu src/logic.ts por una versión
// con un error y deja las demás como están. Tus tests tienen que fallar con él.
// Error: folder: domain también deja pasar domain-old/.
import { matchesFilter as original } from "./logic.orig.ts";
export * from "./logic.orig.ts";
export function matchesFilter(path: string, frontmatter: Record<string, unknown> | undefined, key: string, value: string): boolean {
  if (key === "folder") return path.startsWith(value);
  return original(path, frontmatter, key, value);
}
