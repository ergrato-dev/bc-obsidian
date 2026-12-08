import { Editor, Notice, Plugin, TFile, moment } from "obsidian";

const REPORT_PATH = "Vault report.md";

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

  onunload(): void {
    console.log("hello-vault: onunload");
  }
}
