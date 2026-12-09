// Lógica pura de vault-companion: nada de "obsidian" ni "@codemirror/*" en este archivo.
// Así node --test puede importarlo fuera de Obsidian. Los nombres y las firmas son los que
// usa el autograding: no los cambies.

// TODO 1: siguiente estado de una nota: draft → review, review → done.
// done, un status desconocido o un valor que no es texto devuelven null.
export function nextStatus(status: unknown): string | null {
  return null;
}

// TODO 2: true si el texto puede ser el nombre de una nota: no vacío (sin contar espacios),
// una sola línea y sin corchetes. Es la función de editor.ts: muévela aquí.
export function linkableSelection(text: string): boolean {
  return false;
}

// TODO 3: convierte las líneas "clave: valor" de un bloque companion-list en pares [clave, valor].
// Se saltan las líneas vacías. Una línea que no es "clave: valor" lanza
// new Error(`Invalid line: ${línea sin espacios a los lados}`).
export function parseFilters(source: string): [string, string][] {
  return [];
}

// TODO 4: ¿cumple la nota un filtro? folder: X exige que path esté dentro de la carpeta X
// (domain no deja pasar domain-old/). Cualquier otra clave compara la property: texto, número
// o booleano con String(); una lista casa si alguno de sus elementos casa; un objeto no casa nunca.
export function matchesFilter(
  path: string,
  frontmatter: Record<string, unknown> | undefined,
  key: string,
  value: string,
): boolean {
  return false;
}

export interface Wikilink {
  from: number;
  to: number;
  target: string;
}

// TODO 5: los enlaces [[...]] del texto, en orden: posición de inicio (from) y de fin (to) en el
// texto, y el destino sin alias ni encabezado y sin espacios a los lados. [[#Encabezado]] da target "".
export function findWikilinks(text: string): Wikilink[] {
  return [];
}
