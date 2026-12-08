import { Editor, Notice, Plugin, moment } from "obsidian";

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

    this.addRibbonIcon("hash", "Count notes", () => this.countNotes());
  }

  countNotes(): void {
    const total = this.app.vault.getMarkdownFiles().length;
    new Notice(`${total} notes in this vault`);
  }

  onunload(): void {
    console.log("hello-vault: onunload");
  }
}
