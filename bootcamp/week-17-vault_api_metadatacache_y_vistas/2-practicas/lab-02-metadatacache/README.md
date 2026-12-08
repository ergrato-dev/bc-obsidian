# Lab 02 — Leer el MetadataCache

⏱ Duración estimada: ~90 min

## Objetivo

Sacar del MetadataCache lo que Obsidian ya sabe de cada nota (properties, tags, encabezados, enlaces) y del mapa de enlaces del vault (backlinks y enlaces sin resolver), sin leer ni analizar el texto tú.

## Contexto

- `getFileCache`, `getAllTags`, `resolvedLinks` y `unresolvedLinks`: [teoría 02](../../1-teoria/02-el-metadatacache.md).
- `starter/` es el resultado del lab 01: `hello-vault` con `count-notes`, `longest-note`, `write-report` y `add-review-task`, y su método `writeNote()`, que reutilizas aquí.
- El harness da al plugin un `app.metadataCache` con los datos de `vaultcheck cache`: lo que Obsidian calcula del vault, sin las posiciones. Por eso funciona solo en el laboratorio.

## Instrucciones

0. Dentro del laboratorio (`docker compose run --rm lab`):
   ```bash
   L=bootcamp/week-17-vault_api_metadatacache_y_vistas/2-practicas/lab-02-metadatacache
   cp -a $L/starter $L/trabajo
   P=$L/trabajo/.obsidian/plugins/hello-vault
   H="node scripts/plugin-harness.cjs $P $L/trabajo"
   pnpm -C $P install --frozen-lockfile
   pnpm -C $P build
   ```
   En Obsidian: **Open folder as vault** → la carpeta `trabajo` de este lab.

1. **Mira el cache antes de programar.** Lo que tendrá tu plugin para **Pléyades**:
   ```bash
   vaultcheck cache $L/trabajo | jq -c '.files["domain/Pléyades.md"] | {frontmatter, links: [.links[].link], headings}'
   vaultcheck cache $L/trabajo | jq -c '.resolvedLinks["domain/Pléyades.md"]'
   ```
   Salida:
   ```text
   {"frontmatter":{"type":"object","status":"review","created":"2026-11-09","tags":["topic/deep-sky"],"aliases":["M45","Siete Hermanas"]},"links":["Binoculares 10x50","Contaminación lumínica","Luna#Qué buscar"],"headings":[{"heading":"Pléyades","level":1}]}
   {"domain/Binoculares 10x50.md":1,"domain/Contaminación lumínica.md":1,"domain/Luna.md":1}
   ```
   Fíjate en tres cosas: `links` guarda el texto del enlace (`Luna#Qué buscar`, sin el alias `|binoculares`); `resolvedLinks` guarda la **ruta** del archivo ya resuelto (`domain/Luna.md`); y no hay clave `tags`, porque Pléyades no tiene tags en el texto, solo en la property.

2. **Información de la nota activa.** En `$P/src/main.ts`, añade `getAllTags` al import:
   ```ts
   import { Editor, Notice, Plugin, TFile, getAllTags, moment } from "obsidian";
   ```
   Un método nuevo:
   ```ts
   noteInfo(file: TFile): void {
     const cache = this.app.metadataCache.getFileCache(file);
     const type = cache?.frontmatter?.type ?? "no type";
     const status = cache?.frontmatter?.status ?? "no status";
     const tags = cache ? (getAllTags(cache) ?? []) : [];
     const headings = cache?.headings?.length ?? 0;
     const links = cache?.links?.length ?? 0;
     new Notice(`${file.basename}: ${type}, ${status} · ${tags.length} tags · ${headings} headings · ${links} links`);
   }
   ```
   Y su comando en `onload()`, con el mismo `checkCallback` que `add-review-task`:
   ```ts
   this.addCommand({
     id: "note-info",
     name: "Show note info",
     checkCallback: (checking: boolean) => {
       const file = this.app.workspace.getActiveFile();
       if (!file || file.extension !== "md") return false;
       if (!checking) this.noteInfo(file);
       return true;
     },
   });
   ```
   Compila y pruébalo con una nota del dominio y con **Home**, que no tiene frontmatter:
   ```bash
   pnpm -C $P build
   $H run note-info --file domain/Pléyades.md 2>/dev/null | jq -c .notices
   $H run note-info --file Home.md 2>/dev/null | jq -c .notices
   ```
   Salida:
   ```text
   ["Pléyades: object, review · 1 tags · 1 headings · 3 links"]
   ["Home: no type, no status · 0 tags · 3 headings · 1 links"]
   ```
   Quita un momento el `?` de `cache?.frontmatter?.type` (deja `cache?.frontmatter.type`): `pnpm -C $P build` falla con `error TS18048: 'cache.frontmatter' is possibly 'undefined'.` (algo como; la columna varía). `tsc` estricto te obliga a pensar en la nota sin frontmatter. Vuelve a ponerlo.

