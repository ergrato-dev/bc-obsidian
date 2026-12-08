# Decoraciones y view plugins

Una **decoración** cambia cómo se ve el texto en el editor sin cambiar el texto. Así funciona todo lo que Obsidian pinta en **Live Preview**: los enlaces, los encabezados grandes, las casillas de las tareas. Tu plugin puede añadir las suyas.

## Cuatro tipos

| Decoración | Qué hace | Ejemplo |
|---|---|---|
| `Decoration.mark({ class })` | Envuelve un rango en un `<span>` con esa clase | Resaltar `TODO` o un enlace roto |
| `Decoration.line({ class })` | Añade la clase al elemento de la línea entera | Fondo en las líneas con `TODO` |
| `Decoration.widget({ widget })` | Inserta un elemento propio en una posición | Un botón o un contador al final de la línea |
| `Decoration.replace({})` | Oculta un rango (o lo sustituye por un widget) | Live Preview ocultando `**` |

Una decoración solo describe el estilo. Dónde se aplica lo dice un `RangeSet`: una colección ordenada de rangos `from`-`to` con su decoración. Se construye con `RangeSetBuilder`, y hay una regla: **los rangos se añaden de menor a mayor** `from`. Si no, falla en tiempo de ejecución con `Ranges must be added sorted by \`from\` position and \`startSide\``; `tsc` no lo detecta.

## Decoraciones desde un StateField

![El texto de la nota pasa por build, que busca los enlaces y produce un RangeSet; el StateField lo guarda y EditorView.decorations lo pinta como marcas sobre el texto](../0-assets/03-decoraciones.svg)

```ts
const unresolvedMark = Decoration.mark({ class: "vc-unresolved" });

function build(state: EditorState): DecorationSet {
  const builder = new RangeSetBuilder<Decoration>();
  for (const m of state.doc.toString().matchAll(/\[\[([^\]|#]+)[^\]]*\]\]/g)) {
    if (!exists(m[1])) builder.add(m.index, m.index + m[0].length, unresolvedMark);
  }
  return builder.finish();
}

export const unresolvedLinks = StateField.define<DecorationSet>({
  create: build,
  update: (deco, tr) => (tr.docChanged ? build(tr.state) : deco),
  provide: (field) => EditorView.decorations.from(field),
});
```

`provide` conecta el campo con el editor: sin esa línea, el campo calcula las marcas y nadie las pinta.

El `update` merece atención. Si devuelves `deco` tal cual, las marcas se quedan en sus posiciones numéricas mientras el texto se mueve, y pintan trozos equivocados. Con `deco.map(tr.changes)` se desplazan con el texto (el `mapPos` de la teoría 02), pero no aparecen marcas nuevas. Reconstruir con `build` cuando `tr.docChanged` es lo más simple y correcto; para notas muy largas se combina `map` con recalcular solo lo cambiado.

## View plugins

Un `ViewPlugin` es una clase que vive junto a la vista del editor (`EditorView`, la parte con DOM): se crea con el editor, recibe cada actualización y se destruye con él.

```ts
const counter = ViewPlugin.fromClass(class {
  constructor(view: EditorView) { /* al abrir el editor */ }
  update(u: ViewUpdate) { if (u.docChanged) { /* … */ } }
  destroy() { /* al cerrarlo: quita lo que añadiste fuera del editor */ }
});
```

Sirve para lo que necesita la pantalla: saber qué parte se ve (`view.visibleRanges`, solo lo visible en notas enormes), medir, mover el foco o tocar DOM fuera del texto, como la barra de estado del lab 02. También puede dar decoraciones (`{ decorations: (p) => p.decorations }`), calculadas solo para lo visible.

| Elige | Cuando |
|---|---|
| `StateField` | Las decoraciones dependen solo del texto, o cambian la altura de las líneas (widgets de bloque, `replace` que oculta líneas) |
| `ViewPlugin` | Necesitas la pantalla (qué se ve, DOM, foco) o la nota es enorme y basta con decorar lo visible |

En este bootcamp el autograding usa `StateField`: se puede comprobar sin pantalla, con un `EditorState` en Node.

## Live Preview, Source mode y Reading view

Las extensiones de CodeMirror funcionan en **Live Preview** y en **Source mode**, que son el mismo editor con distinta configuración (`editorLivePreviewField` te dice en cuál estás). **Reading view** no es CodeMirror: es HTML generado a partir del Markdown. Ahí no llegan tus decoraciones; para tocar esa vista hacen falta los post processors de la teoría 04.

Las clases se estilan como cualquier otra: un CSS snippet (semana 12) o el `styles.css` del plugin. Usa las variables del tema (`var(--color-red)`, `var(--text-error)`) y tu marca se verá bien en claro y en oscuro.

## Para practicar

[Lab 03](../2-practicas/lab-03-decoraciones/README.md): marcas y decoraciones de línea, con los dos errores típicos provocados.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — CodeMirror 6: estado, transacciones y extensiones](02-codemirror-6.md) | [Teoría — Post processors y bloques de código](04-post-processors-y-bloques-de-codigo.md) → |

[↑ Semana 18](../README.md)
