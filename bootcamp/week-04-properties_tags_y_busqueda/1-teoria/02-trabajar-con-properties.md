# Trabajar con properties en Obsidian

No hace falta escribir YAML a mano: Obsidian tiene un editor de properties. Pero saber qué escribe ese editor te permite revisar, corregir y automatizar.

## El editor de properties

En Live Preview, el frontmatter se muestra como una tabla de **properties** encima del título:

- **Añadir**: comando **Add file property** (`Ctrl+;` / `Cmd+;`) o el botón **+ Add property** debajo de la última. Al escribir el nombre, Obsidian sugiere los que ya existen en el vault: usa la sugerencia para no crear `Status` junto a `status`.
- **Cambiar el tipo**: clic en el icono a la izquierda del nombre → **Property type**. Afecta a esa property en todo el vault.
- **Valores**: según el tipo, un campo de texto, una lista de "píldoras" (`Enter` añade otra), un calendario o una casilla. En un valor de texto o lista, escribir `[[` abre el buscador de notas.
- **Borrar**: clic en el icono → **Remove**.

Cómo se ve el frontmatter dentro de la nota se decide en **Settings → Editor → Properties in document**: **Visible** (tabla), **Hidden** (oculto, solo en la vista lateral) o **Source** (el YAML tal cual).

## La vista Properties

El core plugin **Properties view** añade a la barra lateral dos vistas:

| Vista | Comando | Qué muestra |
|---|---|---|
| **File properties** | **Properties view: Show file properties** | Las properties de la nota activa, aunque estén ocultas en el documento |
| **All properties** | **Properties view: Show all properties** | Todas las properties del vault, con su tipo y cuántas notas las usan |

Desde **All properties**, clic derecho sobre una property:

- **Rename**: cambia el nombre en **todas** las notas. Es la forma segura de unificar `date` y `created`.
- **Property type**: cambia el tipo para todo el vault.

## Qué pasa al cambiar un tipo

Cambiar el tipo **no reescribe** los valores de las notas. Si `created` era texto y tenía `07/12/2026`, al pasarla a **Date** Obsidian no la entiende y la marca como valor no válido. Por eso conviene decidir el tipo antes de escribir muchas notas y revisar los valores después de cambiarlo.

## Properties y enlaces

Un valor `"[[Telescopio refractor]]"` es un **enlace de verdad**: aparece en los backlinks de esa nota, en el grafo y se actualiza al renombrar. Es la forma de expresar relaciones con nombre: no solo "esta nota enlaza a X" sino "X es el instrumento de esta observación".

~~~yaml
---
type: observation
instrument: "[[Binoculares 10x50]]"
targets:
  - "[[Luna]]"
  - "[[Júpiter]]"
---
~~~

En la semana 08, **Bases** convierte estas properties en tablas filtrables.

## Errores frecuentes

| Síntoma | Causa | Arreglo |
|---|---|---|
| No se ven las properties y hay un aviso de YAML | Error de sintaxis (falta un espacio, comillas sin cerrar) | Pasa a Source mode y revisa la línea |
| La property aparece dos veces en **All properties** | Dos nombres parecidos (`Status`, `status`) | **Rename** de uno al otro |
| Una fecha sale en rojo | El tipo es **Date** y el valor no es `AAAA-MM-DD` | Corrige el valor o elige la fecha en el calendario |
| El enlace de una property no aparece en backlinks | Falta de comillas: `[[Luna]]` | `"[[Luna]]"` |

## Ideas clave

- **Add file property** y el editor escriben el YAML por ti.
- **All properties** muestra el esquema del vault y permite renombrar en todas las notas.
- Un enlace en una property es un enlace: cuenta para backlinks y grafo.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Properties y YAML](01-properties-y-yaml.md) | [Teoría — Tags](03-tags.md) → |

[↑ Semana 04](../README.md)
