import { App, PluginSettingTab, Setting } from "obsidian";
import type VaultCompanion from "./main";

export interface CompanionSettings {
  inboxFolder: string;
  dateFormat: string;
  openNewNote: boolean;
}

export const DEFAULT_SETTINGS: CompanionSettings = {
  inboxFolder: "inbox",
  dateFormat: "YYYY-MM-DD",
  openNewNote: true,
};

export class CompanionSettingTab extends PluginSettingTab {
  plugin: VaultCompanion;

  constructor(app: App, plugin: VaultCompanion) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display(): void {
    const { containerEl } = this;
    containerEl.empty();

    new Setting(containerEl)
      .setName("Inbox folder")
      .setDesc("Folder where Create inbox note saves new captures.")
      .addText((text) =>
        text
          .setPlaceholder(DEFAULT_SETTINGS.inboxFolder)
          .setValue(this.plugin.settings.inboxFolder)
          .onChange(async (value) => {
            // Un campo vacío dejaría las capturas en la raíz del vault.
            this.plugin.settings.inboxFolder = value.trim() || DEFAULT_SETTINGS.inboxFolder;
            await this.plugin.saveSettings();
          }),
      );

    // TODO (paso 5): ajuste "Date format", un campo de texto igual al de arriba
    // que guarda dateFormat.

    // TODO (paso 5): ajuste "Open new note", un interruptor (addToggle) que
    // guarda openNewNote.
  }
}
