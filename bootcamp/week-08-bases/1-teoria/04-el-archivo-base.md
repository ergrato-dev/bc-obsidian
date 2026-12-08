# El archivo .base

## YAML, no JSON

Un `.canvas` es JSON (semana 07). Un `.base` es **YAML**, el mismo formato del frontmatter de tus notas (semana 04): claves con dos puntos, sangría con **espacios** y listas con guiones. Puedes abrirlo con cualquier editor de texto, guardarlo en Git y leerlo desde la terminal.

Esta es una base completa:

```yaml
filters:
  and:
    - file.inFolder("domain")
formulas:
  aumento_max: aperture_mm * 2
  estado: 'if(status == "done", "✅ lista", "✏️ borrador")'
properties:
  formula.aumento_max:
    displayName: Aumento máximo
views:
  - type: table
    name: Todo
    order:
      - file.name
      - type
      - formula.estado
    sort:
      - property: created
        direction: DESC
    summaries:
      formula.aumento_max: Max
  - type: list
    name: Pendientes
    filters:
      and:
        - status != "done"
    order:
      - file.name
```

![Las cuatro secciones de un archivo .base: filters con el filtro global, formulas con las columnas calculadas, properties con los nombres visibles y views con una lista de vistas; cada vista tiene type, name, filters, order, sort, groupBy y summaries](../0-assets/03-anatomia-del-archivo-base.svg)

## Las secciones

| Clave | Qué guarda |
|---|---|
| `filters` | El filtro global (**All views**). Un texto o un objeto con `and`, `or` o `not` y una lista dentro |
| `formulas` | Una entrada por fórmula: nombre y expresión, siempre como texto |
| `properties` | Ajustes de cada columna; por ahora, `displayName`, el nombre que se ve en la cabecera |
| `summaries` | Resúmenes con fórmula propia, para usarlos en las vistas |
| `views` | La lista de vistas, en el orden del menú |

Cada vista de `views` lleva:

| Clave | Qué guarda |
|---|---|
| `type` | El layout: `table`, `cards`, `list`, `kanban`, `map` |
| `name` | El nombre de la vista; es el que va detrás de `#` en `![[Catálogo.base#Pendientes]]` |
| `filters` | Los filtros de **This view**, con la misma forma que los globales |
| `order` | Las columnas visibles, de izquierda a derecha |
| `sort` | Una lista de `property` y `direction` (`ASC` o `DESC`) |
| `groupBy` | Una `property` y una `direction` |
| `summaries` | Qué resumen lleva cada columna: `formula.aumento_max: Max` |
| `limit` | Cuántos resultados como máximo |

Fíjate en que las columnas se nombran igual en todas partes: `type` (de nota), `file.name` (de archivo), `formula.estado` (fórmula). `displayName` solo cambia la cabecera: en filtros y fórmulas se usa siempre el nombre real.

## Las comillas

Las fórmulas y los filtros son texto dentro de YAML, y YAML tiene sus propias reglas. Casi siempre puedes escribirlos sin comillas, como `aperture_mm * 2`. Hay que envolverlos en **comillas simples** cuando:

- Empiezan por comilla doble: `'"Nota: " + file.name'`. Sin las simples, YAML lee `"Nota: "` como el texto entero y lo que sigue es un error.
- Empiezan por `!`: `'!file.inFolder("templates")'`. Para YAML, `!` al principio marca un tipo especial y falla.
- Contienen `: ` (dos puntos y espacio) o ` #`, que YAML entiende como clave o comentario.

Cuando Obsidian guarda la base, pone las comillas que hagan falta. El problema aparece cuando escribes tú el archivo.

## Leerlo desde la terminal

`jq` solo lee JSON. En el laboratorio, `vaultcheck yaml` traduce un `.base` a JSON y `jq` hace el resto:

```bash
vaultcheck yaml maps/Catálogo.base | jq -r '.views[].name'
```

Si el YAML es inválido, `vaultcheck yaml` dice en qué línea y columna se rompe y sale con código 1. Es la misma comprobación que hace el autograding.

## Editarlo por fuera

Como con los canvas, **cierra la pestaña de la base en Obsidian antes de cambiar el archivo desde la terminal**: si Obsidian la tiene abierta, puede guardar su versión encima de la tuya. Después vuelve a abrirla y comprueba que se ve como esperabas.

Editar a mano tiene sentido cuando quieres copiar una vista entre bases, generar varias bases parecidas con un script o revisar en Git qué cambió (`git diff` muestra una línea por cada filtro o columna).

## Una base dentro de una nota

Un bloque de código `base` guarda la base dentro de la nota, sin archivo `.base`:

````markdown
```base
filters:
  and:
    - this.file.hasLink(file)
views:
  - type: table
    name: Enlazadas
    order:
      - file.name
      - status
```
````

Sirve para tablas que solo tienen sentido en esa nota, como este MOC que muestra las notas que enlaza. Si la misma tabla hace falta en dos sitios, mejor un `.base` y dos embeds: así la arreglas una sola vez.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Fórmulas y funciones](03-formulas-y-funciones.md) | [Índice de labs](../2-practicas/README.md) → |

[↑ Semana 08](../README.md)
