# Dataview y su lenguaje de consultas

## Qué hace Dataview

Dataview lee todas las notas del vault, guarda sus datos en un **índice** en memoria y responde preguntas sobre ellas. Las preguntas se escriben en **DQL** (Dataview Query Language) dentro de la propia nota, y la respuesta se dibuja en su lugar: una lista, una tabla o una lista de tareas.

![Frontmatter, campos inline y campos implícitos file.* alimentan el índice de Dataview, que leen los bloques dataview y las consultas inline; el resultado solo se dibuja](../0-assets/02-indice-de-dataview.svg)

Dataview reconoce tres fuentes de datos en cada nota (Dataview la llama **página**):

- **Frontmatter**: tus properties de la semana 04 (`type`, `status`, `created`).
- **Campos inline**: datos escritos en el cuerpo con doble dos puntos, `seeing:: 4` (teoría 04).
- **Campos implícitos**: los que Dataview calcula solo, bajo `file.`.

| Campo implícito | Qué contiene |
|---|---|
| `file.name` | Nombre sin `.md` |
| `file.link` | Enlace a la nota |
| `file.folder`, `file.path` | Carpeta y ruta |
| `file.ctime`, `file.mtime` | Fecha de creación y de última modificación del archivo |
| `file.day` | Fecha sacada del nombre (`2026-12-01`), si la tiene |
| `file.tags` | Tags, con `#` y con sus padres (`#topic`, `#topic/solar-system`) |
| `file.inlinks`, `file.outlinks` | Enlaces de entrada y de salida |
| `file.tasks` | Tareas de la nota |

`file.ctime` es la fecha del archivo en tu disco: cambia al copiar el vault. Para saber cuándo escribiste una nota, `created` del frontmatter es más fiable.

## El bloque `dataview`

Una consulta es un bloque de código cuyo lenguaje es `dataview`:

~~~markdown
```dataview
LIST
FROM "domain"
```
~~~

En **Reading view** y en **Live Preview** (con el cursor fuera del bloque) ves el resultado; en **Source mode**, el texto. Si Dataview está apagado, ves el bloque como código: la consulta es texto y nunca se pierde.

## Los cuatro tipos de consulta

La primera palabra dice qué dibuja Dataview:

| Tipo | Dibuja | Ejemplo |
|---|---|---|
| `LIST` | Lista de enlaces a notas | `LIST FROM "domain"` |
| `TABLE` | Tabla: una fila por nota y las columnas que pidas | `TABLE type, status FROM "domain"` |
| `TASK` | Las tareas (`- [ ]`) de las notas, marcables | `TASK FROM "journal"` |
| `CALENDAR` | Un calendario con un punto por nota | `CALENDAR created FROM "domain"` |

`LIST` admite una expresión que se escribe junto a cada enlace: `LIST status` da `Luna: done`. `TABLE` pone siempre una primera columna **File** con el enlace; `TABLE WITHOUT ID` la quita. Con `AS` cambias el título de una columna: `TABLE created AS "Creada"`.

## Estructura de una consulta

Después del tipo vienen los **comandos**, uno por línea por costumbre (DQL no lo exige):

~~~markdown
```dataview
TABLE type, status, created
FROM "domain"
WHERE status != "done"
SORT created DESC
LIMIT 5
```
~~~

- `FROM` elige de dónde salen las páginas: una carpeta, un tag o los enlaces de una nota (teoría 03). Solo uno, justo después del tipo.
- `WHERE`, `SORT`, `GROUP BY`, `FLATTEN` y `LIMIT` se aplican en el orden en que los escribes, y se pueden repetir.

Las palabras clave admiten minúsculas (`table`, `from`), pero en mayúsculas se distinguen de un vistazo de tus campos.

## Dos diferencias con Bases

Si vienes de la semana 08, cuidado con dos detalles:

- **Igualdad con un solo `=`**: Dataview escribe `status = "draft"`; Bases, `status == "draft"`. `!=`, `<`, `>`, `<=` y `>=` son iguales.
- **Solo lectura**: una tabla de Dataview no edita celdas. Para cambiar un `status`, abres la nota. La excepción son las tareas: marcar una casilla en un resultado `TASK` la marca en la nota original.

Una tercera diferencia afecta al vault entero: **los enlaces de un resultado no son enlaces de verdad**. Están dibujados; no aparecen en los backlinks ni en el graph, y `vaultcheck broken-links` no los ve, porque están dentro de un bloque de código.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Community plugins: código de otros en tu vault](01-community-plugins.md) | [Teoría — Fuentes, filtros y grupos](03-fuentes-filtros-y-grupos.md) → |

[↑ Semana 09](../README.md)
