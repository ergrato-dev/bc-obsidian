# Proyecto Semana 17 — vault-companion: un panel con datos del MetadataCache

⏱ Duración estimada: 4 h

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Declara el uso de IA.** Tu entrega incluye un archivo `USO-IA.md`, también si no usaste IA. Sin él
> no se evalúa. Copia la [plantilla](../../../docs/plantillas/USO-IA.md) y lee la [política de uso de IA](../../../docs/uso-de-ia.md).
<!-- uso-ia:fin -->

## Objetivo

Que `vault-companion` tenga su primera vista: **Note panel**, en la barra derecha, con las properties, los tags, los enlaces, los backlinks y los enlaces sin resolver de la nota que estás leyendo, siempre al día. Y un comando que hace avanzar el `status` de una nota (`draft` → `review` → `done`) sin tocar el YAML a mano.

## Contexto

- Partes del vault de la semana 16, **con su repositorio git** y el plugin `vault-companion` funcionando.
- El starter trae un solo archivo nuevo: `.obsidian/plugins/vault-companion/src/panel.ts`, la vista con un TODO por pieza y el método `section()` ya hecho (es tu modelo para construir el DOM). Lo demás lo añades a tu `src/main.ts`.
- La lógica es la de los labs 02 a 04, con otra vista.
- El autograding ejecuta tu plugin con `scripts/plugin-harness.cjs`: la vista por su tipo (`vault-companion-panel`), los comandos por su `id` y las secciones por su título exacto (`Properties`, `Tags`, `Links`, `Backlinks`, `Unresolved links`). Usa los de este README.

## Requisitos

| # | Requisito | Lo comprueba |
|---|---|---|
| 1 | El vault de la semana 16 está completo: 21 notas o más en `domain/`, sin enlaces rotos, y el plugin sigue activado con sus tres comandos | autograding |
| 2 | El plugin compila en una copia limpia con `strict` | autograding |
| 3 | La vista `vault-companion-panel` se registra con título e icono, y sin nota muestra **No note open.** | autograding |
| 4 | Con una nota: su nombre y las secciones **Properties**, **Tags**, **Links**, **Backlinks** y **Unresolved links**, con **None** si están vacías; sin `innerHTML` | autograding |
| 5 | `open-panel` abre el panel en la barra derecha sin duplicarlo | autograding |
| 6 | El panel se redibuja al abrir otra nota y al cambiar sus metadatos, con eventos registrados | autograding |
| 7 | `advance-status` pasa `draft` a `review` y `review` a `done` con `processFrontMatter` | autograding |
| 8 | `panel.ts` y `main.ts` en git, árbol limpio, 13 commits o más con formato `tipo: texto` | autograding |
| 9 | Código legible y un panel que te sirve al leer tus notas | instructor |

## Paso a paso

### Paso 0 — Traer tu vault de la semana 16

En la raíz del repositorio, en la terminal de tu equipo:
```bash
cp -a bootcamp/week-16-primer_plugin_typescript/3-proyecto/starter/. bootcamp/week-17-vault_api_metadatacache_y_vistas/3-proyecto/starter/
```
(sin salida)

El `.` final copia también `.git/` y `.obsidian/`. Tu vault de la 16 no tiene `src/panel.ts`, así que nada se pisa. Todo lo siguiente ocurre **en el laboratorio**:
```bash
docker compose run --rm lab
```
Dentro del contenedor:
```bash
V=bootcamp/week-17-vault_api_metadatacache_y_vistas/3-proyecto/starter
P=$V/.obsidian/plugins/vault-companion
H="node scripts/plugin-harness.cjs $P $V"
git -C $V status --short
./scripts/verificar-semana.sh 17 | tail -1
```
Algo como (si tu historial ya tiene 13 commits, pasa también ese check y son 6):
```text
?? .obsidian/plugins/vault-companion/src/panel.ts
5/20 comprobaciones superadas.
```
Abre `bootcamp/week-17-vault_api_metadatacache_y_vistas/3-proyecto/starter` como vault en Obsidian (**Manage vaults…** → **Open folder as vault**).

