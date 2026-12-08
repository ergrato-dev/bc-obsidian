# Markdown básico

Markdown es una convención para dar formato con caracteres normales. Obsidian usa **CommonMark** y **GitHub Flavored Markdown** como base, y les añade extensiones propias: al conjunto lo llama **Obsidian Flavored Markdown**. Esta teoría cubre la base; las siguientes, las extensiones.

## Bloques

Un **bloque** es un trozo de texto separado de los demás por una **línea en blanco**. Párrafos, listas, encabezados y citas son bloques. La línea en blanco importa: dos líneas seguidas sin línea en blanco entre ellas forman un solo párrafo.

| Escribes | Obtienes |
|---|---|
| `# Título` … `###### Título` | Encabezados de nivel 1 a 6. El `#` va seguido de un espacio |
| Texto, línea en blanco, texto | Dos párrafos |
| `- elemento` o `* elemento` | Lista con viñetas |
| `1. elemento` | Lista numerada (Obsidian renumera al leer) |
| Dos espacios o `Tab` delante de `- ` | Elemento anidado dentro del anterior |
| `- [ ] tarea` / `- [x] tarea` | Tarea pendiente / hecha |
| `> texto` | Cita |
| `---` en una línea sola | Línea horizontal |

En Obsidian, un salto de línea simple dentro de un párrafo se muestra como salto de línea (**Settings → Editor → Strict line breaks** desactivado, por defecto). Otros visores de Markdown lo unen a la línea anterior: si tu nota se va a leer fuera de Obsidian, separa los párrafos con línea en blanco.

## Formato en línea

| Escribes | Obtienes |
|---|---|
| `**negrita**` | **negrita** |
| `*cursiva*` o `_cursiva_` | *cursiva* |
| `~~tachado~~` | ~~tachado~~ |
| `==resaltado==` | resaltado (extensión de Obsidian) |
| `` `código` `` | `código` |
| `[texto](https://ejemplo.org)` | enlace externo |
| `\*` | un asterisco literal: la barra invertida *escapa* la marca |

## Bloques de código

Tres comillas invertidas abren y cierran un bloque. Tras las de apertura va el **lenguaje**, que activa el resaltado de sintaxis:

~~~markdown
```bash
ls -la
```
~~~

Dentro de un bloque de código nada se interpreta: ni enlaces, ni tags, ni negritas. Por eso es el sitio para mostrar sintaxis sin que se aplique.

## Tablas

~~~markdown
| Objeto | Tipo | Magnitud |
|---|---|:--:|
| Sirio | Estrella | -1.46 |
| M45 | Cúmulo abierto | 1.6 |
~~~

- La segunda fila separa la cabecera del cuerpo; `:--:` centra la columna, `--:` la alinea a la derecha.
- Las columnas no tienen que quedar alineadas en el texto. Obsidian tiene un editor de tablas en Live Preview: clic derecho dentro de una tabla para añadir filas o columnas.
- Para escribir `|` dentro de una celda, escápala: `\|`.

## Lo que Markdown no hace

Markdown no tiene colores, tamaños de letra ni columnas. Obsidian no lo "arregla" con HTML: acepta algo de HTML, pero no se renderiza igual en todos los sitios y no se recomienda. Para dar estructura visual, Obsidian ofrece **callouts** (teoría 02); para cambiar el aspecto, **CSS snippets** (semana 12).

## Ideas clave

- La línea en blanco separa bloques. Sin ella, dos párrafos son uno.
- Las marcas se escriben con caracteres normales y se pueden escapar con `\`.
- Dentro de un bloque de código nada se interpreta.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Semana 02 — Obsidian Flavored Markdown](../README.md) | [Teoría — Callouts](02-callouts.md) → |

[↑ Semana 02](../README.md)
