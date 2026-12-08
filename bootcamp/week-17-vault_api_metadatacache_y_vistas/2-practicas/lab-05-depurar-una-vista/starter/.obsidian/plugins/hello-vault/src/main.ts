import { Editor, Notice, Plugin, TFile, getAllTags, moment, normalizePath } from "obsidian";

import { StatsView, VIEW_TYPE_STATS } from "./stats-view";

const REPORT_PATH = "Vault report.md";
const TAG_REPORT_PATH = "Tag report.md";
const ARCHIVE_FOLDER = "archive";

export default class HelloVault extends Plugin {
  async onload(): Promise<void> {
    console.log("hello-vault: onload");

    this.addCommand({
      id: "count-notes",
      name: "Count notes",
      callback: () => this.countNotes(),
    });

    this.addCommand({
      id: "insert-time",
      name: "Insert current time",
      editorCallback: (editor: Editor) => {
        editor.replaceSelection(moment().format("HH:mm"));
      },
    });

    this.addCommand({
      id: "copy-note-link",
      name: "Copy link to this note",
      checkCallback: (checking: boolean) => {
        const file = this.app.workspace.getActiveFile();
        if (!file) return false;
        if (!checking) {
          void navigator.clipboard.writeText(`[[${file.basename}]]`);
          new Notice(`Copied [[${file.basename}]]`);
        }
        return true;
      },
    });

    this.addCommand({
      id: "longest-note",
      name: "Show longest note",
      callback: () => this.longestNote(),
    });

    this.addCommand({
      id: "write-report",
      name: "Write vault report",
      callback: () => this.writeReport(),
    });

    this.addCommand({
      id: "add-review-task",
      name: "Add review task",
      checkCallback: (checking: boolean) => {
        const file = this.app.workspace.getActiveFile();
        if (!file || file.extension !== "md") return false;
        if (!checking) void this.addReviewTask(file);
        return true;
      },
    });

    this.addCommand({
      id: "note-info",
      name: "Show note info",
      checkCallback: (checking: boolean) => {
        const file = this.app.workspace.getActiveFile();
        if (!file || file.extension !== "md") return false;
        if (!checking) this.noteInfo(file);
        return true;
      },
    });

    this.addCommand({
      id: "show-backlinks",
      name: "Show backlinks",
      checkCallback: (checking: boolean) => {
        const file = this.app.workspace.getActiveFile();
        if (!file) return false;
        if (!checking) {
          const names = this.backlinksOf(file).map((p) => p.split("/").pop()?.replace(/\.md$/, ""));
          new Notice(`${names.length} backlinks: ${names.join(", ")}`);
        }
        return true;
      },
    });

    this.addCommand({
      id: "tag-report",
      name: "Write tag report",
      callback: () => this.writeTagReport(),
    });

    this.addCommand({
      id: "unresolved-links",
      name: "Show unresolved links",
      callback: () => this.showUnresolved(),
    });

    this.addCommand({
      id: "mark-reviewed",
      name: "Mark note as reviewed",
      checkCallback: (checking: boolean) => {
        const file = this.app.workspace.getActiveFile();
        if (!file || file.extension !== "md") return false;
        if (!checking) void this.markReviewed(file);
        return true;
      },
    });

    this.addCommand({
      id: "archive-note",
      name: "Archive note",
      checkCallback: (checking: boolean) => {
        const file = this.app.workspace.getActiveFile();
        if (!file || file.extension !== "md" || file.path.startsWith(`${ARCHIVE_FOLDER}/`)) return false;
        if (!checking) void this.archiveNote(file);
        return true;
      },
    });

    // Al abrir el vault, Obsidian emite create por cada archivo: se escucha cuando ya cargó.
    this.app.workspace.onLayoutReady(() => {
      this.registerEvent(this.app.vault.on("create", (file) => new Notice(`New: ${file.path}`)));
    });
    this.registerEvent(
      this.app.vault.on("rename", (file, oldPath) => console.log(`hello-vault: ${oldPath} → ${file.path}`)),
    );

    this.registerView(VIEW_TYPE_STATS, (leaf) => new StatsView(leaf));

    this.addCommand({
      id: "open-stats",
      name: "Open note stats",
      callback: () => this.activateStats(),
    });

    this.app.workspace.on("file-open", () => this.refreshStats());

    this.addRibbonIcon("hash", "Count notes", () => this.countNotes());
  }

  countNotes(): void {
    const files = this.app.vault.getMarkdownFiles();
    const byFolder: Record<string, number> = {};
    for (const file of files) {
      const folder = file.parent?.path ?? "/";
      byFolder[folder] = (byFolder[folder] ?? 0) + 1;
    }
    const parts = Object.keys(byFolder)
      .sort()
      .map((folder) => `${folder}: ${byFolder[folder]}`);
    new Notice(`${files.length} notes · ${parts.join(" · ")}`);
  }