3. **Backlinks desde el mapa de enlaces.**
   ```ts
   backlinksOf(file: TFile): string[] {
     return Object.entries(this.app.metadataCache.resolvedLinks)
       .filter(([source, targets]) => source !== file.path && targets[file.path])
       .map(([source]) => source)
       .sort();
   }
   ```
   El comando:
   ```ts
   this.addCommand({
     id: "show-backlinks",
     name: "Show backlinks",
     checkCallback: (checking: boolean) => {
       const file = this.app.workspace.getActiveFile();
       if (!file) return false;
       if (!checking) {
         const names = this.backlinksOf(file).map((p) => p.split("/").pop()?.replace(/\.md$/, ""));
         new Notice(`${names.length} backlinks: ${names.join(", ")}`);
       }
       return true;
     },
   });
   ```
   Compila y compara con `vaultcheck`:
   ```bash
   pnpm -C $P build
   $H run show-backlinks --file domain/Pléyades.md 2>/dev/null | jq -c .notices
   vaultcheck backlinks $L/trabajo Pléyades
   ```
   Salida:
   ```text
   ["4 backlinks: Binoculares 10x50, Escala de Bortle, 2026-12-08, Mapa del cielo"]
   domain/Binoculares 10x50.md
   domain/Escala de Bortle.md
   journal/2026-12-08.md
   maps/Mapa del cielo.md
   ```
   En Obsidian, abre **Pléyades**, ejecuta **Show backlinks** y compara con el panel **Backlinks** (barra derecha, sección **Linked mentions**): las mismas cuatro notas.

4. **Un informe de tags de todo el vault.** Debajo de `REPORT_PATH`:
   ```ts
   const TAG_REPORT_PATH = "Tag report.md";
   ```
   ```ts
   async writeTagReport(): Promise<void> {
     const counts: Record<string, number> = {};
     for (const file of this.app.vault.getMarkdownFiles()) {
       const cache = this.app.metadataCache.getFileCache(file);
       // Set: un tag que está en el frontmatter y en el texto cuenta una vez por nota.
       for (const tag of new Set(cache ? (getAllTags(cache) ?? []) : [])) {
         counts[tag] = (counts[tag] ?? 0) + 1;
       }
     }
     const rows = Object.entries(counts)
       .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
       .map(([tag, n]) => `| ${tag} | ${n} |`);
     await this.writeNote(TAG_REPORT_PATH, ["# Tag report", "", "| Tag | Notes |", "|---|---|", ...rows, ""].join("\n"));
     new Notice(`${TAG_REPORT_PATH}: ${rows.length} tags`);
   }
   ```
   El `sort` ordena por número de notas, de más a menos (`b[1] - a[1]`), y a igualdad, alfabéticamente. Registra el comando `tag-report` (`name: "Write tag report"`, `callback: () => this.writeTagReport()`). Compila y pruébalo:
   ```bash
   pnpm -C $P build
   $H run tag-report 2>/dev/null | jq -r '.created[0].content'
   ```
   Salida:
   ```text
   # Tag report

   | Tag | Notes |
   |---|---|
   | #topic/solar-system | 4 |
   | #topic/equipment | 2 |
   | #topic/sky-conditions | 2 |
   | #topic/deep-sky | 1 |
   ```
   En Obsidian, ejecuta **Write tag report** y compara con el panel **Tags** (si no está en la barra derecha: `Ctrl+P`, escribe `tags` y elige el comando que lo muestra): los mismos números.

5. **Enlaces sin resolver.**
   ```ts
   showUnresolved(): void {
     const found: string[] = [];
     for (const [source, targets] of Object.entries(this.app.metadataCache.unresolvedLinks)) {
       for (const target of Object.keys(targets)) found.push(`${source} → ${target}`);
     }
     new Notice(found.length ? found.join("\n") : "No unresolved links");
   }
   ```
   Registra `unresolved-links` (`name: "Show unresolved links"`). Compila, pruébalo, añade un enlace a una nota que no existe y vuelve a probar:
   ```bash
   pnpm -C $P build
   $H run unresolved-links 2>/dev/null | jq -c .notices
   printf '\nPróxima visita: [[Cometa Halley]].\n' >> "$L/trabajo/domain/Saturno.md"
   $H run unresolved-links 2>/dev/null | jq -c .notices
   vaultcheck broken-links $L/trabajo
   ```
   Salida:
   ```text
   ["No unresolved links"]
   ["domain/Saturno.md → Cometa Halley"]
   domain/Saturno.md -> Cometa Halley
   ```
   En Obsidian, ejecuta **Show unresolved links**: el aviso nombra el enlace que acabas de añadir desde la terminal. Obsidian vio el cambio en disco y actualizó el cache sin que hicieras nada.

## Criterios de éxito

- [ ] Sabes leer en `vaultcheck cache` qué claves tiene una nota y por qué falta `tags` en Pléyades (paso 1)
- [ ] `note-info` funciona con **Pléyades** y con **Home**, que no tiene frontmatter, sin errores (paso 2)
- [ ] `show-backlinks` da las mismas cuatro notas que `vaultcheck backlinks` y que el panel **Backlinks** (paso 3)
- [ ] `Tag report.md` cuenta cada tag una vez por nota, ordenado de más a menos (paso 4)
- [ ] `unresolved-links` detecta el enlace a **Cometa Halley** (paso 5)

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 01 — Recorrer y escribir el vault](../lab-01-recorrer-el-vault/README.md) | [Lab 03 — Cambiar notas con seguridad y escuchar eventos](../lab-03-cambiar-y-escuchar/README.md) → |

[↑ Semana 17](../../README.md)
