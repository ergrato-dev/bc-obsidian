import type { App, MarkdownPostProcessorContext, TFile } from "obsidian";

export const CODE_BLOCK = "companion-list";

// Cada línea del bloque es "clave: valor". folder filtra por carpeta; cualquier otra clave, por property.
function matches(app: App, file: TFile, key: string, value: string): boolean {
  if (key === "folder") return file.path.startsWith(value.replace(/\/?$/, "/"));
  // TODO 5: lee la property key del frontmatter de file en el MetadataCache. Si es una lista,
  // ¿la incluye value (como texto)?; si no, ¿String(prop) === value? Sin la property: false.
  return false;
}

// Convierte el bloque ```companion-list en una lista de enlaces a las notas que cumplen todos los filtros.
export function renderList(app: App, source: string, el: HTMLElement, ctx: MarkdownPostProcessorContext): void {
  const filters: [string, string][] = [];
  // TODO 6: recorre las líneas de source sin las vacías. Cada una "clave: valor" va a filters;
  // si una no lo es, escribe <p class="vc-error">Invalid line: …</p> en el y termina.

  // TODO 7: las notas Markdown que cumplen todos los filtros, sin la que contiene el bloque
  // (ctx.sourcePath), ordenadas por nombre.

  // TODO 8: "No notes." en un <p> si no hay ninguna; si hay, un <ul> con un <li><a> por nota
  // (clase internal-link, href y data-href con su ruta, clic que la abre). Con createEl, nunca innerHTML.
}
