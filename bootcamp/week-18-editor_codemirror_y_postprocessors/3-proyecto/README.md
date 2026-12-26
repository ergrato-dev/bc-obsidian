# Proyecto Semana 18 — vault-companion: el editor y un bloque de código propio

⏱ Duración estimada: 4 h

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Declara el uso de IA.** Tu entrega incluye un archivo `USO-IA.md`, también si no usaste IA. Sin él
> no se evalúa. Copia la [plantilla](../../../docs/plantillas/USO-IA.md) y lee la [política de uso de IA](../../../docs/uso-de-ia.md).
<!-- uso-ia:fin -->

## Objetivo

Que `vault-companion` llegue a donde escribes. Un comando que convierte la selección en un enlace, una extensión de CodeMirror que subraya mientras escribes los enlaces que no llevan a ninguna nota, y un bloque de código, ````companion-list`, que convierte unas líneas `clave: valor` en una lista de notas que se mantiene sola.

## Contexto

- Partes del vault de la semana 17, **con su repositorio git** y el plugin `vault-companion` con su panel.
- El starter trae dos archivos nuevos en `.obsidian/plugins/vault-companion/src/`: `editor.ts` (TODOs 1 a 4) y `codeblock.ts` (TODOs 5 a 8). Lo demás lo añades a tu `src/main.ts`.
- La lógica es la de los labs 01, 03 y 04, con otras piezas.
- El autograding ejecuta tu plugin con `scripts/plugin-harness.cjs` en copias temporales del vault con notas de prueba: el comando por su `id` (`link-selection`), la clase de las marcas (`vc-unresolved`), el lenguaje del bloque (`companion-list`) y sus textos exactos (`No notes.`, `Invalid line: …`). Usa los de este README.

## Requisitos

| # | Requisito | Lo comprueba |
|---|---|---|
| 1 | El vault de la semana 17 está completo: 21 notas o más en `domain/`, sin enlaces rotos, y el plugin conserva sus comandos y su panel | autograding |
| 2 | `@codemirror/state` 6.7.6 y `@codemirror/view` 6.43.13 en `devDependencies`, y el plugin compila en una copia limpia con `strict` | autograding |
| 3 | `link-selection` (**Link selected text**) convierte la selección en `[[enlace]]` y no está disponible sin selección ni con varias líneas | autograding |
| 4 | Un `StateField` registrado marca con `vc-unresolved` los enlaces sin destino, y solo esos, también después de escribir | autograding |
| 5 | `companion-list` lista las notas que cumplen todos los filtros, con enlaces internos; `No notes.` y `Invalid line: …` cuando toca; sin `innerHTML` | autograding |
| 6 | Una nota de tu vault usa `companion-list` y un snippet activado da estilo a `.vc-unresolved` | autograding |
| 7 | `editor.ts`, `codeblock.ts`, `package.json` y el lockfile en git, árbol limpio, 17 commits o más con formato `tipo: texto` | autograding |
| 8 | Código legible, y un bloque `companion-list` que de verdad te sirve en tu vault | instructor |

## Paso a paso

### Paso 0 — Traer tu vault de la semana 17

En la raíz del repositorio, en la terminal de tu equipo:
```bash
cp -a bootcamp/week-17-vault_api_metadatacache_y_vistas/3-proyecto/starter/. bootcamp/week-18-editor_codemirror_y_postprocessors/3-proyecto/starter/
```
(sin salida)

Tu vault de la 17 no tiene `editor.ts` ni `codeblock.ts`, así que nada se pisa. Todo lo siguiente ocurre **en el laboratorio**:
```bash
docker compose run --rm lab
```
Dentro del contenedor:
```bash
V=bootcamp/week-18-editor_codemirror_y_postprocessors/3-proyecto/starter
P=$V/.obsidian/plugins/vault-companion
H="node scripts/plugin-harness.cjs $P $V"
git -C $V status --short
./scripts/verificar-semana.sh 18 | grep superadas
```
Salida:
```text
?? .obsidian/plugins/vault-companion/src/codeblock.ts
?? .obsidian/plugins/vault-companion/src/editor.ts
2/20 comprobaciones superadas.
```
Solo pasan las notas y los enlaces: los archivos nuevos importan `@codemirror/*`, que aún no está instalado, y el plugin no compila. Abre `bootcamp/week-18-editor_codemirror_y_postprocessors/3-proyecto/starter` como vault en Obsidian (**Manage vaults…** → **Open folder as vault**).

### Paso 1 — Las dependencias de CodeMirror

```bash
pnpm -C $P install --frozen-lockfile
pnpm -C $P add -D -E @codemirror/state@6.7.6 @codemirror/view@6.43.13
pnpm -C $P build
./scripts/verificar-semana.sh 18 | grep superadas
```
Algo como (las líneas de progreso de pnpm varían):
```text
devDependencies:
+ @codemirror/state 6.7.6
+ @codemirror/view 6.43.13 (6.44.2 is available)

Done in 895ms using pnpm v11.28.12
$ tsc && node esbuild.config.mjs production
5/20 comprobaciones superadas.
```
Compila aunque los TODOs devuelvan valores vacíos: el starter está escrito para eso. Las versiones son las que declara el paquete `obsidian` 1.14.4 (lab 02, paso 1); no aceptes la 6.44 que sugiere pnpm.

### Paso 2 — Link selected text

1. **TODO 2 en `src/editor.ts`.** `linkableSelection` devuelve `true` si el texto no queda vacío al quitarle los espacios y no tiene saltos de línea ni corchetes:
   ```ts
   return text.trim() !== "" && !/[\n[\]]/.test(text);
   ```
   Los corchetes rompen el enlace (`[[a]b]]`) y un salto de línea no cabe en un nombre de nota.
2. **El comando en `src/main.ts`.** Importa `import { linkableSelection } from "./editor";` y añade, después de `advance-status`:
   ```ts
       this.addCommand({
         id: "link-selection",
         name: "Link selected text",
         editorCheckCallback: (checking: boolean, editor: Editor) => {
           const text = editor.getSelection();
           // Sin selección (o con varias líneas) no hay enlace que crear: el comando no aparece.
           if (!linkableSelection(text)) return false;
           if (!checking) editor.replaceSelection(`[[${text.trim()}]]`);
           return true;
         },
       });

   ```
   Es el patrón de **Uppercase selection** (lab 01, paso 2).
3. **Comprobación.** Con una nota de prueba en una copia temporal del vault, para no tocar el tuyo:
   ```bash
   pnpm -C $P build
   T=$(mktemp -d) && tar -C $V --exclude=./.git --exclude=./.obsidian -cf - . | tar -C $T -xf -
   printf 'Telescopio grande\nSegunda línea\n' > "$T/Prueba.md"
   node scripts/plugin-harness.cjs $P $T run link-selection --file Prueba.md --select 0:0-0:10 2>/dev/null | jq -c '{kind, available, line: .editor.lines[0]}'
   node scripts/plugin-harness.cjs $P $T run link-selection --file Prueba.md --cursor 0:3 2>/dev/null | jq -c '{available}'
   node scripts/plugin-harness.cjs $P $T run link-selection --file Prueba.md --select 0:0-1:7 2>/dev/null | jq -c '{available}'
   ```
   Salida:
   ```text
   {"kind":["editorCheckCallback"],"available":true,"line":"[[Telescopio]] grande"}
   {"available":false}
   {"available":false}
   ```
   En Obsidian, recarga el plugin, selecciona una palabra de una nota y ejecuta **Vault Companion: Link selected text**. Si la palabra es el nombre de una nota, ya tienes el enlace; si no, lo marcará el paso 3.

### Paso 3 — Marcar los enlaces sin resolver

1. **TODO 1.** Debajo de `WIKILINK`, la decoración, una sola vez para todos los enlaces:
   ```ts
   // Una sola decoración para todos los enlaces: Decoration.mark solo describe, no guarda posiciones.
   const unresolvedMark = Decoration.mark({ class: "vc-unresolved" });
   ```
2. **TODO 3.** Dentro del `for` de `build`:
   ```ts
       const target = m[1].trim();
       // [[#Encabezado]] apunta a la propia nota: nunca está roto.
       if (!target || app.metadataCache.getFirstLinkpathDest(target, "")) continue;
       builder.add(m.index, m.index + m[0].length, unresolvedMark);
   ```
   `getFirstLinkpathDest` resuelve un enlace igual que Obsidian (por nombre o por ruta, sin `.md`); `null` es que no hay nota. `WIKILINK` deja en `m[1]` solo el destino: `[[Saturno|el planeta]]` y `[[Saturno#Anillos]]` dan `Saturno`.
3. **TODO 4.** `unresolvedLinks` devuelve el campo:
   ```ts
     return StateField.define<DecorationSet>({
       create: (state) => build(app, state),
       // Solo se recalcula si cambió el texto: mover el cursor no cuesta nada.
       update: (decorations, tr) => (tr.docChanged ? build(app, tr.state) : decorations),
       // Sin provide, el campo existe pero el editor no pinta nada.
       provide: (field) => EditorView.decorations.from(field),
     });
   ```
   `app` llega como argumento porque un `StateField` no conoce tu plugin: la función lo captura y `build` lo usa.
4. **Registrarlo en `main.ts`.** Añade `unresolvedLinks` al `import` de `./editor` y, debajo del comando:
   ```ts
       this.registerEditorExtension(unresolvedLinks(this.app));
   ```
5. **Comprobación.**
   ```bash
   pnpm -C $P build
   T=$(mktemp -d) && tar -C $V --exclude=./.git --exclude=./.obsidian -cf - . | tar -C $T -xf -
   printf 'Ver [[Saturno]], [[Saturno|el planeta]], [[#Arriba]] y [[Cometa Halley]].\n' > "$T/Prueba.md"
   $H info 2>/dev/null | jq -c .editorExtensions
   node scripts/plugin-harness.cjs $P $T editor --file Prueba.md 2>/dev/null | jq -c '.decorations[] | {from, to, text, class}'
   node scripts/plugin-harness.cjs $P $T editor --file Prueba.md --insert '[[Cometa Encke]] ' --at 0 2>/dev/null | jq -c '[.afterInsert[].text]'
   ```
   Algo como (si tu dominio no tiene una nota **Saturno**, cambia el nombre por una que sí exista):
   ```text
   ["StateField"]
   {"from":55,"to":72,"text":"[[Cometa Halley]]","class":"vc-unresolved"}
   ["[[Cometa Encke]]","[[Cometa Halley]]"]
   ```
   Los dos enlaces a una nota que existe y el enlace a un encabezado propio no se marcan. Tras escribir delante, el enlace nuevo se marca y el viejo sigue sobre su texto (lab 03, paso 2).

### Paso 4 — El bloque companion-list

Un bloque así:
````markdown
```companion-list
folder: domain
status: draft
```
````
lista, ordenadas por nombre, las notas de `domain/` con `status: draft`. Cada línea es un filtro y la nota tiene que cumplirlos todos. `folder` es especial; cualquier otra clave es una property.

1. **TODO 5 en `src/codeblock.ts`.** En `matches`, después de `folder`:
   ```ts
     const prop: unknown = app.metadataCache.getFileCache(file)?.frontmatter?.[key];
     if (Array.isArray(prop)) return prop.map(String).includes(value);
     return prop != null && String(prop) === value;
   ```
   Una property de lista (`tags`, `aliases`) cumple si contiene el valor; una fecha o un número se comparan como texto.
2. **TODO 6.** En `renderList`, leer los filtros:
   ```ts
     for (const raw of source.split("\n")) {
       const line = raw.trim();
       if (!line) continue;
       const m = line.match(/^([\w-]+):\s*(.+)$/);
       if (!m) {
         // Con un filtro mal escrito, una lista parcial engañaría: se muestra solo el error.
         el.createEl("p", { text: `Invalid line: ${line}`, cls: "vc-error" });
         return;
       }
       filters.push([m[1], m[2].trim()]);
     }
   ```
3. **TODO 7.** Las notas:
   ```ts
     const files = app.vault
       .getMarkdownFiles()
       // La nota que contiene el bloque no se lista a sí misma.
       .filter((f) => f.path !== ctx.sourcePath && filters.every(([k, v]) => matches(app, f, k, v)))
       .sort((a, b) => a.basename.localeCompare(b.basename));
   ```
4. **TODO 8.** Dibujarlas:
   ```ts
     if (files.length === 0) {
       el.createEl("p", { text: "No notes." });
       return;
     }
     const list = el.createEl("ul");
     for (const file of files) {
       // createEl pone el nombre como texto: un nombre con < o & no se interpreta como HTML.
       const link = list.createEl("li").createEl("a", {
         text: file.basename,
         cls: "internal-link",
         href: file.path,
         attr: { "data-href": file.path },
       });
       link.addEventListener("click", (event) => {
         event.preventDefault();
         void app.workspace.openLinkText(file.path, ctx.sourcePath);
       });
     }
   ```
   Con la clase `internal-link` el enlace se ve como los de Obsidian; `data-href` guarda la ruta, y el `click` abre la nota con `openLinkText`, como un enlace normal.
5. **Registrarlo en `main.ts`.** Importa `import { CODE_BLOCK, renderList } from "./codeblock";` y, debajo de la extensión:
   ```ts
       this.registerMarkdownCodeBlockProcessor(CODE_BLOCK, (source, el, ctx) => renderList(this.app, source, el, ctx));
   ```
6. **Comprobación.**
   ```bash
   pnpm -C $P build
   $H info 2>/dev/null | jq -c .codeBlocks
   $H render --lang companion-list --source $'folder: domain\nstatus: draft' 2>/dev/null | jq -c '.blocks[0].links[:2][]'
   $H render --lang companion-list --source $'folder: domain\nstatus: draft' 2>/dev/null | jq '.blocks[0].links | length'
   vaultcheck cache $V | jq '[.files | to_entries[] | select((.key | startswith("domain/")) and .value.frontmatter.status == "draft")] | length'
   $H render --lang companion-list --source 'status: archivada' 2>/dev/null | jq -c '.blocks[0].lines'
   $H render --lang companion-list --source 'estado = draft' 2>/dev/null | jq -c '.blocks[0].lines'
   ```
   Algo como (los nombres y el número son los de tu dominio; las dos cifras deben coincidir):
   ```text
   ["companion-list"]
   {"text":"Adaptación a la oscuridad","href":"domain/Adaptación a la oscuridad.md","dataHref":"domain/Adaptación a la oscuridad.md","cls":["internal-link"]}
   {"text":"Contaminación lumínica","href":"domain/Contaminación lumínica.md","dataHref":"domain/Contaminación lumínica.md","cls":["internal-link"]}
   15
   15
   [{"tag":"p","text":"No notes."}]
   [{"tag":"p","text":"Invalid line: estado = draft"}]
   ```
   `$'…'` es la forma de bash de escribir un `\n` dentro de un argumento: el bloque tiene dos líneas.

### Paso 5 — Usarlo en tu vault

1. **El bloque en una nota.** Elige una nota de `maps/` donde una lista viva te ayude (tu MOC o tu panel de la semana 09) y añade una sección con un `companion-list` que tenga sentido en tu dominio. Por ejemplo, al final de `maps/Panel del dominio.md`:
   ````markdown
   ## ¿Qué notas siguen en borrador?

   ```companion-list
   status: draft
   folder: domain
   ```
   ````
   ```bash
   $H render --file 'maps/Panel del dominio.md' 2>/dev/null | jq -c '.blocks[0].lines[:2]'
   ```
   Algo como (cambia la ruta por la de tu nota):
   ```text
   [{"tag":"a","text":"Adaptación a la oscuridad"},{"tag":"a","text":"Contaminación lumínica"}]
   ```
   En Obsidian, abre la nota: la lista aparece en **Reading view** y en **Live Preview**. Ejecuta **Advance note status** (semana 17) en una de las notas listadas y vuelve: ya no está.
2. **El estilo.** Al final de uno de tus snippets activados (semana 12), añade:
   ```css
   /* vault-companion subraya en el editor los enlaces que no llevan a ninguna nota. */
   .vc-unresolved {
     text-decoration: underline wavy var(--color-red);
   }
   ```
   ```bash
   cd $V/.obsidian && jq -r '.enabledCssSnippets[]' appearance.json | sed 's|^|snippets/|; s|$|.css|' | xargs -d '\n' vaultcheck css | jq -c '{file, classes}'; cd - >/dev/null
   ```
   Algo como (con tus snippets):
   ```text
   {"file":"snippets/fichas.css","classes":["ficha"]}
   {"file":"snippets/observaciones.css","classes":["callout","tag","vc-unresolved"]}
   ```
   En Obsidian, escribe `[[Una nota que no existe]]` en cualquier nota: queda subrayado en rojo ondulado. Crea la nota con un clic sobre el enlace, vuelve y escribe una letra: el subrayado desaparece. (Solo se recalcula al escribir, no al crear notas: es la simplificación de este proyecto.) Borra la nota de prueba y el enlace.

### Paso 6 — Commits y verificación

Un commit por pieza, como en la semana 17:
```bash
cd $V
git add .obsidian/plugins/vault-companion/package.json .obsidian/plugins/vault-companion/pnpm-lock.yaml
git commit -m "chore(plugin): CodeMirror 6 como dependencias de desarrollo"
git add .obsidian/plugins/vault-companion/src/editor.ts .obsidian/plugins/vault-companion/src/main.ts
git commit -m "feat(plugin): comando Link selected text y marcas de enlaces sin resolver"
git add .obsidian/plugins/vault-companion/src/codeblock.ts .obsidian/plugins/vault-companion/src/main.ts
git commit -m "feat(plugin): bloque de código companion-list"
git add .obsidian/snippets
git commit -m "feat: estilo para los enlaces sin resolver"
git add maps
git commit -m "docs: notas en borrador con companion-list"
git status --short
cd - >/dev/null
```
`git status --short` no imprime nada. Si hiciste el paso 2 y el 3 por separado, el segundo `git add …/main.ts` puede no tener nada nuevo: no pasa nada. Para terminar:
```bash
./scripts/verificar-semana.sh 18 | grep superadas
```
Salida:
```text
20/20 comprobaciones superadas.
```

## Entrega

El vault de `3-proyecto/starter/` con su repositorio git y `./scripts/verificar-semana.sh 18` en 20/20. El instructor revisa además la calidad (rúbrica, 40 puntos): que el bloque `companion-list` responda a una pregunta real de tu vault.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 05 — Depurar el editor](../2-practicas/lab-05-depurar-el-editor/README.md) | [Rúbrica de evaluación](../rubrica-evaluacion.md) → |

[↑ Semana 18](../README.md)
