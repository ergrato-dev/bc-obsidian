# Lab 04 — Una vista lateral

⏱ Duración estimada: ~90 min

## Objetivo

Dar a `hello-vault` su primera vista: **Note stats**, un panel en la barra derecha con las palabras, los enlaces y los encabezados de la nota activa, que se abre con un comando sin duplicarse y se actualiza solo al cambiar de nota.

## Contexto

- `ItemView`, `registerView`, `setViewState` y `revealLeaf`: [teoría 04](../../1-teoria/04-vistas.md). `file-open`: [teoría 03](../../1-teoria/03-eventos.md).
- `starter/` es el resultado del lab 03.
- El harness tiene una acción para vistas: `view TIPO` abre la vista en una hoja de la barra derecha y devuelve su texto en orden, como `lines`: `[{"tag": "h4", "text": "Luna"}, ...]`. Con `--switch NOTA` simula que abres otra nota y devuelve también `afterSwitch`.

## Instrucciones

0. Dentro del laboratorio (`docker compose run --rm lab`):
   ```bash
   L=bootcamp/week-17-vault_api_metadatacache_y_vistas/2-practicas/lab-04-una-vista-lateral
   cp -a $L/starter $L/trabajo
   P=$L/trabajo/.obsidian/plugins/hello-vault
   H="node scripts/plugin-harness.cjs $P $L/trabajo"
   pnpm -C $P install --frozen-lockfile
   pnpm -C $P build
   ```
   En Obsidian: **Open folder as vault** → la carpeta `trabajo` de este lab.

1. **La clase de la vista.** Crea `$P/src/stats-view.ts`:
   ```ts
   import { ItemView } from "obsidian";

   export const VIEW_TYPE_STATS = "hello-vault-stats";

   export class StatsView extends ItemView {
     getViewType(): string {
       return VIEW_TYPE_STATS;
     }

     getDisplayText(): string {
       return "Note stats";
     }

     getIcon(): string {
       return "list";
     }

     async onOpen(): Promise<void> {
       await this.render();
     }

     async onClose(): Promise<void> {
       this.contentEl.empty();
     }

     async render(): Promise<void> {
       const el = this.contentEl;
       const file = this.app.workspace.getActiveFile();
       if (!file || file.extension !== "md") {
         el.empty();
         el.createEl("p", { text: "Open a note to see its stats." });
         return;
       }
       const text = await this.app.vault.cachedRead(file);
       const cache = this.app.metadataCache.getFileCache(file);
       // Se vacía después del await: así no queda un instante en blanco mientras se lee la nota.
       el.empty();
       el.createEl("h4", { text: file.basename });
       const facts = el.createEl("ul");
       facts.createEl("li", { text: `Words: ${text.split(/\s+/).filter((w) => w.length > 0).length}` });
       facts.createEl("li", { text: `Links: ${cache?.links?.length ?? 0}` });
       el.createEl("h5", { text: "Headings" });
       const headings = cache?.headings ?? [];
       if (headings.length === 0) {
         el.createEl("p", { text: "No headings" });
         return;
       }
       const list = el.createEl("ul");
       for (const h of headings) {
         list.createEl("li", { text: `H${h.level} ${h.heading}` });
       }
     }
   }
   ```
   `export` hace que `main.ts` pueda importar la clase y la constante. `ItemView` pide tres métodos (`getViewType`, `getDisplayText` y, opcional, `getIcon`); `onOpen` dibuja la primera vez.

2. **Registrarla.** En `$P/src/main.ts`, debajo de los imports de `obsidian`:
   ```ts
   import { StatsView, VIEW_TYPE_STATS } from "./stats-view";
   ```
   En `onload()`:
   ```ts
   this.registerView(VIEW_TYPE_STATS, (leaf) => new StatsView(leaf));
   ```
   Compila y pide al harness que la abra, sin nota y con **Luna**:
   ```bash
   pnpm -C $P build
   $H info 2>/dev/null | jq -c .views
   $H view hello-vault-stats 2>/dev/null | jq -c '{display, icon, lines}'
   $H view hello-vault-stats --file domain/Luna.md 2>/dev/null | jq -c .lines
   ```
   Salida:
   ```text
   ["hello-vault-stats"]
   {"display":"Note stats","icon":"list","lines":[{"tag":"p","text":"Open a note to see its stats."}]}
   [{"tag":"h4","text":"Luna"},{"tag":"li","text":"Words: 63"},{"tag":"li","text":"Links: 0"},{"tag":"h5","text":"Headings"},{"tag":"li","text":"H1 Luna"},{"tag":"li","text":"H2 Qué buscar"}]
   ```
   **Links: 0** en Luna no es un error: su único enlace es `![[luna-llena.png]]`, un embebido, y el cache lo guarda en `embeds`, no en `links`.

