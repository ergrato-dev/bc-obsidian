import { Editor, Notice, Plugin, moment } from "obsidian";
import { linkCount, linkCounter } from "./link-counter";
import { todoMarks } from "./todo-marks";
import { Timer, renderCount } from "./code-blocks";

// "- texto" pasa a "- [ ] texto" y al revés; cualquier otra línea se convierte en tarea.
export function toggleTask(line: string): string {
  const task = line.match(/^(\s*)- \[[ x]\] (.*)$/);
  if (task) return `${task[1]}- ${task[2]}`;
  const item = line.match(/^(\s*)- (.*)$/);
  if (item) return `${item[1]}- [ ] ${item[2]}`;
  return `- [ ] ${line}`;
}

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
      id: "show-cursor",
      name: "Show cursor position",
      editorCallback: (editor: Editor) => {
        const { line, ch } = editor.getCursor();
        // Obsidian cuenta líneas y columnas desde 0; las personas, desde 1.
        new Notice(`Line ${line + 1}, column ${ch + 1} of ${editor.lineCount()} lines`);
      },
    });

    this.addCommand({
      id: "uppercase-selection",
      name: "Uppercase selection",
      editorCallback: (editor: Editor) => {
        editor.replaceSelection(editor.getSelection().toUpperCase());
      },
    });

    this.addCommand({
      id: "toggle-task",
      name: "Toggle task on this line",
      editorCallback: (editor: Editor) => {
        // La primera línea de la nota es la 1.
        const line = editor.getCursor().line + 1;
        editor.setLine(line, toggleTask(editor.getLine(line)));
      },
    });

    this.addCommand({
      id: "duplicate-line",
      name: "Duplicate line",
      editorCallback: (editor: Editor) => {
        const { line, ch } = editor.getCursor();
        const text = editor.getLine(line);
        // Insertar al final de la línea (sin to): no se borra nada.
        editor.replaceRange("\n" + text, { line, ch: text.length });
        editor.setCursor({ line: line + 1, ch });
      },
    });

    const status = this.addStatusBarItem();
    // El campo va antes que el ViewPlugin que lo lee.
    this.registerEditorExtension([linkCount, linkCounter(status)]);
    this.registerEditorExtension(todoMarks);

    this.registerMarkdownCodeBlockProcessor("hello-count", (source, el) => renderCount(this.app, source, el));
    this.registerMarkdownCodeBlockProcessor("hello-timer", (_source, el) => new Timer(el).load());

    // Vista de lectura: cada enlace externo muestra su dominio al pasar el ratón.
    this.registerMarkdownPostProcessor((el) => {
      for (const a of Array.from(el.querySelectorAll<HTMLAnchorElement>("a.external-link"))) {
        a.title = new URL(a.href).hostname;
      }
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
