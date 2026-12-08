# Ajustes y datos del plugin

Un plugin útil se adapta: la carpeta de capturas no se llama igual en todos los vaults. Los **ajustes** son un objeto que el plugin guarda en `data.json` y una **pestaña** en **Settings** para cambiarlos sin tocar código.

## Tres piezas

```ts
export interface CompanionSettings {      // 1. la forma
  inboxFolder: string;
  dateFormat: string;
  openNewNote: boolean;
}

export const DEFAULT_SETTINGS: CompanionSettings = {   // 2. los valores por defecto
  inboxFolder: "inbox",
  dateFormat: "YYYY-MM-DD",
  openNewNote: true,
};

settings: CompanionSettings = { ...DEFAULT_SETTINGS };  // 3. los valores actuales, en el plugin
```

La **interface** hace que `tsc` te avise si escribes `this.settings.inboxFoldr` o guardas un texto donde va un booleano. `{ ...DEFAULT_SETTINGS }` crea una **copia** del objeto (el operador `...` reparte sus propiedades en uno nuevo).

## loadData y saveData

```ts
async loadSettings() {
  this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
}

async saveSettings() {
  await this.saveData(this.settings);
}
```

- **`saveData(objeto)`** escribe el objeto como JSON en `.obsidian/plugins/ID/data.json`.
- **`loadData()`** lo lee. La primera vez, sin `data.json`, devuelve `null`.
- **`Object.assign({}, A, B)`** copia en un objeto nuevo primero `A` y después `B`, que pisa lo que repite. Así, si `data.json` solo tiene `dateFormat` (porque lo escribió una versión antigua del plugin, o una persona a mano), los otros dos ajustes salen de los valores por defecto.

El `{}` del principio importa. `Object.assign(DEFAULT_SETTINGS, datos)` **modificaría** `DEFAULT_SETTINGS`: los "valores por defecto" dejarían de serlo y el `placeholder` de la pestaña mostraría el valor guardado. Un error silencioso, sin mensaje.

`data.json` es configuración: va a git con el resto de `.obsidian/`. Nunca guardes ahí una contraseña ni una clave.

## La pestaña de ajustes

![La pestaña de ajustes: cada Setting tiene nombre, descripción y un control; onChange actualiza this.settings y saveSettings escribe data.json](../0-assets/04-ajustes-y-data-json.svg)

```ts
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
            this.plugin.settings.inboxFolder = value.trim() || DEFAULT_SETTINGS.inboxFolder;
            await this.plugin.saveSettings();
          }),
      );
  }
}
```

- **`display()`** dibuja la pestaña cada vez que la abres. `containerEl.empty()` borra lo anterior: sin él, cada visita añadiría los ajustes otra vez debajo.
- **`new Setting(containerEl)`** es una fila: `setName`, `setDesc` y **un control**. Los métodos devuelven el mismo objeto, por eso se encadenan con `.`.
- **Controles**: `addText` (texto), `addToggle` (interruptor), `addDropdown` (lista de opciones con `addOptions({ valor: "Texto visible" })`), `addSlider`, `addButton`.
- **`onChange`** recibe cada cambio. Actualiza `this.plugin.settings` **y guarda**. Si solo actualizas, el plugin funciona hasta que cierras Obsidian, y al volver el cambio ha desaparecido: `data.json` nunca se escribió.

En `onload()` la registras con `this.addSettingTab(new CompanionSettingTab(this.app, this))`: aparece en **Settings**, bajo **Community plugins**, con el nombre del plugin.

## Qué guarda saveData

`saveData` guarda **el objeto entero** que le pasas, no solo el ajuste que cambió. Si cambias **Inbox folder** a `captura`, `data.json` queda:

```json
{"inboxFolder":"captura","dateFormat":"YYYY-MM-DD","openNewNote":true}
```

Lo compruebas en disco con `jq . .obsidian/plugins/vault-companion/data.json`. Si editas `data.json` a mano, Obsidian no se entera hasta que el plugin vuelve a llamar a `loadData()`: desactiva y activa el plugin, o **Reload app without saving**.

## Los ajustes, usados

Un ajuste que nada lee es decoración. Cada uno debe cambiar algo observable:

| Ajuste | Lo lee | Efecto |
|---|---|---|
| `inboxFolder` | `createInboxNote()` | Dónde se crea la captura (y la carpeta, si no existe) |
| `dateFormat` | **Insert today's date** | Cómo se escribe la fecha |
| `openNewNote` | `createInboxNote()` | Si la captura se abre al crearla |

`created` en el frontmatter de la captura **no** usa `dateFormat`: es una property de tipo fecha y va siempre en ISO (`YYYY-MM-DD`), como pide el vault desde la semana 04.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Comandos, avisos e iconos](04-comandos-y-la-interfaz.md) | [Índice de labs](../2-practicas/README.md) → |

[↑ Semana 16](../README.md)
