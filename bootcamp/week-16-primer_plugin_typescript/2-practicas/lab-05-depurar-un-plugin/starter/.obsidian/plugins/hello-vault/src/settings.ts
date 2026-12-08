import { App, PluginSettingTab, Setting } from "obsidian";
import type HelloVault from "./main";

export interface HelloSettings {
  timeFormat: string;
  countScope: "vault" | "domain";
  countAttachments: boolean;
}

export const DEFAULT_SETTINGS: HelloSettings = {
  timeFormat: "HH:mm",
  countScope: "vault",
  countAttachments: "false",
};

export class HelloSettingTab extends PluginSettingTab {
  plugin: HelloVault;

  constructor(app: App, plugin: HelloVault) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display(): void {
    const { containerEl } = this;
    containerEl.empty();

    new Setting(containerEl)
      .setName("Time format")
      .setDesc("Moment.js format for Insert current time.")
      .addText((text) =>
        text
          .setPlaceholder(DEFAULT_SETTINGS.timeFormat)
          .setValue(this.plugin.settings.timeFormat)
          .onChange(async (value) => {
            this.plugin.settings.timeFormat = value;
          }),
      );

    new Setting(containerEl)
      .setName("Count scope")
      .setDesc("Which notes Count notes counts.")
      .addDropdown((dropdown) =>
        dropdown
          .addOptions({ vault: "Whole vault", domain: "Only domain/" })
          .setValue(this.plugin.settings.countScope)
          .onChange(async (value) => {
            this.plugin.settings.countScope = value as HelloSettings["countScope"];
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName("Count attachments")
      .setDesc("Count every file, not only notes.")
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.countAttachments).onChange(async (value) => {
          this.plugin.settings.countAttachments = value;
          await this.plugin.saveSettings();
        }),
      );
  }
}
