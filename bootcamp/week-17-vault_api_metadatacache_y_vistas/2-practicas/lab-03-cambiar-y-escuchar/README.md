# Lab 03 — Cambiar notas con seguridad y escuchar eventos

⏱ Duración estimada: ~90 min

## Objetivo

Cambiar el frontmatter y la ubicación de una nota con el `FileManager`, sin romper YAML ni enlaces, y reaccionar a lo que pasa en el vault con eventos que se sueltan solos al desactivar el plugin.

## Contexto

- `processFrontMatter` y `renameFile`: [teoría 01](../../1-teoria/01-la-vault-api.md). Eventos, `registerEvent` y `onLayoutReady`: [teoría 03](../../1-teoria/03-eventos.md).
- `starter/` es el resultado del lab 02. Su `.obsidian/app.json` trae `"alwaysUpdateLinks": true` (**Settings → Files and links → Automatically update internal links** activado): sin él, Obsidian pregunta antes de actualizar enlaces.

## Instrucciones

0. Dentro del laboratorio (`docker compose run --rm lab`):
   ```bash
   L=bootcamp/week-17-vault_api_metadatacache_y_vistas/2-practicas/lab-03-cambiar-y-escuchar
   cp -a $L/starter $L/trabajo
   P=$L/trabajo/.obsidian/plugins/hello-vault
   H="node scripts/plugin-harness.cjs $P $L/trabajo"
   pnpm -C $P install --frozen-lockfile
   pnpm -C $P build
   jq .alwaysUpdateLinks $L/trabajo/.obsidian/app.json
   ```
   La última línea imprime `true`. En Obsidian: **Open folder as vault** → la carpeta `trabajo` de este lab.

1. **Una property sin tocar el YAML a mano.** En `$P/src/main.ts`, un método:
   ```ts
   async markReviewed(file: TFile): Promise<void> {
     await this.app.fileManager.processFrontMatter(file, (fm) => {
       fm.reviewed = moment().format("YYYY-MM-DD");
     });
     new Notice(`${file.basename}: reviewed`);
   }
   ```
   Y el comando `mark-reviewed` (`name: "Mark note as reviewed"`) con el `checkCallback` de `add-review-task`, llamando a `void this.markReviewed(file)`. Compila y pruébalo:
   ```bash
   pnpm -C $P build
   $H run mark-reviewed --file domain/Júpiter.md 2>/dev/null | jq -c '{frontmatter, modified}'
   ```
   Algo como (la fecha es la de hoy):
   ```text
   {"frontmatter":[{"path":"domain/Júpiter.md","frontmatter":{"type":"object","status":"draft","created":"2026-11-02","tags":["topic/solar-system"],"reviewed":"2026-12-08"}}],"modified":[]}
   ```
   `modified` está vacío: el plugin no reescribió el texto, solo pidió cambiar el frontmatter. En Obsidian, recarga **Hello Vault**, abre **Júpiter** y ejecuta **Mark note as reviewed**. En disco:
   ```bash
   head -9 $L/trabajo/domain/Júpiter.md
   ```
   Algo como:
   ```text
   ---
   type: object
   status: draft
   created: 2026-11-02
   tags:
     - topic/solar-system
   reviewed: 2026-12-08
   ---
   # Júpiter
   ```
   La property nueva va al final del frontmatter y el cuerpo sigue igual. Si lo hubieras hecho con `vault.process` y una expresión regular, tendrías que resolver tú las comillas, las listas y el caso de una nota sin frontmatter.

