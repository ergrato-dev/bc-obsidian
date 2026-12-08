import { ItemView, getAllTags } from "obsidian";

export const VIEW_TYPE_PANEL = "vault-companion-panel";

interface Item {
  text: string;
  // Ruta de la nota a la que lleva el clic; sin ella el elemento es solo texto.
  path?: string;
}

// "domain/Júpiter.md" -> "Júpiter"; un adjunto conserva su extensión.
const linkName = (path: string): string => {
  const name = path.split("/").pop() ?? path;
  return name.endsWith(".md") ? name.slice(0, -3) : name;
};

export class NotePanelView extends ItemView {
  getViewType(): string {
    return VIEW_TYPE_PANEL;
  }

  // TODO (paso 2): el título de la pestaña es "Note panel".
  getDisplayText(): string {
    return "";
  }

  // TODO (paso 2): getIcon() devuelve "info".

  async onOpen(): Promise<void> {
    this.render();
  }

  async onClose(): Promise<void> {
    this.contentEl.empty();
  }

  render(): void {
    const el = this.contentEl;
    el.empty();
    // TODO (paso 2): sin nota Markdown activa, un <p> con "No note open." y return.

    // TODO (paso 3): un <h4> con el nombre de la nota y cinco secciones con this.section():
    // Properties, Tags, Links, Backlinks y Unresolved links.
  }

  // Una sección: título <h5> y una lista; si no hay elementos, un <p> con "None".
  private section(title: string, items: Item[]): void {
    this.contentEl.createEl("h5", { text: title });
    if (items.length === 0) {
      this.contentEl.createEl("p", { text: "None", cls: "vault-companion-empty" });
      return;
    }
    const list = this.contentEl.createEl("ul");
    for (const item of items) {
      const li = list.createEl("li");
      if (!item.path) {
        li.setText(item.text);
        continue;
      }
      const path = item.path;
      const a = li.createEl("a", { text: item.text, cls: "internal-link" });
      a.addEventListener("click", (evt) => {
        evt.preventDefault();
        void this.app.workspace.openLinkText(path, "", false);
      });
    }
  }
}
