# Footnotes, matemáticas, Mermaid y comentarios

## Footnotes

Una **footnote** (nota al pie) saca del texto una aclaración o una fuente sin interrumpir la lectura:

~~~markdown
La Luna se aleja de la Tierra unos 3,8 cm al año[^1].

[^1]: Medido con los retrorreflectores que dejaron las misiones Apolo.
~~~

- `[^1]` es la referencia; `[^1]:` al principio de una línea, la definición. Va donde quieras en la nota; Obsidian las reúne al final en Reading view.
- El identificador puede ser un número o una palabra (`[^apolo]`); en la lectura se numeran por orden de aparición.
- **Footnote en línea**: `^[texto de la nota]` escribe la definición en el mismo sitio. Útil para aclaraciones cortas.

## Matemáticas

Obsidian renderiza fórmulas **LaTeX** con MathJax (versión 4 desde Obsidian 1.14):

| Escribes | Se muestra |
|---|---|
| `$m = -2.5 \log_{10} F$` | Fórmula **en línea**, dentro del párrafo |
| `$$` en una línea, la fórmula, `$$` en otra | Fórmula **en bloque**, centrada en su propia línea |

~~~markdown
La resolución de un telescopio de apertura $D$ en milímetros es aproximadamente:

$$
\theta \approx \frac{116}{D} \text{ segundos de arco}
$$
~~~

Lo básico de LaTeX: `^` superíndice, `_` subíndice, `\frac{a}{b}` fracción, `\sqrt{x}` raíz, letras griegas con `\alpha`, `\theta`, `\pi`. Agrupa con llaves: `10^{-3}`.

El `$` de un precio (`cuesta $20`) normalmente no se interpreta; si dos `$` quedan en la misma línea y se forma una fórmula, escápalos: `\$`.

## Diagramas Mermaid

**Mermaid** describe diagramas con texto. Se escribe en un bloque de código con lenguaje `mermaid` y Obsidian lo dibuja:

~~~markdown
```mermaid
flowchart LR
  A[Revisar el clima] --> B{¿Cielo despejado?}
  B -- Sí --> C[Salir a observar]
  B -- No --> D[Planificar otra noche]
```
~~~

- `flowchart LR` dibuja de izquierda a derecha (`TD`: de arriba abajo).
- `[texto]` es una caja, `{texto}` un rombo de decisión, `-->` una flecha, `-- etiqueta -->` una flecha con texto.
- Otros tipos: `sequenceDiagram`, `gantt`, `classDiagram`, `stateDiagram-v2`, `pie`, `timeline`.
- Desde Obsidian 1.15 los diagramas usan la sintaxis de **Mermaid 12.1** y siempre se muestran (el ajuste para ocultarlos se eliminó).

Si un diagrama no se dibuja, Obsidian muestra el error de sintaxis en lugar del diagrama: revisa la línea que indica.

## Comentarios

Un **comentario** es texto que solo se ve al editar:

~~~markdown
Este párrafo se lee. %%Este no: es una nota para mí.%%

%%
Bloque entero oculto en Reading view.
Útil para borradores o recordatorios.
%%
~~~

- Se ven en Live Preview y Source mode; desaparecen en Reading view y al publicar.
- **Siguen en el archivo**: cualquiera que abra el `.md` los lee. No sirven para ocultar información sensible.
- Los enlaces dentro de un comentario no cuentan como enlaces de la nota.

## Ideas clave

- `[^id]` para referencias, `^[...]` para aclaraciones cortas.
- `$...$` en línea, `$$...$$` en bloque.
- Mermaid es texto que se dibuja; un comentario es texto que se oculta al leer, pero no se borra.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Embeds y adjuntos](03-embeds-y-adjuntos.md) | [Índice de labs](../2-practicas/README.md) → |

[↑ Semana 02](../README.md)
