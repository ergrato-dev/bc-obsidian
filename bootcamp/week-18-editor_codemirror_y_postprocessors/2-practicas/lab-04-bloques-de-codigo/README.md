# Lab 04 — Bloques de código y post processors

⏱ Duración estimada: ~90 min

## Objetivo

Que una nota pueda pedirle cosas a `hello-vault` con bloques de código propios: `hello-count` cuenta las notas de cada carpeta y `hello-timer` muestra un contador que vive solo mientras el bloque está en pantalla. Y tocar la vista de lectura con un post processor que añade el dominio a los enlaces externos.

## Contexto

- `registerMarkdownCodeBlockProcessor`, `registerMarkdownPostProcessor` y `MarkdownRenderChild`: [teoría 04](../../1-teoria/04-post-processors-y-bloques-de-codigo.md).
- `starter/` es el resultado del lab 03, más la nota `inbox/Conteo.md`.
- `render --file NOTA` busca en la nota los bloques ````lenguaje` que tu plugin registró, llama a su función con un elemento vacío y devuelve, por bloque, el texto dibujado (`lines`), los enlaces (`links`) y cuántos `MarkdownRenderChild` se añadieron (`children`). Con `--lang L --source TEXTO` dibuja un bloque suelto.

`inbox/Conteo.md`:

````markdown
# Conteo del vault

```hello-count
domain
journal
planetas
```

Abierta hace:

```hello-timer
```

Guía de referencia: [Ayuda de Obsidian](https://help.obsidian.md).
````

## Instrucciones

0. Dentro del laboratorio (`docker compose run --rm lab`):
   ```bash
   L=bootcamp/week-18-editor_codemirror_y_postprocessors/2-practicas/lab-04-bloques-de-codigo
   cp -a $L/starter $L/trabajo
   P=$L/trabajo/.obsidian/plugins/hello-vault
   H="node scripts/plugin-harness.cjs $P $L/trabajo"
   pnpm -C $P install --frozen-lockfile
   ```
   En Obsidian: **Open folder as vault** → la carpeta `trabajo` de este lab, y abre `inbox/Conteo.md`. Los dos bloques salen como código normal: nadie los ha reclamado.

1. **El bloque hello-count.** Crea `$P/src/code-blocks.ts` con la primera función:
   ```ts
   import type { App } from "obsidian";

   // ```hello-count: una carpeta por línea; dibuja cuántas notas Markdown hay dentro de cada una.
   export function renderCount(app: App, source: string, el: HTMLElement): void {
     const folders = source
       .split("\n")
       .map((line) => line.trim())
       .filter((line) => line.length > 0);
     const list = el.createEl("ul");
     for (const folder of folders) {
       // createEl con text: lo que escribas en el bloque se muestra como texto, nunca como HTML.
       if (!app.vault.getFolderByPath(folder)) {
         list.createEl("li", { text: `${folder}: no such folder`, cls: "hv-error" });
         continue;
       }
       const total = app.vault.getMarkdownFiles().filter((f) => f.path.startsWith(folder + "/")).length;
       list.createEl("li", { text: `${folder}: ${total} notes` });
     }
   }
   ```
   En `src/main.ts`, importa `import { renderCount } from "./code-blocks";` y, debajo de `this.registerEditorExtension(todoMarks);`:
   ```ts
       this.registerMarkdownCodeBlockProcessor("hello-count", (source, el) => renderCount(this.app, source, el));
   ```
   ```bash
   pnpm -C $P build
   $H render --file inbox/Conteo.md 2>/dev/null | jq -c '.blocks[]'
   ls $L/trabajo/domain | wc -l
   ```
   Salida:
   ```text
   {"language":"hello-count","lines":[{"tag":"li","text":"domain: 8 notes"},{"tag":"li","text":"journal: 1 notes"},{"tag":"li","text":"planetas: no such folder"}],"links":[]}
   8
   ```
   `source` es el texto entre las dos vallas, sin ellas. Obsidian quita el `<pre><code>` y te da un `<div>` vacío (`el`) para dibujar. Recarga el plugin en Obsidian: el bloque se convierte en una lista, en **Reading view** y también en **Live Preview** cuando el cursor está fuera del bloque. Haz clic dentro: vuelve el texto, para editarlo.

2. **El texto del bloque no es HTML.** Lo escribe quien edita la nota, que puede ser una nota descargada o sincronizada:
   ```bash
   $H render --lang hello-count --source '<img src=x onerror=alert(1)>' 2>/dev/null | jq -c .
   ```
   Salida:
   ```text
   {"blocks":[{"language":"hello-count","lines":[{"tag":"li","text":"<img src=x onerror=alert(1)>: no such folder"}],"links":[]}],"notices":[]}
   ```
   Sale como texto. Si `renderCount` usara `li.innerHTML = \`${folder}: ...\``, esa línea crearía una imagen rota cuyo `onerror` ejecuta JavaScript con acceso a todo tu vault. El harness lo detecta: la salida tendría una clave `innerHTML` (lo verás en el lab 05).

