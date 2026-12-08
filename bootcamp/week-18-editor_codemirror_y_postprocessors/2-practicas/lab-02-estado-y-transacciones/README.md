# Lab 02 — Estado y transacciones de CodeMirror 6

⏱ Duración estimada: ~90 min

## Objetivo

Conocer por dentro el editor de Obsidian: crear un `EditorState` de CodeMirror 6 en Node, cambiarlo con transacciones, guardar un valor propio en un `StateField` y llevarlo a Obsidian con un `ViewPlugin` que muestra en la barra de estado cuántos enlaces tiene la nota.

## Contexto

- `EditorState`, transacciones, `StateField` y `registerEditorExtension`: [teoría 02](../../1-teoria/02-codemirror-6.md). `ViewPlugin`: [teoría 03](../../1-teoria/03-decoraciones-y-view-plugins.md).
- `starter/` es el resultado del lab 01.
- CodeMirror 6 viene dentro de Obsidian. Tu plugin solo necesita sus tipos para compilar: `@codemirror/state` y `@codemirror/view` en las versiones exactas que pide el paquete `obsidian` 1.14.4 (`docs/stack-versions.md`).
- La acción `editor --file NOTA` del harness crea un `EditorState` con la nota y las extensiones que registró el plugin, y devuelve sus tipos (`editorExtensions`) y sus decoraciones.

## Instrucciones

0. Dentro del laboratorio (`docker compose run --rm lab`):
   ```bash
   L=bootcamp/week-18-editor_codemirror_y_postprocessors/2-practicas/lab-02-estado-y-transacciones
   cp -a $L/starter $L/trabajo
   P=$L/trabajo/.obsidian/plugins/hello-vault
   H="node scripts/plugin-harness.cjs $P $L/trabajo"
   pnpm -C $P install --frozen-lockfile
   ```
   En Obsidian: **Open folder as vault** → la carpeta `trabajo` de este lab.

1. **Las dependencias de CodeMirror.** `-E` (`--save-exact`) guarda la versión sin `^`:
   ```bash
   pnpm -C $P add -D -E @codemirror/state@6.7.6 @codemirror/view@6.43.13
   jq -c .devDependencies $P/package.json
   ```
   Algo como (las líneas de progreso varían):
   ```text
   devDependencies:
   + @codemirror/state 6.7.6
   + @codemirror/view 6.43.13 (6.44.2 is available)

   Done in 840ms using pnpm v11.28.12
   {"@codemirror/state":"6.7.6","@codemirror/view":"6.43.13","esbuild":"0.28.1","obsidian":"1.14.4","typescript":"5.9.3"}
   ```
   No subas a la 6.44: `obsidian` 1.14.4 declara exactamente estas dos versiones, y son las que trae la app con la que se probaron los tipos. `pnpm-lock.yaml` también cambió: va a git junto con `package.json`.

2. **Un estado y una transacción.** Crea `$P/playground/estado.mjs` (fuera de `src/`: no forma parte del plugin):
   ```js
   // Un EditorState de CodeMirror 6 en Node, sin Obsidian: el mismo objeto que hay detrás de cada nota abierta.
   import { EditorState } from "@codemirror/state";

   const state = EditorState.create({ doc: "Luna\nJúpiter\nSaturno" });
   console.log(state.doc.lines, state.doc.length, state.doc.line(2).text);

   // update no cambia state: devuelve una transacción con el estado nuevo dentro.
   const tr = state.update({ changes: { from: 0, insert: "La " } });
   console.log(state.doc.line(1).text, "→", tr.state.doc.line(1).text);
   console.log(tr.docChanged, tr.changes.mapPos(5));

   // Mover el cursor también es una transacción, pero no cambia el texto.
   const move = state.update({ selection: { anchor: 3 } });
   console.log(move.docChanged, move.state.selection.main.head);
   ```
   ```bash
   node $P/playground/estado.mjs
   ```
   Salida:
   ```text
   3 20 Júpiter
   Luna → La Luna
   true 8
   false 3
   ```
   Lee cada línea: 3 líneas y 20 caracteres (los dos saltos cuentan); `line()` empieza en **1**, no en 0 como `Editor`. El estado viejo sigue diciendo «Luna»: es inmutable. `mapPos(5)` responde dónde acaba la posición 5 (el inicio de «Júpiter») después de insertar 3 caracteres delante: en la 8. Así es como el editor mantiene en su sitio el cursor y las marcas mientras escribes.

