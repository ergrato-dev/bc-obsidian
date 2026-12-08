# Lab 01 — Recorrer y escribir el vault

⏱ Duración estimada: ~90 min

## Objetivo

Dar a `hello-vault` cuatro comandos que usan la Vault API: contar notas por carpeta, encontrar la nota más larga, escribir un informe del vault en una nota y añadir una tarea a la nota activa sin pisar lo que haya escrito.

## Contexto

- `TFile`, `TFolder`, `cachedRead`, `create` y `process`: [teoría 01](../../1-teoria/01-la-vault-api.md).
- `starter/` es el vault de astronomía con el `hello-vault` de la semana 16 (lab 03): comandos `count-notes`, `insert-time` y `copy-note-link`, dependencias y lockfile fijados y el plugin activado.
- Trabajas sobre una **copia** llamada `trabajo/`, que git ignora. Los comandos del laboratorio se ejecutan desde la raíz del repositorio.

## Instrucciones

0. En la terminal de tu equipo, en la raíz del repositorio, entra al laboratorio:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   L=bootcamp/week-17-vault_api_metadatacache_y_vistas/2-practicas/lab-01-recorrer-el-vault
   cp -a $L/starter $L/trabajo
   P=$L/trabajo/.obsidian/plugins/hello-vault
   H="node scripts/plugin-harness.cjs $P $L/trabajo"
   pnpm -C $P install --frozen-lockfile
   pnpm -C $P build
   ```
   La última línea es `$ tsc && node esbuild.config.mjs production`.

   En Obsidian: **Manage vaults…** → **Open folder as vault** → la carpeta `trabajo` de este lab → **Trust author and enable plugins** (algo así).

1. **Contar por carpeta.** En `$P/src/main.ts`, sustituye el cuerpo de `countNotes()`:
   ```ts
   countNotes(): void {
     const files = this.app.vault.getMarkdownFiles();
     const byFolder: Record<string, number> = {};
     for (const file of files) {
       const folder = file.parent?.path ?? "/";
       byFolder[folder] = (byFolder[folder] ?? 0) + 1;
     }
     const parts = Object.keys(byFolder)
       .sort()
       .map((folder) => `${folder}: ${byFolder[folder]}`);
     new Notice(`${files.length} notes · ${parts.join(" · ")}`);
   }
   ```
   `Record<string, number>` es el tipo de un objeto con claves de texto y valores numéricos: un contador por carpeta. `file.parent` es la carpeta (`TFolder`) de la nota; la raíz del vault se llama `/`. Compila y pruébalo:
   ```bash
   pnpm -C $P build
   $H run count-notes 2>/dev/null | jq -c .notices
   ```
   Salida:
   ```text
   ["12 notes · /: 1 · domain: 8 · journal: 1 · maps: 1 · templates: 1"]
   ```
   En Obsidian, desactiva y activa **Hello Vault** (**Settings → Community plugins**) y ejecuta **Hello Vault: Count notes** (`Ctrl+P`, `Cmd+P` en macOS): el mismo aviso.

2. **Leer cada nota.** Añade `TFile` al import de la primera línea:
   ```ts
   import { Editor, Notice, Plugin, TFile, moment } from "obsidian";
   ```
   Dos métodos nuevos en la clase, debajo de `countNotes()`:
   ```ts
   async countWords(file: TFile): Promise<number> {
     const text = await this.app.vault.cachedRead(file);
     return text.split(/\s+/).filter((w) => w.length > 0).length;
   }

   async longestNote(): Promise<void> {
     let best: TFile | null = null;
     let bestWords = 0;
     for (const file of this.app.vault.getMarkdownFiles()) {
       const words = await this.countWords(file);
       if (words > bestWords) {
         best = file;
         bestWords = words;
       }
     }
     new Notice(best ? `Longest: ${best.basename} (${bestWords} words)` : "No notes");
   }
   ```
   `split(/\s+/)` corta el texto por espacios y saltos de línea; `filter` quita los trozos vacíos. Cuenta también el frontmatter: para esta práctica basta. Registra el comando en `onload()`, debajo de los otros:
   ```ts
   this.addCommand({
     id: "longest-note",
     name: "Show longest note",
     callback: () => this.longestNote(),
   });
   ```
   Compila y pruébalo:
   ```bash
   pnpm -C $P build
   $H run longest-note 2>/dev/null | jq -c .notices
   ```
   Salida:
   ```text
   ["Longest: Mapa del cielo (91 words)"]
   ```
   Compruébalo desde la terminal: `wc -w "$L/trabajo/maps/Mapa del cielo.md"` empieza por `91`.

3. **Escribir una nota: crear o reemplazar.** Debajo de los imports, una constante:
   ```ts
   const REPORT_PATH = "Vault report.md";
   ```
   Y dos métodos más:
   ```ts
   async writeReport(): Promise<void> {
     const rows: string[] = [];
     for (const file of this.app.vault.getMarkdownFiles()) {
       if (file.path === REPORT_PATH) continue;
       rows.push(`| [[${file.basename}]] | ${file.parent?.path ?? "/"} | ${await this.countWords(file)} |`);
     }
     rows.sort();
     const text = ["# Vault report", "", "| Note | Folder | Words |", "|---|---|---|", ...rows, ""].join("\n");
     await this.writeNote(REPORT_PATH, text);
     new Notice(`${REPORT_PATH}: ${rows.length} notes`);
   }

   // Crea la nota o, si ya existe, reemplaza su contenido.
   async writeNote(path: string, text: string): Promise<TFile> {
     const existing = this.app.vault.getFileByPath(path);
     if (existing) {
       await this.app.vault.process(existing, () => text);
       return existing;
     }
     return this.app.vault.create(path, text);
   }
   ```
   `vault.create` falla si la nota ya existe: por eso `writeNote` pregunta antes con `getFileByPath`. El informe se salta a sí mismo para no contarse. Registra el comando `write-report` (`name: "Write vault report"`, `callback: () => this.writeReport()`) igual que el anterior. Compila y ejecútalo una vez y dos veces seguidas:
   ```bash
   pnpm -C $P build
   $H run write-report 2>/dev/null | jq -r '.created[0].content' | head -6
   $H run write-report --repeat 2 2>/dev/null | jq -c '{created: [.created[].path], modified: [.modified[].path]}'
   ```
   Salida:
   ```text
   # Vault report

   | Note | Folder | Words |
   |---|---|---|
   | [[2026-12-08]] | journal | 24 |
   | [[Binoculares 10x50]] | domain | 38 |
   {"created":["Vault report.md"],"modified":["Vault report.md"]}
   ```
   La primera vez la crea; la segunda la encuentra y la reemplaza. En Obsidian, recarga el plugin y ejecuta **Write vault report**: aparece `Vault report.md` en la raíz. En disco:
   ```bash
   grep -c '^| \[\[' "$L/trabajo/Vault report.md"
   ```
   Salida:
   ```text
   12
   ```

4. **Cambiar una nota sin pisarla.** Un comando que añade una tarea al final de la nota activa:
   ```ts
   this.addCommand({
     id: "add-review-task",
     name: "Add review task",
     checkCallback: (checking: boolean) => {
       const file = this.app.workspace.getActiveFile();
       if (!file || file.extension !== "md") return false;
       if (!checking) void this.addReviewTask(file);
       return true;
     },
   });
   ```
   ```ts
   async addReviewTask(file: TFile): Promise<void> {
     await this.app.vault.process(file, (text) => text.replace(/\n*$/, "\n\n- [ ] Revisar esta nota\n"));
     new Notice(`Task added to ${file.basename}`);
   }
   ```
   `process` recibe el texto **actual** y escribe lo que devuelve la función, en un solo paso. `replace(/\n*$/, ...)` cambia los saltos de línea del final por exactamente uno en blanco y la tarea. `file.extension !== "md"` deja fuera un PNG o un canvas abiertos. Compila y pruébalo sin nota y con **Luna**:
   ```bash
   pnpm -C $P build
   $H run add-review-task 2>/dev/null | jq -c .available
   $H run add-review-task --file domain/Luna.md 2>/dev/null | jq -r '.modified[0].content' | tail -3
   ```
   Salida:
   ```text
   false
   ![[luna-llena.png]]

   - [ ] Revisar esta nota
   ```
   En Obsidian, abre **Luna** y ejecuta **Add review task**. En disco: `tail -1 $L/trabajo/domain/Luna.md` da `- [ ] Revisar esta nota`.

5. **Lo que ve el resto del vault.** El informe trae un enlace por nota: abre `Vault report.md` en Obsidian y comprueba en el panel **Backlinks** de **Luna** que el informe aparece como enlace entrante. Lo que escribe tu plugin es Markdown normal: Obsidian lo trata igual que lo que escribes a mano.

## Criterios de éxito

- [ ] `count-notes` da `12 notes · /: 1 · domain: 8 · journal: 1 · maps: 1 · templates: 1` (paso 1)
- [ ] `longest-note` encuentra **Mapa del cielo** con 91 palabras, igual que `wc -w` (paso 2)
- [ ] `write-report` crea `Vault report.md` la primera vez y la reemplaza la segunda, con una fila por nota (paso 3)
- [ ] `add-review-task` no está disponible sin nota y añade la tarea al final de **Luna** conservando el texto (paso 4)
- [ ] El informe aparece como backlink en Obsidian (paso 5)

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Índice de labs](../README.md) | [Lab 02 — Leer el MetadataCache](../lab-02-metadatacache/README.md) → |

[↑ Semana 17](../../README.md)
