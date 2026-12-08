# Lab 03 — Decoraciones

⏱ Duración estimada: ~90 min

## Objetivo

Resaltar en el editor las palabras `TODO` y `FIXME`, y la línea entera que las contiene, con un `StateField` de decoraciones. Por el camino provocarás los dos errores típicos: marcas que se quedan en el sitio equivocado al escribir y rangos añadidos fuera de orden.

## Contexto

- `Decoration.mark`, `Decoration.line`, `RangeSetBuilder` y `EditorView.decorations`: [teoría 03](../../1-teoria/03-decoraciones-y-view-plugins.md). `mapPos` y `StateField`: [teoría 02](../../1-teoria/02-codemirror-6.md).
- `starter/` es el resultado del lab 02 (con `@codemirror/state` y `@codemirror/view` ya instalados), más la nota `inbox/Pendientes.md`.
- `editor --file NOTA` devuelve las decoraciones de tus `StateField` con su tipo (`kind`), posición (`from`, `to`), clase y el texto que cubren. Con `--insert TEXTO --at N` escribe además TEXTO en la posición N y devuelve `afterInsert`: las decoraciones del estado nuevo.

`inbox/Pendientes.md` (la posición 13 es el inicio de la línea vacía, justo después del salto que cierra el título):

```text
# Pendientes

TODO limpiar el ocular de 25 mm
Revisar la ficha de [[Júpiter]], FIXME: falta el diámetro.
Nada pendiente en esta línea.
```

## Instrucciones

0. Dentro del laboratorio (`docker compose run --rm lab`):
   ```bash
   L=bootcamp/week-18-editor_codemirror_y_postprocessors/2-practicas/lab-03-decoraciones
   cp -a $L/starter $L/trabajo
   P=$L/trabajo/.obsidian/plugins/hello-vault
   H="node scripts/plugin-harness.cjs $P $L/trabajo"
   pnpm -C $P install --frozen-lockfile
   ```
   En Obsidian: **Open folder as vault** → la carpeta `trabajo` de este lab.

1. **Las marcas.** Crea `$P/src/todo-marks.ts`:
   ```ts
   import { RangeSetBuilder, StateField, type EditorState } from "@codemirror/state";
   import { Decoration, EditorView, type DecorationSet } from "@codemirror/view";

   const TODO = /\b(TODO|FIXME)\b/g;
   // Una decoración describe el estilo; dónde se aplica lo dice el RangeSet.
   const todoMark = Decoration.mark({ class: "hv-todo" });

   function build(state: EditorState): DecorationSet {
     const builder = new RangeSetBuilder<Decoration>();
     for (const m of state.doc.toString().matchAll(TODO)) builder.add(m.index, m.index + m[0].length, todoMark);
     return builder.finish();
   }

   export const todoMarks = StateField.define<DecorationSet>({
     create: build,
     update: (marks, tr) => (tr.docChanged ? build(tr.state) : marks),
     // Sin provide, el campo calcula las marcas pero el editor no las pinta.
     provide: (field) => EditorView.decorations.from(field),
   });
   ```
   En `src/main.ts`, importa `import { todoMarks } from "./todo-marks";` y, debajo del `registerEditorExtension` del lab 02:
   ```ts
       this.registerEditorExtension(todoMarks);
   ```
   ```bash
   pnpm -C $P build
   $H editor --file inbox/Pendientes.md 2>/dev/null | jq -c '.decorations[]'
   ```
   Salida:
   ```text
   {"kind":"mark","from":14,"to":18,"text":"TODO","class":"hv-todo"}
   {"kind":"mark","from":79,"to":84,"text":"FIXME","class":"hv-todo"}
   ```
   Las posiciones cuentan caracteres desde el inicio de la nota, saltos de línea incluidos.

2. **Escribir sin perder las marcas.** Inserta `TODO ` en la posición 13, la línea vacía:
   ```bash
   $H editor --file inbox/Pendientes.md --insert 'TODO ' --at 13 2>/dev/null | jq -c '.afterInsert | map(.text)'
   ```
   Salida:
   ```text
   ["TODO","TODO","FIXME"]
   ```
   Tres marcas, cada una sobre su palabra. Ahora rómpelo a propósito para ver por qué `update` existe. Cambia la línea de `update` por `update: (marks) => marks,`, compila y repite el comando:
   ```text
   ["ODO ","r]], "]
   ```
   Las marcas se quedaron en las posiciones 14-18 y 79-84, pero el texto se movió 5 caracteres: ahora pintan trozos al azar. Prueba `update: (marks, tr) => marks.map(tr.changes),`:
   ```text
   ["TODO","FIXME"]
   ```
   `map` desplaza cada marca con los cambios (el `mapPos` del lab 02) y las viejas vuelven a su sitio, pero el `TODO` nuevo no se marca: nadie volvió a buscar. Vuelve a la versión del paso 1, que reconstruye cuando `tr.docChanged`. Para notas largas, la alternativa es `map` más buscar solo en las líneas cambiadas; aquí no hace falta.

