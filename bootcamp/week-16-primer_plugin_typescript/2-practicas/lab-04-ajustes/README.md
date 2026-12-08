# Lab 04 — Ajustes que se guardan

⏱ Duración estimada: ~90 min

## Objetivo

Dar a `hello-vault` una pestaña de ajustes con un campo de texto, una lista desplegable y un interruptor, guardarlos en `data.json` y comprobar en disco qué se escribe, qué pasa si editas el archivo a mano y por qué los valores por defecto se mezclan en un objeto nuevo.

## Contexto

- `loadData`, `saveData`, `PluginSettingTab` y `Setting`: [teoría 05](../../1-teoria/05-ajustes-y-datos.md).
- `starter/` es el resultado del lab 03: `hello-vault` con sus tres comandos y el icono, activado en el vault de astronomía. Sin `node_modules` ni `main.js`.
- Trabajas sobre una **copia** llamada `trabajo/`, que git ignora. Los comandos del laboratorio se ejecutan desde la raíz del repositorio.

## Instrucciones

0. En la terminal de tu equipo, en la raíz del repositorio, entra al laboratorio:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   L=bootcamp/week-16-primer_plugin_typescript/2-practicas/lab-04-ajustes
   cp -a $L/starter $L/trabajo
   P=$L/trabajo/.obsidian/plugins/hello-vault
   H="node scripts/plugin-harness.cjs $P $L/trabajo"
   pnpm -C $P install --frozen-lockfile
   pnpm -C $P build
   ```
   La última línea es `$ tsc && node esbuild.config.mjs production`. En Obsidian: **Manage vaults…** → **Open folder as vault** → la carpeta `trabajo` de este lab, y confía en el autor si lo pregunta.

1. **La forma y los valores por defecto.** Crea `$P/src/settings.ts`:
   ```ts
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
     countAttachments: false,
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
               await this.plugin.saveSettings();
             }),
         );
     }
   }
   ```
   `import type HelloVault` trae solo el tipo de la clase del plugin: `main.ts` importará este archivo y este importa el tipo de aquel, sin crear un círculo en `main.js`.

2. **El plugin carga, guarda y registra la pestaña.** En `$P/src/main.ts`, debajo del primer import:
   ```ts
   import { DEFAULT_SETTINGS, HelloSettingTab, type HelloSettings } from "./settings";
   ```
   Dentro de la clase, antes de `onload()`:
   ```ts
   settings: HelloSettings = { ...DEFAULT_SETTINGS };
   ```
   En `onload()`, justo después del `console.log`:
   ```ts
   await this.loadSettings();
   ```
   Al final de `onload()`:
   ```ts
   this.addSettingTab(new HelloSettingTab(this.app, this));
   ```
   Dos métodos nuevos en la clase:
   ```ts
   async loadSettings(): Promise<void> {
     this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
   }

   async saveSettings(): Promise<void> {
     await this.saveData(this.settings);
   }
   ```
   Y en el comando **Insert current time**, usa el ajuste en vez del formato fijo: `moment().format(this.settings.timeFormat)`. Compila y míralo desde fuera:
   ```bash
   pnpm -C $P build
   $H info 2>/dev/null | jq -c '.settingTabs, .settings, .settingsData'
   ```
   Salida:
   ```text
   1
   [{"name":"Time format","controls":["text"]}]
   {"timeFormat":"HH:mm","countScope":"vault","countAttachments":false}
   ```
   Sin `data.json`, `loadData()` devolvió `null` y todo salió de `DEFAULT_SETTINGS`.

3. **Cambia el ajuste en Obsidian y búscalo en disco.** Desactiva y activa **Hello Vault**. **Settings** → en la columna izquierda, bajo **Community plugins**, **Hello Vault** → **Time format**: escribe `HH:mm:ss`. Comprueba:
   ```bash
   jq -c . $P/data.json
   ```
   Salida:
   ```text
   {"timeFormat":"HH:mm:ss","countScope":"vault","countAttachments":false}
   ```
   `saveData` guarda el objeto entero, no solo lo cambiado. Ejecuta **Hello Vault: Insert current time** en una nota: la hora lleva segundos.

4. **Una lista y un interruptor.** En `display()`, debajo del primer `Setting`:
   ```ts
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
   ```
   `value as HelloSettings["countScope"]` le dice a `tsc` que el texto de la lista es uno de los dos valores permitidos (la lista solo ofrece esos). Ahora haz que `countNotes()` use los dos ajustes:
   ```ts
   countNotes(): void {
     const { countScope, countAttachments } = this.settings;
     const files = countAttachments ? this.app.vault.getFiles() : this.app.vault.getMarkdownFiles();
     const counted = countScope === "domain" ? files.filter((f) => f.path.startsWith("domain/")) : files;
     new Notice(`${counted.length} ${countAttachments ? "files" : "notes"} in ${countScope === "domain" ? "domain/" : "this vault"}`);
   }
   ```
   Compila y prueba cada ajuste con el harness (`set` cambia un ajuste como si lo tocaras en la pestaña):
   ```bash
   pnpm -C $P build
   $H set 'Count scope' domain 2>/dev/null | jq -c '.saved'
   $H run count-notes --data '{"countScope":"domain"}' 2>/dev/null | jq -c '.notices'
   ```
   Salida:
   ```text
   [{"timeFormat":"HH:mm:ss","countScope":"domain","countAttachments":false}]
   ["8 notes in domain/"]
   ```
   El harness leyó tu `data.json` (con `HH:mm:ss`) y le aplicó el cambio. `--data` sustituye a `data.json` solo para esa ejecución.

5. **Pruébalo en Obsidian.** Recarga el plugin. En su pestaña, **Count scope** → **Only domain/** y activa **Count attachments**. Pulsa el icono **#** de la cinta: aviso **8 files in domain/**. Comprueba el disco:
   ```bash
   jq -c . $P/data.json
   ```
   Salida:
   ```text
   {"timeFormat":"HH:mm:ss","countScope":"domain","countAttachments":true}
   ```

6. **Edita data.json a mano.** Vuelve al vault entero desde el laboratorio:
   ```bash
   jq '.countScope = "vault"' $P/data.json > /tmp/data.json && mv /tmp/data.json $P/data.json
   ```
   (sin salida)

   Pulsa el icono **#**: sigue diciendo **domain/**. El plugin leyó `data.json` al cargar y no se entera de cambios posteriores. Desactiva y activa **Hello Vault** y pulsa otra vez: **13 files in this vault**: las 12 notas y la imagen de `attachments/`. Abre la pestaña de ajustes: **Count scope** muestra **Whole vault**.

7. **Un data.json incompleto.** Simula el de una versión antigua del plugin, que solo conocía `timeFormat`:
   ```bash
   $H info --data '{"timeFormat":"HH[h]mm"}' 2>/dev/null | jq -c '.settingsData'
   ```
   Salida:
   ```text
   {"timeFormat":"HH[h]mm","countScope":"vault","countAttachments":false}
   ```
   `Object.assign({}, DEFAULT_SETTINGS, datos)` rellenó lo que faltaba. Ahora con `null` (sin `data.json`):
   ```bash
   $H info --data 'null' 2>/dev/null | jq -c '.settingsData'
   ```
   Salida:
   ```text
   {"timeFormat":"HH:mm","countScope":"vault","countAttachments":false}
   ```

8. **Para qué sirve cada cosa.** Escribe en `$L/trabajo/inbox/Ajustes.md` (desde Obsidian) una frase por pregunta: ¿qué pasaría si `loadSettings` fuera `this.settings = await this.loadData()`, sin `DEFAULT_SETTINGS`, la primera vez que se activa el plugin? ¿Y con `Object.assign(DEFAULT_SETTINGS, await this.loadData())`, sin el `{}`? ¿Qué ajuste de tu vault real convertirías en un ajuste de plugin?

## Criterios de éxito

- [ ] `$H info` muestra una pestaña con **Time format**, **Count scope** y **Count attachments** (pasos 2 y 4).
- [ ] `data.json` tiene los tres ajustes tras cambiar uno en Obsidian (paso 3).
- [ ] El icono **#** respeta **Count scope** y **Count attachments** (paso 5).
- [ ] Un cambio a mano en `data.json` se nota solo tras recargar el plugin (paso 6).
- [ ] `settingsData` completa un `data.json` parcial y uno ausente (paso 7).
- [ ] `inbox/Ajustes.md` responde las tres preguntas (paso 8).

## Si algo falla

| Síntoma | Causa probable | Arreglo |
|---|---|---|
| No aparece **Hello Vault** en **Settings** | Falta `addSettingTab` o no recargaste el plugin | Paso 2, y desactiva y activa el plugin |
| `Property 'settings' does not exist on type 'HelloVault'` | Falta la propiedad en la clase | Paso 2: `settings: HelloSettings = { ...DEFAULT_SETTINGS };` |
| `jq: error: Could not open file …/data.json` | Aún no cambiaste ningún ajuste | `data.json` nace con el primer `saveData` (paso 3) |
| Cada vez que abres la pestaña, los ajustes salen repetidos | Falta `containerEl.empty()` | Primera línea de `display()` tras el `const` |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 03 — Comandos, avisos e iconos](../lab-03-comandos/README.md) | [Lab 05 — Depurar un plugin roto](../lab-05-depurar-un-plugin/README.md) → |

[↑ Semana 16](../../README.md)
