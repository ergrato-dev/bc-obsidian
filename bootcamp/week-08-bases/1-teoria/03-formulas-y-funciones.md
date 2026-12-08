# Fórmulas y funciones

## Columnas que calculas tú

Las properties de tus notas no siempre responden la pregunta. Una nota guarda `aperture_mm: 80`, pero lo que quieres ver es el aumento máximo útil de ese telescopio (unas dos veces la apertura en milímetros). Una **fórmula** es una columna calculada: Obsidian evalúa una expresión en cada fila y muestra el resultado.

Para crearla: **Properties** → **Add formula** → escribe un nombre y la expresión en el campo **Formula**. El editor completa nombres de properties y funciones mientras escribes, y muestra una marca verde cuando la fórmula es válida. Después la usas como cualquier columna: la muestras, ordenas por ella o la pones en un filtro.

La fórmula no cambia tus notas. Se calcula al mostrar la base y vive solo en el archivo `.base`.

## Tres clases de properties

Dentro de una fórmula o de un filtro puedes leer tres clases de valores:

| Clase | Cómo se escribe | Ejemplos |
|---|---|---|
| Property de nota (frontmatter) | `status` o `note.status` | `type`, `created`, `aperture_mm` |
| Property de archivo (las tiene todo archivo) | `file.` + nombre | `file.name`, `file.folder`, `file.mtime`, `file.links`, `file.tags` |
| Otra fórmula de la misma base | `formula.` + nombre | `formula.aumento_max` |

Sin prefijo, Obsidian entiende que es una property de nota. Las de archivo existen también para imágenes y PDF, que no tienen frontmatter.

## Operadores

| Clase | Operadores | Ejemplo |
|---|---|---|
| Aritméticos | `+ - * / %` y paréntesis | `aperture_mm * 2` |
| Comparación | `== != > < >= <=` | `status != "done"` |
| Lógicos | `&&` (y), `\|\|` (o), `!` (no) | `type == "object" && magnitude < 0` |

El texto literal va **entre comillas**: `status == "done"` compara con la palabra *done*. Sin comillas, `status == done` compara con una property llamada `done`, que no existe, y la condición nunca se cumple. Es el error más común en filtros (lab 04).

El `+` también une textos: `file.name + " (" + type + ")"` da `Luna (object)`.

## Funciones

Algunas funciones son **globales** y se llaman solas; otras son **métodos** de un valor y se escriben detrás de un punto. Las más útiles para empezar:

| Función | Devuelve | Ejemplo |
|---|---|---|
| `if(condición, sí, no)` | Un valor u otro | `if(status == "done", "✅", "✏️")` |
| `today()`, `now()` | La fecha de hoy, con o sin hora | `created < today() - "30d"` |
| `fecha.format("…")` | La fecha como texto | `created.format("YYYY-MM")` |
| `fecha.relative()` | Hace cuánto | `file.mtime.relative()` → `3 days ago` |
| `lista.length` | Cuántos elementos | `file.links.length` |
| `lista.contains(x)` | Si la lista incluye x | `tags.contains("topic/deep-sky")` |
| `texto.lower()`, `texto.contains(x)` | Texto en minúsculas; si incluye x | `file.name.lower().contains("luna")` |
| `número.round()`, `número.toFixed(n)` | Número redondeado; con n decimales | `(aperture_mm / 25.4).toFixed(1)` |
| `file.inFolder("carpeta")` | Si el archivo está en esa carpeta | Filtro global de `domain/` |
| `file.hasTag("tag")` | Si tiene ese tag | `file.hasTag("topic/instruments")` |
| `file.hasLink(otro)` | Si enlaza a otro archivo | `file.hasLink(this.file)` |

La lista completa está en la página **Functions** de la ayuda (ver Recursos).

## Fechas y duraciones

A una fecha se le suma o se le resta una **duración** escrita como texto: `"7d"`, `"2 weeks"`, `"1M"` (mes), `"1y"`. Así, `file.mtime > now() - "1 week"` se cumple en los archivos editados esta semana.

Para eso la property tiene que ser `date` en `types.json`. Si `created` fuera texto, `created < today()` compararía letras, no fechas.

## Valores vacíos

Si una nota no tiene la property, el valor está vacío y casi cualquier operación con él da vacío: `aperture_mm * 2` sale en blanco en las notas que no son instrumentos. Las comparaciones con un valor vacío dan falso. Por eso una fórmula que reparte etiquetas debe preguntar antes por el tipo:

```text
if(type == "object", if(magnitude < 0, "muy brillante", "brillante"), "")
```

## `this`: la nota que mira la base

`this` es el archivo desde el que miras la base:

- Abierta en su pestaña: el propio `.base`.
- Embebida en una nota: **la nota que la embebe**.

Así, una misma base embebida en varios MOC muestra en cada uno algo distinto. Con el filtro `this.file.hasLink(file)`, cada MOC ve una tabla con las notas que él mismo enlaza, con sus properties al lado.

## Resúmenes con fórmula

Además de los resúmenes de la teoría 02, puedes escribir el tuyo: **Summarize…** → **Add summary**. Dentro, `values` es la lista de valores de la columna: `values.mean().round(1)` da la media con un decimal.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Vistas, filtros y orden](02-vistas-filtros-y-orden.md) | [Teoría — El archivo .base](04-el-archivo-base.md) → |

[↑ Semana 08](../README.md)
