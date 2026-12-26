# Proyecto Semana 16 — Plugin vault-companion: comandos y ajustes

⏱ Duración estimada: 4 h

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Declara el uso de IA.** Tu entrega incluye un archivo `USO-IA.md`, también si no usaste IA. Sin él
> no se evalúa. Copia la [plantilla](../../../docs/plantillas/USO-IA.md) y lee la [política de uso de IA](../../../docs/uso-de-ia.md).
<!-- uso-ia:fin -->

## Objetivo

Que tu `knowledge-vault` tenga **su propio plugin**: `vault-companion`, escrito en TypeScript, compilado con versiones fijadas y guardado en el repositorio del vault. Esta semana trae tres comandos (capturar en `inbox/`, insertar la fecha, copiar la URI `obsidian://` de la nota) y una pestaña de ajustes que se guarda en `data.json`. Las semanas 17 a 19 le añaden una vista lateral, una extensión del editor, pruebas y una release.

## Contexto

- Partes del vault de la semana 15, **con su repositorio git**.
- El starter trae solo `.obsidian/plugins/vault-companion/`: la configuración de pnpm, TypeScript y esbuild con TODOs, `manifest.json` a medias y `src/main.ts` y `src/settings.ts` con un TODO por pieza. La lógica es la de los labs 03 y 04, con otros comandos.
- El código vive en la carpeta del plugin, dentro de `.obsidian/`, para que Obsidian no indexe `node_modules/` ([teoría 01](../1-teoria/01-que-es-un-plugin.md)).
- Las versiones son las de `docs/stack-versions.md`. No cambies ninguna.
- El autograding compila tu plugin en una copia limpia (`scripts/plugin.sh`) y lo ejecuta con `scripts/plugin-harness.cjs`: los comandos se llaman por su `id` y los ajustes por su nombre. Usa los de este README.

## Requisitos

| # | Requisito | Lo comprueba |
|---|---|---|
| 1 | El vault de la semana 15 está completo: 21 notas o más en `domain/` con `type`, `status` y `created`, sin enlaces rotos | autograding |
| 2 | `manifest.json` con id `vault-companion`, versión `x.y.z`, `minAppVersion` `1.15.0`, descripción y autor | autograding |
| 3 | `package.json` fija obsidian 1.14.4, typescript 5.9.3 y esbuild 0.28.1 sin `^`; el lockfile instala con `--frozen-lockfile` | autograding |
| 4 | `tsconfig.json` con `strict`; `pnpm build` sin errores; `main.js` no empaqueta `obsidian` | autograding |
| 5 | El plugin está activado en `community-plugins.json` | autograding |
| 6 | `new-inbox-note`, `insert-date` y `copy-obsidian-uri` hacen lo que piden los pasos | autograding |
| 7 | Pestaña con **Inbox folder**, **Date format** y **Open new note**; cada cambio guarda todos los ajustes; un `data.json` parcial se completa | autograding |
| 8 | Sin `node_modules` ni `main.js` en git; código, configuración y lockfile en git; árbol limpio y commits `tipo: texto` | autograding |
| 9 | Código legible y comandos que sirven a tu forma de trabajar | instructor |

## Paso a paso

### Paso 0 — Traer tu vault de la semana 15

En la raíz del repositorio, en la terminal de tu equipo:
```bash
cp -a bootcamp/week-15-uri_rest_api_y_fastapi/3-proyecto/starter/. bootcamp/week-16-primer_plugin_typescript/3-proyecto/starter/
```
(sin salida)

El `.` final copia también `.git/`, `.obsidian/` y `.gitignore`. Tu `.obsidian/` se **mezcla** con el del starter: la carpeta `.obsidian/plugins/vault-companion/` no existe en tu vault de la 15, así que nada se pisa. Todo lo siguiente ocurre **en el laboratorio**:
```bash
docker compose run --rm lab
```
Dentro del contenedor:
```bash
V=bootcamp/week-16-primer_plugin_typescript/3-proyecto/starter
P=$V/.obsidian/plugins/vault-companion
git -C $V status --short
vaultcheck notes $V --folder domain
./scripts/verificar-semana.sh 16 | tail -1
```
Algo como (el número de notas es el tuyo; si tu historial ya tiene 11 commits, pasa también ese check):
```text
?? .obsidian/plugins/vault-companion/
23
2/19 comprobaciones superadas.
```
Pasan las dos primeras: tu vault de la semana 15 está completo. Abre `bootcamp/week-16-primer_plugin_typescript/3-proyecto/starter` como vault en Obsidian (**Manage vaults…** → **Open folder as vault**).