3. **Un StateField.** Crea `$P/playground/campo.mjs`:
   ```js
   // Un StateField: un valor que vive en el estado y se recalcula con cada transacción.
   import { EditorState, StateField } from "@codemirror/state";

   const countLinks = (text) => (text.match(/\[\[[^\]]+\]\]/g) ?? []).length;

   const links = StateField.define({
     create: (state) => countLinks(state.doc.toString()),
     // Si el texto no cambió, el valor anterior sigue valiendo: no se recuenta.
     update: (value, tr) => (tr.docChanged ? countLinks(tr.state.doc.toString()) : value),
   });

   let state = EditorState.create({ doc: "Ver [[Luna]].", extensions: [links] });
   console.log(state.field(links));
   state = state.update({ changes: { from: state.doc.length, insert: " Y [[Júpiter]]." } }).state;
   console.log(state.field(links), state.doc.toString());

   // Un estado creado sin la extensión no tiene el campo.
   const bare = EditorState.create({ doc: "Ver [[Luna]]." });
   console.log(bare.field(links, false));
   ```
   ```bash
   node $P/playground/campo.mjs
   ```
   Salida:
   ```text
   1
   2 Ver [[Luna]]. Y [[Júpiter]].
   undefined
   ```
   El campo existe solo en los estados creados con él: eso es una **extensión**. Sin el `false`, `bare.field(links)` lanzaría un error en vez de devolver `undefined`.

4. **El campo en Obsidian, con un ViewPlugin.** Crea `$P/src/link-counter.ts`:
   ```ts
   import { StateField } from "@codemirror/state";
   import { ViewPlugin, type EditorView, type ViewUpdate } from "@codemirror/view";

   const countLinks = (text: string): number => (text.match(/\[\[[^\]]+\]\]/g) ?? []).length;

   // Número de enlaces internos de la nota, recalculado solo cuando cambia el texto.
   export const linkCount = StateField.define<number>({
     create: (state) => countLinks(state.doc.toString()),
     update: (value, tr) => (tr.docChanged ? countLinks(tr.state.doc.toString()) : value),
   });

   // Muestra linkCount en la barra de estado. Un ViewPlugin vive mientras vive el editor y ve cada actualización.
   export function linkCounter(statusEl: HTMLElement) {
     return ViewPlugin.fromClass(
       class {
         constructor(view: EditorView) {
           this.show(view);
         }
         update(update: ViewUpdate): void {
           // focusChanged: al pasar a otra nota abierta, la barra muestra la suya.
           if (update.docChanged || update.focusChanged) this.show(update.view);
         }
         show(view: EditorView): void {
           statusEl.setText(`Links: ${view.state.field(linkCount)}`);
         }
       },
     );
   }
   ```
   En `src/main.ts`, importa `import { linkCount, linkCounter } from "./link-counter";` y, antes de `this.addRibbonIcon(`, registra los dos:
   ```ts
       const status = this.addStatusBarItem();
       // El campo va antes que el ViewPlugin que lo lee.
       this.registerEditorExtension([linkCount, linkCounter(status)]);
   ```
   ```bash
   pnpm -C $P build
   $H info 2>/dev/null | jq -c .editorExtensions
   $H editor --file domain/Luna.md 2>/dev/null | jq -c .
   ```
   Salida:
   ```text
   ["StateField","ViewPlugin"]
   {"file":"domain/Luna.md","editorExtensions":["StateField","ViewPlugin"],"decorations":[]}
   ```
   El harness crea el estado con tus extensiones, pero no tiene pantalla: un `ViewPlugin` necesita una `EditorView` y solo se cuenta. Míralo en Obsidian: recarga el plugin, abre **Luna** y escribe `[[Saturno]]` en una línea nueva. En la barra de estado, abajo a la derecha, **Links: N** sube en 1 al cerrar los corchetes. Abre otra nota en una pestaña nueva y haz clic en su texto: el número cambia al suyo.

5. **Por qué CodeMirror no va dentro de main.js.**
   ```bash
   grep -o 'require("@codemirror/[a-z]*")' $P/main.js | sort -u
   wc -c < $P/main.js
   du -sh $P/node_modules/.pnpm/@codemirror+view@6.43.13 | cut -f1
   ```
   Salida:
   ```text
   require("@codemirror/state")
   require("@codemirror/view")
   2621
   1.2M
   ```
   `esbuild.config.mjs` declara `@codemirror/*` como `external`: `main.js` (2,6 kB) pide CodeMirror con `require` y Obsidian le entrega el suyo. Si lo empaquetaras tendrías un plugin de más de 1 MB y, peor, **otra copia** de CodeMirror: el editor no reconocería tus extensiones como suyas (sus `StateField` son de otra clase) y fallaría al cargarlas.

## Criterios de éxito

- [ ] `package.json` tiene `@codemirror/state` 6.7.6 y `@codemirror/view` 6.43.13 sin `^` (paso 1)
- [ ] Sabes explicar las cuatro líneas de `estado.mjs`, en especial `true 8` (paso 2)
- [ ] `campo.mjs` cuenta 1 y luego 2 enlaces, y sabes por qué `bare` no tiene el campo (paso 3)
- [ ] **Links: N** aparece en la barra de estado de Obsidian y sube al escribir un enlace (paso 4)
- [ ] Sabes por qué `@codemirror/*` es `external` en esbuild (paso 5)

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 01 — La API del editor](../lab-01-la-api-del-editor/README.md) | [Lab 03 — Decoraciones](../lab-03-decoraciones/README.md) → |

[↑ Semana 18](../../README.md)