  async countWords(file: TFile): Promise<number> {
    const text = await this.app.vault.cachedRead(file);
    return text.split(/\s+/).filter((w) => w.length > 0).length;
  }

  async longestNote(): Promise<void> {
    let best: TFile | null = null;
    let bestWords = 0;
    for (const file of this.app.vault.getMarkdownFiles()) {
      const words = await this.countWords(file);
      if (words > bestWords) {
        best = file;
        bestWords = words;
      }
    }
    new Notice(best ? `Longest: ${best.basename} (${bestWords} words)` : "No notes");
  }

  async writeReport(): Promise<void> {
    const rows: string[] = [];
    for (const file of this.app.vault.getMarkdownFiles()) {
      if (file.path === REPORT_PATH) continue;
      rows.push(`| [[${file.basename}]] | ${file.parent?.path ?? "/"} | ${await this.countWords(file)} |`);
    }
    rows.sort();
    const text = ["# Vault report", "", "| Note | Folder | Words |", "|---|---|---|", ...rows, ""].join("\n");
    await this.writeNote(REPORT_PATH, text);
    new Notice(`${REPORT_PATH}: ${rows.length} notes`);
  }

  // Crea la nota o, si ya existe, reemplaza su contenido.
  async writeNote(path: string, text: string): Promise<TFile> {
    const existing = this.app.vault.getFileByPath(path);
    if (existing) {
      await this.app.vault.process(existing, () => text);
      return existing;
    }
    return this.app.vault.create(path, text);
  }

  async addReviewTask(file: TFile): Promise<void> {
    await this.app.vault.process(file, (text) => text.replace(/\n*$/, "\n\n- [ ] Revisar esta nota\n"));
    new Notice(`Task added to ${file.basename}`);
  }

  noteInfo(file: TFile): void {
    const cache = this.app.metadataCache.getFileCache(file);
    const type = cache?.frontmatter?.type ?? "no type";
    const status = cache?.frontmatter?.status ?? "no status";
    const tags = cache ? (getAllTags(cache) ?? []) : [];
    const headings = cache?.headings?.length ?? 0;
    const links = cache?.links?.length ?? 0;
    new Notice(`${file.basename}: ${type}, ${status} · ${tags.length} tags · ${headings} headings · ${links} links`);
  }

  backlinksOf(file: TFile): string[] {
    return Object.entries(this.app.metadataCache.resolvedLinks)
      .filter(([source, targets]) => source !== file.path && targets[file.path])
      .map(([source]) => source)
      .sort();
  }

  async writeTagReport(): Promise<void> {
    const counts: Record<string, number> = {};
    for (const file of this.app.vault.getMarkdownFiles()) {
      const cache = this.app.metadataCache.getFileCache(file);
      // Set: un tag que está en el frontmatter y en el texto cuenta una vez por nota.
      for (const tag of new Set(cache ? (getAllTags(cache) ?? []) : [])) {
        counts[tag] = (counts[tag] ?? 0) + 1;
      }
    }
    const rows = Object.entries(counts)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tag, n]) => `| ${tag} | ${n} |`);
    await this.writeNote(TAG_REPORT_PATH, ["# Tag report", "", "| Tag | Notes |", "|---|---|", ...rows, ""].join("\n"));
    new Notice(`${TAG_REPORT_PATH}: ${rows.length} tags`);
  }

  showUnresolved(): void {
    const found: string[] = [];
    for (const [source, targets] of Object.entries(this.app.metadataCache.unresolvedLinks)) {
      for (const target of Object.keys(targets)) found.push(`${source} → ${target}`);
    }
    new Notice(found.length ? found.join("\n") : "No unresolved links");
  }

  async markReviewed(file: TFile): Promise<void> {
    await this.app.fileManager.processFrontMatter(file, (fm) => {
      fm.reviewed = moment().format("YYYY-MM-DD");
    });
    new Notice(`${file.basename}: reviewed`);
  }

  async archiveNote(file: TFile): Promise<void> {
    if (!this.app.vault.getAbstractFileByPath(ARCHIVE_FOLDER)) {
      await this.app.vault.createFolder(ARCHIVE_FOLDER);
    }
    const to = normalizePath(`${ARCHIVE_FOLDER}/${file.basename} ${moment().format("YYYY-MM-DD")}.md`);
    await this.app.fileManager.renameFile(file, to);
    new Notice(`Archived as ${to}`);
  }

  async activateStats(): Promise<void> {
    const { workspace } = this.app;
    const leaf = workspace.getRightLeaf(false);
    if (!leaf) return;
    await leaf.setViewState({ type: "hello-vault-stat", active: true });
    await workspace.revealLeaf(leaf);
  }

  refreshStats(): void {
    for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE_STATS)) {
      if (leaf.view instanceof StatsView) void leaf.view.render();
    }
  }

  onunload(): void {
    console.log("hello-vault: onunload");
  }
}