3. **Un comando que la abre una sola vez.** Un método en la clase del plugin:
   ```ts
   async activateStats(): Promise<void> {
     const { workspace } = this.app;
     let leaf = workspace.getLeavesOfType(VIEW_TYPE_STATS)[0];
     if (!leaf) {
       const right = workspace.getRightLeaf(false);
       if (!right) return;
       await right.setViewState({ type: VIEW_TYPE_STATS, active: true });
       leaf = right;
     }
     await workspace.revealLeaf(leaf);
   }
   ```
   Y el comando:
   ```ts
   this.addCommand({
     id: "open-stats",
     name: "Open note stats",
     callback: () => this.activateStats(),
   });
   ```
   Compila y ejecútalo tres veces seguidas:
   ```bash
   pnpm -C $P build
   $H run open-stats --repeat 3 2>/dev/null | jq -c .leaves
   ```
   Salida:
   ```text
   [{"type":"hello-vault-stats","side":"right","revealed":true}]
   ```
   Una sola hoja: la segunda y la tercera vez, `getLeavesOfType` la encuentra. En Obsidian, recarga **Hello Vault**, abre **Luna** y ejecuta **Open note stats**: aparece el panel **Note stats** en la barra derecha, con el icono de lista. Ejecútalo otra vez: no se abre otro.

4. **Que siga a la nota activa.** Otro método:
   ```ts
   refreshStats(): void {
     for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE_STATS)) {
       if (leaf.view instanceof StatsView) void leaf.view.render();
     }
   }
   ```
   Y en `onload()`:
   ```ts
   this.registerEvent(this.app.workspace.on("file-open", () => this.refreshStats()));
   ```
   Compila y simula que pasas de **Luna** a **Saturno**:
   ```bash
   pnpm -C $P build
   $H view hello-vault-stats --file domain/Luna.md --switch domain/Saturno.md 2>/dev/null | jq -c .afterSwitch
   ```
   Salida:
   ```text
   [{"tag":"h4","text":"Saturno"},{"tag":"li","text":"Words: 45"},{"tag":"li","text":"Links: 2"},{"tag":"h5","text":"Headings"},{"tag":"li","text":"H1 Saturno"}]
   ```
   En Obsidian, recarga el plugin y abre notas distintas: el panel cambia con cada una. Abre la plantilla **Object** (`templates/`): **No headings**.

5. **La vista vive en workspace.json.** En Obsidian, arrastra la pestaña **Note stats** a la barra izquierda. Después, en el laboratorio:
   ```bash
   jq '[.. | objects | select(.type? == "hello-vault-stats")] | length' $L/trabajo/.obsidian/workspace.json
   ```
   Salida:
   ```text
   1
   ```
   Obsidian guarda el tipo de vista de cada hoja (lo escribe unos segundos después de cada cambio de distribución). Cierra y reabre el vault: el panel vuelve a la barra izquierda. Ahora desactiva **Hello Vault**: la hoja se queda, con un aviso de que su plugin ya no está activo (algo así). Actívalo: vuelve **Note stats**. Por eso no se cierran las hojas en `onunload`.

## Criterios de éxito

- [ ] La vista muestra **Open a note to see its stats.** sin nota y los datos de **Luna** con ella (paso 2)
- [ ] Sabes por qué Luna tiene **Links: 0** (paso 2)
- [ ] **Open note stats** abre una sola hoja aunque lo ejecutes tres veces (paso 3)
- [ ] El panel cambia al abrir otra nota (paso 4)
- [ ] `workspace.json` guarda la hoja de **Note stats** y la recupera al reabrir el vault (paso 5)

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 03 — Cambiar notas con seguridad y escuchar eventos](../lab-03-cambiar-y-escuchar/README.md) | [Lab 05 — Depurar una vista rota](../lab-05-depurar-una-vista/README.md) → |

[↑ Semana 17](../../README.md)