2. **Mover una nota sin romper enlaces.** Debajo de `TAG_REPORT_PATH`:
   ```ts
   const ARCHIVE_FOLDER = "archive";
   ```
   Añade `normalizePath` al import de `obsidian`, y el método:
   ```ts
   async archiveNote(file: TFile): Promise<void> {
     if (!this.app.vault.getAbstractFileByPath(ARCHIVE_FOLDER)) {
       await this.app.vault.createFolder(ARCHIVE_FOLDER);
     }
     const to = normalizePath(`${ARCHIVE_FOLDER}/${file.basename} ${moment().format("YYYY-MM-DD")}.md`);
     await this.app.fileManager.renameFile(file, to);
     new Notice(`Archived as ${to}`);
   }
   ```
   El comando no tiene sentido sobre una nota ya archivada:
   ```ts
   this.addCommand({
     id: "archive-note",
     name: "Archive note",
     checkCallback: (checking: boolean) => {
       const file = this.app.workspace.getActiveFile();
       if (!file || file.extension !== "md" || file.path.startsWith(`${ARCHIVE_FOLDER}/`)) return false;
       if (!checking) void this.archiveNote(file);
       return true;
     },
   });
   ```
   Compila y pruébalo:
   ```bash
   pnpm -C $P build
   $H run archive-note --file "domain/Escala de Bortle.md" 2>/dev/null | jq -c '{folders, renamed}'
   $H run archive-note --file archive/Algo.md 2>/dev/null | jq -c .available
   ```
   Algo como (con la fecha de hoy):
   ```text
   {"folders":["archive"],"renamed":[{"from":"domain/Escala de Bortle.md","to":"archive/Escala de Bortle 2026-12-08.md","api":"fileManager.renameFile"}]}
   false
   ```
   Antes de probarlo en Obsidian, mira quién enlaza a la nota:
   ```bash
   grep -rln 'Escala de Bortle' $L/trabajo --include=*.md
   ```
   Salida (el orden puede variar):
   ```text
   bootcamp/week-17-vault_api_metadatacache_y_vistas/2-practicas/lab-03-cambiar-y-escuchar/trabajo/maps/Mapa del cielo.md
   bootcamp/week-17-vault_api_metadatacache_y_vistas/2-practicas/lab-03-cambiar-y-escuchar/trabajo/domain/Escala de Bortle.md
   bootcamp/week-17-vault_api_metadatacache_y_vistas/2-practicas/lab-03-cambiar-y-escuchar/trabajo/domain/Contaminación lumínica.md
   ```
   En Obsidian, abre **Escala de Bortle** y ejecuta **Archive note**. Repite el `grep` cambiando `-rln` por `-rn`: **Mapa del cielo** y **Contaminación lumínica** enlazan ahora a `[[Escala de Bortle 2026-12-08]]` (con tu fecha), y `vaultcheck broken-links $L/trabajo` dice `sin enlaces rotos`. Eso lo hizo `renameFile`; `vault.rename` habría movido el archivo y dejado dos enlaces rotos.

3. **Escuchar el vault.** Al final de `onload()`:
   ```ts
   // Al abrir el vault, Obsidian emite create por cada archivo: se escucha cuando ya cargó.
   this.app.workspace.onLayoutReady(() => {
     this.registerEvent(this.app.vault.on("create", (file) => new Notice(`New: ${file.path}`)));
   });
   this.registerEvent(
     this.app.vault.on("rename", (file, oldPath) => console.log(`hello-vault: ${oldPath} → ${file.path}`)),
   );
   ```
   Compila y mira qué eventos registró el plugin:
   ```bash
   pnpm -C $P build
   $H info 2>/dev/null | jq -c .events
   ```
   Salida:
   ```text
   [{"source":"vault","name":"create","registered":true},{"source":"vault","name":"rename","registered":true}]
   ```
   En Obsidian, recarga el plugin con la consola abierta (`Ctrl+Shift+I`, `Cmd+Option+I` en macOS). Crea una nota (`Ctrl+N`): aviso **New: inbox/Untitled.md** (algo como; la carpeta sale de **Default location for new notes**). Renómbrala a `Prueba`: la consola muestra `hello-vault: inbox/Untitled.md → inbox/Prueba.md`.

4. **Provoca una fuga y mírala.** Quita el `registerEvent` del evento `create` (deja solo `this.app.vault.on("create", ...)`, con su `;`). Compila:
   ```bash
   pnpm -C $P build
   $H info 2>/dev/null | jq -c .events
   ```
   Salida:
   ```text
   [{"source":"vault","name":"create","registered":false},{"source":"vault","name":"rename","registered":true}]
   ```
   En Obsidian, desactiva y activa **Hello Vault** tres veces y crea otra nota: aparecen **tres** avisos **New:** iguales, uno por cada vez que se cargó el código nuevo. Desactívalo: crear una nota **sigue** mostrando avisos de un plugin apagado. Vuelve a poner `registerEvent`, compila y haz **Reload app without saving** (`Ctrl+P`): solo así desaparecen las suscripciones huérfanas. Crea una nota: un solo aviso. Borra en Obsidian las notas de prueba.

## Criterios de éxito

- [ ] `mark-reviewed` añade `reviewed` con la fecha de hoy sin cambiar el cuerpo de la nota (paso 1)
- [ ] `archive-note` mueve la nota a `archive/` con fecha y los enlaces que apuntaban a ella siguen funcionando (paso 2)
- [ ] El plugin avisa al crear una nota y anota en la consola cada renombrado (paso 3)
- [ ] Sabes explicar, con los tres avisos repetidos, qué pasa sin `registerEvent` (paso 4)

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 02 — Leer el MetadataCache](../lab-02-metadatacache/README.md) | [Lab 04 — Una vista lateral](../lab-04-una-vista-lateral/README.md) → |

[↑ Semana 17](../../README.md)
