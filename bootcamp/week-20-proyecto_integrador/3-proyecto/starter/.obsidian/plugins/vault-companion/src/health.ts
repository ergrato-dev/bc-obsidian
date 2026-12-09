import type { App, MarkdownPostProcessorContext } from "obsidian";
import { parseFilters } from "./logic.ts";
import { summarizeVault, type NoteLinks } from "./summary.ts";

export const HEALTH_BLOCK = "companion-health";

// Convierte el bloque ```companion-health en el estado de una carpeta: cuántas notas, cuántas por
// status y cuáles están huérfanas.
export function renderHealth(app: App, source: string, el: HTMLElement, ctx: MarkdownPostProcessorContext): void {
  let folder: string | undefined;
  try {
    folder = parseFilters(source).find(([key]) => key === "folder")?.[1];
  } catch (error) {
    el.createEl("p", { text: (error as Error).message, cls: "vc-error" });
    return;
  }
  if (!folder) {
    el.createEl("p", { text: "Missing line: folder: <folder>", cls: "vc-error" });
    return;
  }

  // TODO 3: una entrada por cada nota del vault (app.vault.getMarkdownFiles()), con su ruta, la
  // property status de su frontmatter (MetadataCache) y las rutas a las que enlaza
  // (las claves de app.metadataCache.resolvedLinks[ruta]).
  const notes: NoteLinks[] = [];
  const summary = summarizeVault(notes, folder);

  el.createEl("p", { text: `${summary.total} notes in ${folder}` });
  const statuses = el.createEl("ul");
  for (const [status, count] of summary.byStatus) statuses.createEl("li", { text: `${status}: ${count}` });

  el.createEl("h6", { text: "Orphans" });
  if (summary.orphans.length === 0) {
    el.createEl("p", { text: "None" });
    return;
  }
  const list = el.createEl("ul");
  for (const path of summary.orphans) {
    const link = list.createEl("li").createEl("a", {
      text: path.replace(/^.*\//, "").replace(/\.md$/, ""),
      cls: "internal-link",
      href: path,
      attr: { "data-href": path },
    });
    link.addEventListener("click", (event) => {
      event.preventDefault();
      void app.workspace.openLinkText(path, ctx.sourcePath);
    });
  }
}