3. **Un bloque con ciclo de vida.** Añade al final de `code-blocks.ts` (y `MarkdownRenderChild` al `import`, que pasa a ser `import { MarkdownRenderChild, type App } from "obsidian";`):
   ```ts
   // ```hello-timer: segundos desde que el bloque apareció en pantalla.
   export class Timer extends MarkdownRenderChild {
     onload(): void {
       const start = Date.now();
       const tick = () => this.containerEl.setText(`${Math.floor((Date.now() - start) / 1000)} s`);
       tick();
       // registerInterval para el temporizador en onunload, cuando el bloque deja de mostrarse.
       this.registerInterval(window.setInterval(tick, 1000));
     }
   }
   ```
   En `main.ts`, importa también `Timer` y regístralo debajo de `hello-count`:
   ```ts
       // addChild ata el Timer a la sección: Obsidian lo descarga cuando la sección desaparece.
       this.registerMarkdownCodeBlockProcessor("hello-timer", (_source, el, ctx) => ctx.addChild(new Timer(el)));
   ```
   ```bash
   pnpm -C $P build
   $H render --file inbox/Conteo.md 2>/dev/null | jq -c '.blocks[1]'
   ```
   Salida:
   ```text
   {"language":"hello-timer","lines":[{"tag":"div","text":"0 s"}],"links":[],"children":1}
   ```
   El harness no espera: solo ve el primer `tick`. En Obsidian, recarga el plugin y mira el bloque contar. Abre otra nota y vuelve: empieza de 0, porque al salir Obsidian descargó el `Timer` (`onunload` paró el intervalo) y al volver dibujó uno nuevo. Con `setInterval` sin `registerInterval`, cada visita dejaría un temporizador más funcionando para siempre.

4. **Un post processor.** Debajo de los dos bloques:
   ```ts
       // Vista de lectura: cada enlace externo muestra su dominio al pasar el ratón.
       this.registerMarkdownPostProcessor((el) => {
         for (const a of Array.from(el.querySelectorAll<HTMLAnchorElement>("a.external-link"))) {
           a.title = new URL(a.href).hostname;
         }
       });
   ```
   ```bash
   pnpm -C $P build
   $H info 2>/dev/null | jq -c '{codeBlocks, postProcessors}'
   ```
   Salida:
   ```text
   {"codeBlocks":["hello-count","hello-timer"],"postProcessors":1}
   ```
   El harness no convierte Markdown en HTML, así que solo cuenta el post processor. Pruébalo en Obsidian: recarga el plugin, abre `inbox/Conteo.md` en **Reading view** (`Ctrl+E`, `Cmd+E` en macOS) y deja el ratón sobre **Ayuda de Obsidian**: aparece `help.obsidian.md`. En **Live Preview** no aparece: un post processor actúa sobre el HTML de la vista de lectura (y de los embeds), no sobre el editor.

5. **Inspeccionar lo que dibujaste.** En **Reading view**, abre las herramientas de desarrollo (`Ctrl+Shift+I`, `Cmd+Option+I` en macOS), pestaña **Elements**, y busca `block-language-hello-count`. Algo como:
   ```html
   <div class="block-language-hello-count"><ul><li>domain: 8 notes</li>…<li class="hv-error">planetas: no such folder</li></ul></div>
   ```
   La clase `block-language-LENGUAJE` la pone Obsidian en el `el` que te entrega: es el gancho para darle estilo desde un snippet. Añade a `.obsidian/snippets/todo.css` una regla `.hv-error { color: var(--text-error); }` y comprueba que la línea de `planetas` sale en rojo.

## Criterios de éxito

- [ ] `hello-count` dibuja `domain: 8 notes`, `journal: 1 notes` y `planetas: no such folder` (paso 1)
- [ ] Sabes explicar por qué el bloque muestra `<img …>` como texto y qué pasaría con `innerHTML` (paso 2)
- [ ] `hello-timer` vuelve a 0 al salir de la nota y volver, y sabes qué lo para (paso 3)
- [ ] El post processor pone el dominio en los enlaces externos de **Reading view** (paso 4)
- [ ] `.hv-error` tiene estilo desde el snippet (paso 5)

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 03 — Decoraciones](../lab-03-decoraciones/README.md) | [Lab 05 — Depurar el editor](../lab-05-depurar-el-editor/README.md) → |

[↑ Semana 18](../../README.md)
