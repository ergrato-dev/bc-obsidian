import { ItemView } from "obsidian";

export const VIEW_TYPE_STATS = "hello-vault-stats";

export class StatsView extends ItemView {
  getViewType(): string {
    return VIEW_TYPE_STATS;
  }

  getDisplayText(): string {
    return "Note stats";
  }

  getIcon(): string {
    return "list";
  }

  async onOpen(): Promise<void> {
    await this.render();
  }

  async onClose(): Promise<void> {
    this.contentEl.empty();
  }

  async render(): Promise<void> {
    const el = this.contentEl;
    const file = this.app.workspace.getActiveFile();
    if (!file || file.extension !== "md") {
      el.empty();
      el.createEl("p", { text: "Open a note to see its stats." });
      return;
    }
    const text = await this.app.vault.cachedRead(file);
    const cache = this.app.metadataCache.getFileCache(file);
    // Se vacía después del await: así no queda un instante en blanco mientras se lee la nota.
    el.empty();
    el.createEl("h4", { text: file.basename });
    const facts = el.createEl("ul");
    facts.createEl("li", { text: `Words: ${text.split(/\s+/).filter((w) => w.length > 0).length}` });
    facts.createEl("li", { text: `Links: ${cache?.links?.length ?? 0}` });
    el.createEl("h5", { text: "Headings" });
    const headings = cache!.headings!;
    if (headings.length === 0) {
      el.createEl("p", { text: "No headings" });
      return;
    }
    const list = el.createEl("ul");
    list.innerHTML = headings.map((h) => `<li>H${h.level} ${h.heading}</li>`).join("");
  }
}
