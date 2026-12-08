import { Editor, Notice, Plugin, TFile, moment, normalizePath } from "obsidian";
import { CompanionSettingTab, DEFAULT_SETTINGS, type CompanionSettings } from "./settings";

export default class VaultCompanion extends Plugin {
  settings: CompanionSettings = { ...DEFAULT_SETTINGS };

  async onload(): Promise<void> {
    await this.loadSettings();

    // TODO (paso 4): comando "new-inbox-note", nombre "Create inbox note",
    // que llama a this.createInboxNote().

    // TODO (paso 4): comando de editor "insert-date", nombre "Insert today's date",
    // que escribe la fecha de hoy con el formato de this.settings.dateFormat.

    // TODO (paso 4): comando "copy-obsidian-uri", nombre "Copy Obsidian URI of this note",
    // disponible solo con una nota activa (checkCallback) y que llama a this.copyUri(file).

    // TODO (paso 4): icono "inbox" en la cinta que también crea una captura.

    // TODO (paso 5): la pestaña de ajustes CompanionSettingTab.
  }

  async loadSettings(): Promise<void> {
    // TODO (paso 5): mezcla DEFAULT_SETTINGS con lo que devuelve this.loadData(),
    // en un objeto nuevo.
  }

  async saveSettings(): Promise<void> {
    // TODO (paso 5): guarda this.settings con this.saveData().
  }

  async createInboxNote(): Promise<TFile> {
    // TODO (paso 4): crea la carpeta de this.settings.inboxFolder si no existe,
    // crea "Captura YYYY-MM-DD HHmmss.md" con type: capture y created de hoy,
    // ábrela si this.settings.openNewNote y avisa con un Notice.
    throw new Error("TODO: createInboxNote");
  }

  async copyUri(file: TFile): Promise<void> {
    // TODO (paso 4): copia obsidian://open?vault=...&file=... (ruta sin .md,
    // cada parte con encodeURIComponent) y avisa con un Notice.
  }
}