### Paso 1 — La tarjeta de identidad

**TODOs de `manifest.json`.** Sustituye los cuatro `"TODO"`: `version` `"0.1.0"`, `minAppVersion` `"1.15.0"`, una `description` en inglés de una frase que diga qué hace (como en el directorio de plugins de Obsidian) y tu nombre en `author`. El `id` no se toca. Comprueba:
```bash
jq -c '{id, version, minAppVersion}' $P/manifest.json
```
Salida:
```text
{"id":"vault-companion","version":"0.1.0","minAppVersion":"1.15.0"}
```

### Paso 2 — Dependencias fijadas, tipos estrictos y empaquetado

1. **Dependencias.** Con versión exacta:
   ```bash
   pnpm -C $P add -D --save-exact obsidian@1.14.4 typescript@5.9.3 esbuild@0.28.1
   jq -c .devDependencies $P/package.json
   ```
   La última línea:
   ```text
   {"esbuild":"0.28.1","obsidian":"1.14.4","typescript":"5.9.3"}
   ```
   Se crean `pnpm-lock.yaml` y `node_modules/`.
2. **TODO de `tsconfig.json`.** En lugar del comentario, `"strict": true,`. Comprueba lo que verá `tsc`:
   ```bash
   pnpm -C $P exec tsc --showConfig | jq .compilerOptions.strict
   ```
   Salida:
   ```text
   true
   ```
3. **TODO de `esbuild.config.mjs`.** La lista de lo que pone Obsidian:
   ```js
   external: ["obsidian", "electron", "@codemirror/*", "@lezer/*"],
   ```
   Compila:
   ```bash
   pnpm -C $P build
   grep -o 'require("obsidian")' $P/main.js
   ```
   Salida:
   ```text
   $ tsc && node esbuild.config.mjs production
   require("obsidian")
   ```
   El starter compila aunque sus comandos aún no hagan nada: los TODO son comentarios.

### Paso 3 — Activar el plugin

En Obsidian: **Settings → Community plugins** → icono de recargar de **Installed plugins** → activa **Vault Companion**. Comprueba:
```bash
jq -c 'index("vault-companion") != null' $V/.obsidian/community-plugins.json
```
Salida:
```text
true
```
Desde aquí, cada vez que compiles: desactiva y activa **Vault Companion** (o **Reload app without saving**). Para comprobar sin Obsidian, guarda el atajo del harness:
```bash
H="node scripts/plugin-harness.cjs $P $V"
```

### Paso 4 — Tres comandos y un icono (`src/main.ts`)

1. **TODO de `new-inbox-note`.** En `onload()`:
   ```ts
   this.addCommand({
     id: "new-inbox-note",
     name: "Create inbox note",
     callback: () => this.createInboxNote(),
   });
   ```
2. **TODO de `createInboxNote()`.** Sustituye el `throw`:
   ```ts
   const folder = normalizePath(this.settings.inboxFolder);
   if (!this.app.vault.getAbstractFileByPath(folder)) {
     await this.app.vault.createFolder(folder);
   }
   const now = moment();
   const path = normalizePath(`${folder}/Captura ${now.format("YYYY-MM-DD HHmmss")}.md`);
   const file = await this.app.vault.create(path, `---\ntype: capture\ncreated: ${now.format("YYYY-MM-DD")}\n---\n`);
   if (this.settings.openNewNote) {
     await this.app.workspace.getLeaf(false).openFile(file);
   }
   new Notice(`Created ${path}`);
   return file;
   ```
   `type: capture` y `created` son las properties de tu plantilla `Inbox` de la semana 11. Pruébalo; los ajustes aún no se cargan de `data.json` (paso 5), así que usa los valores por defecto:
   ```bash
   pnpm -C $P build
   $H run new-inbox-note 2>/dev/null | jq -c '{created: [.created[].path], opened, notices}'
   ```
   Algo como (fecha y hora del laboratorio, en UTC):
   ```text
   {"created":["inbox/Captura 2026-12-08 210919.md"],"opened":["inbox/Captura 2026-12-08 210919.md"],"notices":["Created inbox/Captura 2026-12-08 210919.md"]}
   ```
   El harness no escribe en disco. En Obsidian, recarga el plugin y ejecuta **Vault Companion: Create inbox note**: se abre la captura nueva en `inbox/`.