### Paso 1 — Compilar con el archivo nuevo

```bash
pnpm -C $P install --frozen-lockfile
pnpm -C $P build
```
La última línea es `$ tsc && node esbuild.config.mjs production`. `tsc` revisa también `panel.ts` aunque `main.ts` aún no lo use: un error en él se ve desde ya.

### Paso 2 — Registrar la vista

1. **TODOs de identidad en `src/panel.ts`.** `getDisplayText()` devuelve `"Note panel"`, y debajo:
   ```ts
   getIcon(): string {
     return "info";
   }
   ```
2. **TODO del estado vacío**, en `render()`:
   ```ts
   const file = this.app.workspace.getActiveFile();
   if (!file || file.extension !== "md") {
     el.createEl("p", { text: "No note open." });
     return;
   }
   ```
3. **En `src/main.ts`**, debajo del import de `obsidian`:
   ```ts
   import { NotePanelView, VIEW_TYPE_PANEL } from "./panel";
   ```
   Y al final de `onload()`:
   ```ts
   this.registerView(VIEW_TYPE_PANEL, (leaf) => new NotePanelView(leaf));
   ```
   Compila y comprueba:
   ```bash
   pnpm -C $P build
   $H info 2>/dev/null | jq -c .views
   $H view vault-companion-panel 2>/dev/null | jq -c '{display, icon, lines}'
   ```
   Salida:
   ```text
   ["vault-companion-panel"]
   {"display":"Note panel","icon":"info","lines":[{"tag":"p","text":"No note open."}]}
   ```

### Paso 3 — El contenido del panel

**TODO del paso 3**, en `render()`, debajo del `if` del paso 2:
```ts
// null si Obsidian aún no ha leído la nota (recién creada, vault abriéndose).
const cache = this.app.metadataCache.getFileCache(file);
const { resolvedLinks, unresolvedLinks } = this.app.metadataCache;
el.createEl("h4", { text: file.basename });

const props = Object.entries(cache?.frontmatter ?? {}).map(([key, value]) => ({
  text: `${key}: ${Array.isArray(value) ? value.join(", ") : String(value)}`,
}));
this.section("Properties", props);

const tags = new Set(cache ? (getAllTags(cache) ?? []) : []);
this.section("Tags", [...tags].map((t) => ({ text: t })));

const outgoing = Object.keys(resolvedLinks[file.path] ?? {});
this.section("Links", outgoing.map((p) => ({ text: linkName(p), path: p })));

// Obsidian no guarda los backlinks: se buscan las notas cuyo mapa de enlaces incluye esta.
const backlinks = Object.entries(resolvedLinks)
  .filter(([source, targets]) => source !== file.path && targets[file.path])
  .map(([source]) => source)
  .sort();
this.section("Backlinks", backlinks.map((p) => ({ text: linkName(p), path: p })));

const unresolved = Object.keys(unresolvedLinks[file.path] ?? {});
this.section("Unresolved links", unresolved.map((t) => ({ text: t })));
```
- **Properties**: una línea `clave: valor` por property; una lista se une con comas.
- **Tags**: `getAllTags` junta los del frontmatter y los del texto; el `Set` quita repetidos.
- **Links** y **Backlinks** salen de `resolvedLinks` y llevan `path`: `section()` los convierte en enlaces que abren la nota.
- **Unresolved links**: el texto del enlace roto, sin `path`: no hay nota que abrir.

Compila y mira el panel con una nota tuya que tenga enlaces y backlinks (en el ejemplo, **Júpiter**):
```bash
pnpm -C $P build
$H view vault-companion-panel --file domain/Júpiter.md 2>/dev/null | jq -r '.lines[] | "\(.tag)\t\(.text)"'
```
Algo como (tus properties, tags y enlaces):
```text
h4	Júpiter
h5	Properties
li	publish: true
li	type: object
li	status: draft
li	created: 2026-11-02
li	cssclasses: ficha
li	tags: topic/solar-system
h5	Tags
li	#topic/solar-system
h5	Links
a	Binoculares 10x50
a	Telescopio refractor
h5	Backlinks
a	Dibujo astronómico
a	Marte
a	Montura altazimutal
a	Telescopio refractor
a	2026-12-04
a	Mapa del cielo
h5	Unresolved links
p	None
```
Compara **Backlinks** con `vaultcheck backlinks $V Júpiter` (cambia el nombre por el de tu nota): las mismas notas. Y comprueba que no usas HTML como texto:
```bash
grep -rnE 'innerHTML|outerHTML|insertAdjacentHTML' $P/src
```
(sin salida)

