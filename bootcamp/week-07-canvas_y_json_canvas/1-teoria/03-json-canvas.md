# El formato JSON Canvas

## Un formato abierto

Obsidian guarda cada canvas en **JSON Canvas**, un formato abierto (licencia MIT, especificación 1.0 en jsoncanvas.org). Cualquier programa puede leer y escribir tus lienzos sin Obsidian: otra app, un script tuyo o `jq`.

## La forma del archivo

Un `.canvas` es un objeto con dos listas: `nodes` (las tarjetas y los grupos) y `edges` (las conexiones). Las dos son opcionales: `{}` es un canvas vacío válido.

~~~json
{
  "nodes": [
    {"id": "inst", "type": "group", "label": "Instrumentos",
     "x": -40, "y": -40, "width": 340, "height": 200, "color": "2"},
    {"id": "refractor", "type": "file", "file": "domain/Telescopio refractor.md",
     "x": 0, "y": 0, "width": 260, "height": 120},
    {"id": "jupiter", "type": "file", "file": "domain/Júpiter.md",
     "x": 400, "y": 0, "width": 260, "height": 120},
    {"id": "nota", "type": "text", "text": "Las flechas se leen **permite ver**.",
     "x": 400, "y": 160, "width": 260, "height": 80}
  ],
  "edges": [
    {"id": "e1", "fromNode": "refractor", "fromSide": "right",
     "toNode": "jupiter", "toSide": "left", "label": "bandas de nubes"}
  ]
}
~~~

## Nodes

Todo nodo lleva estos campos:

| Campo | Obligatorio | Qué es |
|---|---|---|
| `id` | Sí | Texto único dentro del archivo. Obsidian genera 16 caracteres hexadecimales; a mano vale cualquier texto |
| `type` | Sí | `text`, `file`, `link` o `group` |
| `x`, `y` | Sí | Esquina superior izquierda, en píxeles (enteros) |
| `width`, `height` | Sí | Tamaño en píxeles |
| `color` | No | `"1"` a `"6"` o un hexadecimal como `"#a882ff"` |

Y cada tipo añade lo suyo:

| `type` | Campos propios |
|---|---|
| `text` | `text` (obligatorio): Markdown |
| `file` | `file` (obligatorio): ruta desde la raíz del vault. `subpath` (opcional): `#Encabezado` o `#^bloque` |
| `link` | `url` (obligatorio) |
| `group` | `label`, `background` (ruta de una imagen) y `backgroundStyle` (`cover`, `ratio` o `repeat`), todos opcionales |

La ruta de `file` es completa y con extensión: `domain/Luna.md`, nunca `Luna`. No hay búsqueda por nombre como en un `[[enlace]]`: si la ruta no existe, la tarjeta sale vacía con un aviso.

## Coordenadas

![Las coordenadas de una tarjeta: x e y marcan la esquina superior izquierda, width y height su tamaño, y cada lado tiene nombre; una conexión sale del lado right de una tarjeta y llega al lado left de otra](../0-assets/02-coordenadas-y-lados.svg)

`x` crece hacia la derecha e `y` **hacia abajo**, como en una pantalla; las dos pueden ser negativas. Mover una tarjeta 400 píxeles a la derecha es sumar 400 a su `x`.

Un grupo no guarda qué tarjetas contiene: una tarjeta está dentro si su rectángulo cabe en el del grupo. En el ejemplo, `refractor` (de `x` 0 a 260, de `y` 0 a 120) cabe en `inst` (de `x` −40 a 300, de `y` −40 a 160); `jupiter` no.

## Orden de la lista

El orden de `nodes` es el orden de apilado: el primero se dibuja debajo de todos y el último encima. Por eso los grupos suelen ir al principio, como fondo de sus tarjetas. Al seleccionar una tarjeta, Obsidian la pasa al frente.

## Edges

| Campo | Obligatorio | Qué es |
|---|---|---|
| `id` | Sí | Único en el archivo, también frente a los ids de los nodos |
| `fromNode`, `toNode` | Sí | `id` de los nodos que une |
| `fromSide`, `toSide` | No | `top`, `right`, `bottom` o `left` |
| `fromEnd` | No | `none` (por defecto) o `arrow` |
| `toEnd` | No | `arrow` (por defecto) o `none` |
| `color`, `label` | No | Como en los nodos; `label` es la etiqueta |

**Line direction** (teoría 02) solo cambia los extremos: **Nondirectional** pone `"toEnd": "none"` y **Bidirectional**, `"fromEnd": "arrow"`.

Una conexión depende de dos `id`. Si un `fromNode` o `toNode` no existe en `nodes`, la conexión no se dibuja, y Obsidian no avisa.

## Leer un canvas con jq

En un lienzo grande, `cat` sirve de poco; `jq` lo resume:

~~~bash
jq '.nodes | length' "maps/Cielo.canvas"                  # cuántas tarjetas y grupos
jq -r '.nodes[] | .type' "maps/Cielo.canvas" | sort | uniq -c   # cuántas de cada tipo
jq -r '.nodes[] | select(.type == "file") | .file' "maps/Cielo.canvas"   # qué notas muestra
jq -r '.edges[] | .label // "(sin etiqueta)"' "maps/Cielo.canvas"       # etiquetas
~~~

`select(...)` filtra y `//` da un valor por defecto cuando el campo falta.

## Ideas clave

- Un `.canvas` es un objeto con `nodes` y `edges`; todo nodo tiene `id`, `type`, `x`, `y`, `width` y `height`.
- `file` guarda la ruta completa con extensión; sin búsqueda por nombre.
- `y` crece hacia abajo; un grupo contiene lo que cae dentro de su rectángulo; el orden de `nodes` es el apilado.
- Una conexión depende de dos `id`: si uno falta, desaparece sin aviso.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Conexiones, grupos y color](02-conexiones-grupos-y-color.md) | [Teoría — El canvas dentro del vault](04-canvas-en-el-vault.md) → |

[↑ Semana 07](../README.md)