3. **TODO de `insert-date`.** Un comando de editor:
   ```ts
   this.addCommand({
     id: "insert-date",
     name: "Insert today's date",
     editorCallback: (editor: Editor) => {
       editor.replaceSelection(moment().format(this.settings.dateFormat));
     },
   });
   ```
4. **TODOs de `copy-obsidian-uri` y `copyUri()`.** El comando, disponible solo con nota activa:
   ```ts
   this.addCommand({
     id: "copy-obsidian-uri",
     name: "Copy Obsidian URI of this note",
     checkCallback: (checking: boolean) => {
       const file = this.app.workspace.getActiveFile();
       if (!file) return false;
       if (!checking) void this.copyUri(file);
       return true;
     },
   });
   ```
   Y el cuerpo de `copyUri`, con la codificación de la semana 15:
   ```ts
   const vault = encodeURIComponent(this.app.vault.getName());
   const target = encodeURIComponent(file.path.replace(/\.md$/, ""));
   await navigator.clipboard.writeText(`obsidian://open?vault=${vault}&file=${target}`);
   new Notice("Obsidian URI copied");
   ```
5. **TODO del icono.**
   ```ts
   this.addRibbonIcon("inbox", "Create inbox note", () => this.createInboxNote());
   ```
   Compila y comprueba los tres comandos:
   ```bash
   pnpm -C $P build
   $H info 2>/dev/null | jq -c '[.commands[] | {id, kind}], .ribbon'
   $H run copy-obsidian-uri 2>/dev/null | jq -c .available
   $H run copy-obsidian-uri --file 'domain/Júpiter.md' 2>/dev/null | jq -r .clipboard
   $H run insert-date --file 'domain/Júpiter.md' 2>/dev/null | jq -c .inserted
   ```
   Algo como (la fecha es la de hoy):
   ```text
   [{"id":"new-inbox-note","kind":["callback"]},{"id":"insert-date","kind":["editorCallback"]},{"id":"copy-obsidian-uri","kind":["checkCallback"]}]
   [{"icon":"inbox","title":"Create inbox note"}]
   false
   obsidian://open?vault=starter&file=domain%2FJ%C3%BApiter
   ["2026-12-08"]
   ```
   `starter` es el nombre de la carpeta del vault. En Obsidian, abre una nota, ejecuta **Vault Companion: Copy Obsidian URI of this note** y pega la URI en la barra de direcciones del navegador: Obsidian abre esa nota.

### Paso 5 — Ajustes que se guardan

1. **TODOs de `loadSettings()` y `saveSettings()`** en `src/main.ts`:
   ```ts
   async loadSettings(): Promise<void> {
     this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
   }

   async saveSettings(): Promise<void> {
     await this.saveData(this.settings);
   }
   ```
2. **TODO de la pestaña** en `onload()`:
   ```ts
   this.addSettingTab(new CompanionSettingTab(this.app, this));
   ```
3. **TODOs de `src/settings.ts`.** **Inbox folder** ya está hecho: es tu modelo. Debajo, **Date format** (un `addText` igual que el de arriba, con `dateFormat`) y **Open new note**:
   ```ts
   new Setting(containerEl)
     .setName("Open new note")
     .setDesc("Open the capture right after creating it.")
     .addToggle((toggle) =>
       toggle.setValue(this.plugin.settings.openNewNote).onChange(async (value) => {
         this.plugin.settings.openNewNote = value;
         await this.plugin.saveSettings();
       }),
     );
   ```
   Compila y comprueba:
   ```bash
   pnpm -C $P build
   $H info 2>/dev/null | jq -c '.settings'
   $H set 'Inbox folder' captura 2>/dev/null | jq -c '.saved'
   $H run new-inbox-note --data '{"inboxFolder":"captura","openNewNote":false}' 2>/dev/null | jq -c '{folders, opened}'
   ```
   Salida (la segunda línea parte de tu `data.json`, si ya existe):
   ```text
   [{"name":"Inbox folder","controls":["text"]},{"name":"Date format","controls":["text"]},{"name":"Open new note","controls":["toggle"]}]
   [{"inboxFolder":"captura","dateFormat":"YYYY-MM-DD","openNewNote":true}]
   {"folders":["captura"],"opened":[]}
   ```
4. **En Obsidian.** Recarga el plugin, **Settings → Vault Companion** → **Date format**: `DD/MM/YYYY`. Comprueba:
   ```bash
   jq -c . $P/data.json
   ```
   Salida:
   ```text
   {"inboxFolder":"inbox","dateFormat":"DD/MM/YYYY","openNewNote":true}
   ```
   Ejecuta **Insert today's date** en una nota: la fecha sale en ese formato. Deja el formato que prefieras y borra las capturas de prueba que creaste en `inbox/` (el inbox se vacía cada semana).

### Paso 6 — Lo que va a git

1. **`node_modules` fuera.** Añade a `.gitignore` del vault:
   ```text
   # Dependencias del plugin vault-companion: pnpm install --frozen-lockfile las vuelve a crear.
   node_modules/
   ```
   `main.js` ya está ignorado desde la semana 09 (`.obsidian/plugins/*/main.js`). Comprueba (con `-C`, las rutas son relativas al vault):
   ```bash
   git -C $V check-ignore .obsidian/plugins/vault-companion/node_modules/x .obsidian/plugins/vault-companion/main.js
   ```
   Salida:
   ```text
   .obsidian/plugins/vault-companion/node_modules/x
   .obsidian/plugins/vault-companion/main.js
   ```
2. **Tres commits**, uno por pieza:
   ```bash
   git -C $V add .gitignore .obsidian/plugins/vault-companion/package.json .obsidian/plugins/vault-companion/pnpm-lock.yaml .obsidian/plugins/vault-companion/pnpm-workspace.yaml .obsidian/plugins/vault-companion/tsconfig.json .obsidian/plugins/vault-companion/esbuild.config.mjs .obsidian/plugins/vault-companion/manifest.json
   git -C $V commit -m "chore(plugin): esqueleto de vault-companion con pnpm, TypeScript y esbuild"
   git -C $V add .obsidian/plugins/vault-companion/src/main.ts
   git -C $V commit -m "feat(plugin): comandos de captura, fecha y URI"
   git -C $V add .obsidian/plugins/vault-companion/src/settings.ts .obsidian/plugins/vault-companion/data.json .obsidian/community-plugins.json
   git -C $V commit -m "feat(plugin): pestaña de ajustes y plugin activado en el vault"
   git -C $V status --short
   ```
   La última orden no imprime nada: árbol limpio. Si `git status` muestra otros cambios (`.obsidian/workspace.json` no, está ignorado; `app.json` o una nota sí), haz un commit `chore:` o `docs:` con ellos.
3. **Verifica la semana:**
   ```bash
   ./scripts/verificar-semana.sh 16
   ```
   Salida (resumen):
   ```text
   19/19 comprobaciones superadas.
   ```

## Entrega

El vault de `3-proyecto/starter/` con su repositorio git y `./scripts/verificar-semana.sh 16` en 19/19. El instructor revisa además la calidad (rúbrica, 40 puntos).

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 05 — Depurar un plugin roto](../2-practicas/lab-05-depurar-un-plugin/README.md) | [Rúbrica de evaluación](../rubrica-evaluacion.md) → |

[↑ Semana 16](../README.md)