### Paso 4 — Abrir el panel con un comando

En `src/main.ts`, un método en la clase:
```ts
async activatePanel(): Promise<void> {
  const { workspace } = this.app;
  // Si ya hay un panel abierto se reutiliza: cada ejecución abriría uno más.
  let leaf = workspace.getLeavesOfType(VIEW_TYPE_PANEL)[0];
  if (!leaf) {
    const right = workspace.getRightLeaf(false);
    if (!right) return;
    await right.setViewState({ type: VIEW_TYPE_PANEL, active: true });
    leaf = right;
  }
  await workspace.revealLeaf(leaf);
}
```
Y en `onload()`:
```ts
this.addCommand({
  id: "open-panel",
  name: "Open note panel",
  callback: () => this.activatePanel(),
});
```
Compila y ejecútalo dos veces:
```bash
pnpm -C $P build
$H run open-panel --repeat 2 2>/dev/null | jq -c '{kind, leaves}'
```
Salida:
```text
{"kind":["callback"],"leaves":[{"type":"vault-companion-panel","side":"right","revealed":true}]}
```
En Obsidian, recarga **Vault Companion** (**Settings → Community plugins**), abre una nota y ejecuta **Vault Companion: Open note panel**: el panel aparece en la barra derecha con el icono de información. Pulsa un backlink: se abre esa nota. El panel **no** cambia todavía: eso es el paso 5.

### Paso 5 — Que el panel siga a la nota y a sus metadatos

1. **Un método que redibuja todos los paneles abiertos:**
   ```ts
   refreshPanels(): void {
     for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE_PANEL)) {
       // Una vista diferida (pestaña aún no mostrada) no es un NotePanelView: se salta.
       if (leaf.view instanceof NotePanelView) leaf.view.render();
     }
   }
   ```
2. **Los eventos**, al final de `onload()`. Añade `debounce` al import de `obsidian`:
   ```ts
   // Al guardar se dispara changed varias veces seguidas: se redibuja una sola vez.
   const refresh = debounce(() => this.refreshPanels(), 300, true);
   // registerEvent suelta cada evento al desactivar el plugin; sin él, el callback sigue vivo.
   this.registerEvent(this.app.workspace.on("file-open", () => this.refreshPanels()));
   this.registerEvent(this.app.metadataCache.on("changed", () => refresh()));
   ```
   `changed` de **cualquier** nota redibuja: si otra nota añade un enlace a la tuya, sus backlinks cambian.

   Compila y comprueba: los eventos, el cambio de nota y el cambio de metadatos (el harness mezcla el JSON de `--frontmatter` en la nota activa y lanza `changed`):
   ```bash
   pnpm -C $P build
   $H info 2>/dev/null | jq -c .events
   $H view vault-companion-panel --file domain/Júpiter.md --switch domain/Saturno.md 2>/dev/null | jq -c '.afterSwitch[0]'
   $H view vault-companion-panel --file domain/Júpiter.md --frontmatter '{"status":"review"}' 2>/dev/null | jq -c '[.lines, .afterChange] | map(.[] | select(.text | startswith("status")))'
   ```
   Algo como (con tus notas):
   ```text
   [{"source":"workspace","name":"file-open","registered":true},{"source":"metadataCache","name":"changed","registered":true}]
   {"tag":"h4","text":"Saturno"}
   [{"tag":"li","text":"status: draft"},{"tag":"li","text":"status: review"}]
   ```
   En Obsidian, recarga el plugin, abre el panel y cambia de nota: el panel la sigue. Cambia una property en **Properties** de la nota: el panel lo muestra en menos de un segundo.

