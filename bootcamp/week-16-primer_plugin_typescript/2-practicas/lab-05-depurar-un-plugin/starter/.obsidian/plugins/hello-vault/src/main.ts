import { Editor, Notice, Plugin, moment } from "obsidian";
import { DEFAULT_SETTINGS, HelloSettingTab, type HelloSettings } from "./settings";

export default class HelloVault extends Plugin {
  settings: HelloSettings = { ...DEFAULT_SETTINGS };

  async onload(): Promise<void> {
    console.log("hello-vault: onload");
    await this.loadSettings();

    this.addCommand({
      id: "count-notes",
      name: "Count notes",
      callback: () => this.countNotes(),
    });

    this.addCommand({
      id: "insert-time",
      name: "Insert current time",
      editorCallback: (editor: Editor) => {
        editor.replaceSelection(moment().format(this.settings.timeFormat));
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
      },
    });

    this.addRibbonIcon("hash", "Count notes", () => this.countNotes());
    this.addSettingTab(new HelloSettingTab(this.app, this));
  }

  async loadSettings(): Promise<void> {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }

  async saveSettings(): Promise<void> {
    await this.saveData(this.settings);
  }

  countNotes(): void {
    const { countScope, countAttachments } = this.settings;
    const files = countAttachments ? this.app.vault.getFiles() : this.app.vault.getMarkdownFiles();
    const counted = countScope === "domain" ? files.filter((f) => f.path.startsWith("domain/")) : files;
    new Notice(`${counted.length} ${countAttachments ? "files" : "notes"} in ${countScope === "domain" ? "domain/" : "this vault"}`);
  }

  onunload(): void {
    console.log("hello-vault: onunload");
  }
}
