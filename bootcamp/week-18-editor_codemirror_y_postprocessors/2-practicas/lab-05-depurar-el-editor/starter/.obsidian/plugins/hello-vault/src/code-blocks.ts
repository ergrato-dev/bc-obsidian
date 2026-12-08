import { MarkdownRenderChild, type App } from "obsidian";

// ```hello-count: una carpeta por línea; dibuja cuántas notas Markdown hay dentro de cada una.
export function renderCount(app: App, source: string, el: HTMLElement): void {
  const folders = source
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
  const list = el.createEl("ul");
  for (const folder of folders) {
    if (!app.vault.getFolderByPath(folder)) {
      list.innerHTML += `<li class="hv-error">${folder}: no such folder</li>`;
      continue;
    }
    const total = app.vault.getMarkdownFiles().filter((f) => f.path.startsWith(folder + "/")).length;
    list.innerHTML += `<li>${folder}: ${total} notes</li>`;
  }
}

// ```hello-timer: segundos desde que el bloque apareció en pantalla.
export class Timer extends MarkdownRenderChild {
  onload(): void {
    const start = Date.now();
    const tick = () => this.containerEl.setText(`${Math.floor((Date.now() - start) / 1000)} s`);
    tick();
    // registerInterval para el temporizador en onunload, cuando el bloque deja de mostrarse.
    this.registerInterval(window.setInterval(tick, 1000));
  }
}