3. **Decoraciones de línea y el orden.** Añade la decoración de línea debajo de `todoMark`:
   ```ts
   const todoLine = Decoration.line({ class: "hv-todo-line" });
   ```
   Y, al final del bucle de `build` (después de las marcas), una segunda vuelta por las líneas:
   ```ts
     for (let n = 1; n <= state.doc.lines; n++) {
       const line = state.doc.line(n);
       if (line.text.match(TODO)) builder.add(line.from, line.from, todoLine);
     }
   ```
   ```bash
   pnpm -C $P build
   $H editor --file inbox/Pendientes.md 2>&1 | tail -1 | cut -c1-90
   ```
   Salida:
   ```text
   {"error":"Error: Ranges must be added sorted by `from` position and `startSide` |     at Ran
   ```
   `tsc` no lo ve: es un error en tiempo de ejecución. `RangeSetBuilder` exige añadir de menor a mayor, y la línea del `TODO` empieza en 14, antes que la marca de 79 que ya está dentro. En Obsidian, este error deja la nota sin ninguna decoración tuya y un mensaje en la consola (`Ctrl+Shift+I`, `Cmd+Option+I` en macOS). Sustituye el cuerpo de `build` por un solo recorrido, línea a línea:
   ```ts
     const builder = new RangeSetBuilder<Decoration>();
     for (let n = 1; n <= state.doc.lines; n++) {
       const line = state.doc.line(n);
       const found = [...line.text.matchAll(TODO)];
       if (found.length === 0) continue;
       // Primero la de línea: empieza en line.from, antes que cualquier marca de esa línea.
       builder.add(line.from, line.from, todoLine);
       for (const m of found) builder.add(line.from + m.index, line.from + m.index + m[0].length, todoMark);
     }
     return builder.finish();
   ```
   ```bash
   pnpm -C $P build
   $H editor --file inbox/Pendientes.md 2>/dev/null | jq -c '.decorations[] | [.kind, .from, .to, .class, .text]'
   ```
   Salida:
   ```text
   ["line",14,14,"hv-todo-line",""]
   ["mark",14,18,"hv-todo","TODO"]
   ["line",46,46,"hv-todo-line",""]
   ["mark",79,84,"hv-todo","FIXME"]
   ```
   Una decoración de línea va en el inicio de la línea y no cubre texto: añade la clase al elemento de la línea entera.

4. **Darles estilo.** Las clases no pintan nada sin CSS. Crea `$L/trabajo/.obsidian/snippets/todo.css`:
   ```css
   /* hello-vault marca TODO y FIXME con estas clases en el editor. */
   .hv-todo {
     color: var(--color-orange);
     font-weight: var(--bold-weight);
   }

   .hv-todo-line {
     background-color: rgba(var(--color-orange-rgb), 0.1);
   }
   ```
   En Obsidian: recarga el plugin y en **Settings → Appearance → CSS snippets** pulsa el botón de recargar y activa **todo**. En el laboratorio:
   ```bash
   jq -c .enabledCssSnippets $L/trabajo/.obsidian/appearance.json
   ```
   Salida:
   ```text
   ["todo"]
   ```
   Abre `inbox/Pendientes.md`: las dos líneas tienen fondo naranja y las palabras, color naranja.

5. **Solo en el editor.** Con `inbox/Pendientes.md` abierta, escribe `TODO` en la última línea: se marca al terminar la palabra. Cambia entre **Live Preview** y **Source mode** (**Toggle Live Preview/Source mode** en la paleta): las marcas siguen. Cambia a **Reading view** (`Ctrl+E`, `Cmd+E` en macOS): desaparecen. La vista de lectura no es CodeMirror; para tocarla hacen falta los post processors del lab 04.

## Criterios de éxito

- [ ] `editor` devuelve las marcas de `TODO` (14-18) y `FIXME` (79-84) (paso 1)
- [ ] Sabes explicar las salidas `["ODO ","r]], "]` y `["TODO","FIXME"]` del paso 2, y por qué la versión final marca las tres
- [ ] Provocaste y arreglaste `Ranges must be added sorted` (paso 3)
- [ ] El snippet **todo** está activado y pinta las marcas en el editor (paso 4)
- [ ] Sabes por qué las marcas no salen en **Reading view** (paso 5)

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 02 — Estado y transacciones de CodeMirror 6](../lab-02-estado-y-transacciones/README.md) | [Lab 04 — Bloques de código y post processors](../lab-04-bloques-de-codigo/README.md) → |

[↑ Semana 18](../../README.md)