### Paso 6 — Hacer avanzar el status

1. **El siguiente estado**, debajo de los imports de `src/main.ts`:
   ```ts
   // Siguiente estado de una nota; done no tiene siguiente.
   const NEXT_STATUS: Record<string, string> = { draft: "review", review: "done" };
   ```
2. **El método:**
   ```ts
   async advanceStatus(file: TFile, next: string): Promise<void> {
     // processFrontMatter reescribe solo el YAML y conserva el resto de la nota.
     await this.app.fileManager.processFrontMatter(file, (fm: Record<string, unknown>) => {
       fm.status = next;
     });
     new Notice(`${file.basename}: status ${next}`);
   }
   ```
3. **El comando**, disponible solo si la nota activa tiene un `status` con siguiente:
   ```ts
   this.addCommand({
     id: "advance-status",
     name: "Advance note status",
     checkCallback: (checking: boolean) => {
       const file = this.app.workspace.getActiveFile();
       const status: unknown = file ? this.app.metadataCache.getFileCache(file)?.frontmatter?.status : undefined;
       const next = typeof status === "string" ? NEXT_STATUS[status] : undefined;
       if (!file || !next) return false;
       if (!checking) void this.advanceStatus(file, next);
       return true;
     },
   });
   ```
   `status` es `unknown` porque el frontmatter puede traer cualquier cosa (un número, una lista); `typeof status === "string"` lo comprueba antes de usarlo como clave. Compila y pruébalo con una nota en `draft`, otra en `done` y sin nota:
   ```bash
   pnpm -C $P build
   grep -l '^status: draft' $V/domain/*.md | head -1
   $H run advance-status --file domain/Júpiter.md 2>/dev/null | jq -c '{available, frontmatter: [.frontmatter[] | {path, status: .frontmatter.status}], notices}'
   $H run advance-status --file 'domain/Binoculares 10x50.md' 2>/dev/null | jq -c .available
   $H run advance-status 2>/dev/null | jq -c .available
   ```
   Algo como (usa las notas que te dé el `grep` y una tuya en `done`):
   ```text
   bootcamp/week-17-vault_api_metadatacache_y_vistas/3-proyecto/starter/domain/Júpiter.md
   {"available":true,"frontmatter":[{"path":"domain/Júpiter.md","status":"review"}],"notices":["Júpiter: status review"]}
   false
   false
   ```
   En Obsidian, recarga el plugin, abre una nota en `draft` que ya esté lista para revisión y ejecuta **Advance note status**: el panel muestra `status: review` y en disco:
   ```bash
   vaultcheck prop $V domain/Júpiter.md status
   ```
   Salida (con tu nota):
   ```text
   "review"
   ```
   Es un cambio real de tu vault: úsalo solo en notas que de verdad pasan de estado.

### Paso 7 — Lo que va a git

1. **Dos commits**, uno por pieza:
   ```bash
   git -C $V add .obsidian/plugins/vault-companion/src/panel.ts
   git -C $V commit -m "feat(plugin): vista lateral con datos del MetadataCache"
   git -C $V add .obsidian/plugins/vault-companion/src/main.ts
   git -C $V commit -m "feat(plugin): comandos open-panel y advance-status, eventos registrados"
   git -C $V status --short
   ```
   Si `git status` muestra notas cambiadas por **Advance note status** o `.obsidian/app.json`, haz un commit `docs:` o `chore:` con ellas hasta que no imprima nada.
2. **Verifica la semana:**
   ```bash
   ./scripts/verificar-semana.sh 17
   ```
   Salida (resumen):
   ```text
   20/20 comprobaciones superadas.
   ```

## Entrega

El vault de `3-proyecto/starter/` con su repositorio git y `./scripts/verificar-semana.sh 17` en 20/20. El instructor revisa además la calidad (rúbrica, 40 puntos).

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 05 — Depurar una vista rota](../2-practicas/lab-05-depurar-una-vista/README.md) | [Rúbrica de evaluación](../rubrica-evaluacion.md) → |

[↑ Semana 17](../README.md)
