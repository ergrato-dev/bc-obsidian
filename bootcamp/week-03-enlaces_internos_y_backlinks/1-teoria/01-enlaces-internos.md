# Enlaces internos

## El enlace es la unidad de Obsidian

Una nota suelta es un archivo de texto. Una nota enlazada es parte de una **red**: desde ella llegas a otras y otras llegan a ella. Esa red es lo que Obsidian sabe recorrer (backlinks, grafo, búsquedas) y lo que un editor de texto no tiene.

## Sintaxis

| Escribes | Enlaza a | Se muestra |
|---|---|---|
| `[[Luna]]` | La nota `Luna.md`, esté en la carpeta que esté | Luna |
| `[[Luna\|nuestro satélite]]` | `Luna.md` | nuestro satélite |
| `[[objetos/Luna]]` | `objetos/Luna.md` (ruta desde la raíz del vault) | objetos/Luna |
| `[[luna-llena.png]]` | Un adjunto (para abrirlo, sin incrustar) | luna-llena.png |
| `[Luna](objetos/Luna.md)` | `objetos/Luna.md` con sintaxis Markdown estándar | Luna |

Dentro de una tabla, la `|` del texto visible se escapa: `[[Luna\|nuestro satélite]]`. Fuera de tablas se escribe `[[Luna|nuestro satélite]]`.

Al escribir `[[`, Obsidian abre un buscador de notas: escribe parte del nombre y pulsa `Enter`. Es la forma normal de enlazar: no tienes que recordar el nombre exacto.

## Cómo resuelve Obsidian un enlace

![Resolución de enlaces: un enlace sin ruta busca la nota por nombre en todo el vault; si hay dos notas con el mismo nombre, Obsidian elige la más cercana y conviene escribir la ruta](../0-assets/01-resolucion-de-enlaces.svg)

1. Si el enlace trae ruta (`[[objetos/Luna]]`), busca exactamente ese archivo.
2. Si no, busca una nota con ese **nombre** en cualquier carpeta. No distingue mayúsculas: `[[luna]]` encuentra `Luna.md`.
3. Si hay dos con el mismo nombre en carpetas distintas, elige una por cercanía y el resultado puede no ser el que querías. Por eso, al crear un enlace a un nombre repetido, Obsidian escribe la ruta por ti.

Consecuencia práctica: **mueve notas entre carpetas sin miedo**; los enlaces sin ruta siguen funcionando. Y evita nombres repetidos: un nombre único es un enlace corto.

## Enlaces a notas que no existen

Puedes enlazar una nota que todavía no escribiste: `[[Nebulosa del Cangrejo]]`. Se muestra con un tono más apagado. Al hacer clic, Obsidian **crea** la nota (en la carpeta de notas nuevas) y te lleva a ella.

Es una forma de trabajar: escribes la idea, enlazas los conceptos que aún no desarrollaste y los completas después. Un enlace sin nota no es un error mientras sepas que está pendiente; `vaultcheck broken-links` los lista todos para revisarlos.

## Renombrar sin romper

Con **Settings → Files and links → Automatically update internal links** activado, renombrar o mover una nota reescribe todos los enlaces que apuntan a ella, en todo el vault. Si lo desactivas, Obsidian pregunta cada vez. Renombrar desde fuera de Obsidian (terminal, explorador de archivos) **no** actualiza nada: los enlaces quedan rotos.

## Formato de los enlaces nuevos

Dos ajustes de **Files and links** deciden cómo escribe Obsidian los enlaces que crea por ti:

| Ajuste | Opciones | Clave en `app.json` |
|---|---|---|
| **Use [[Wikilinks]]** | Activado: `[[Luna]]`. Desactivado: `[Luna](Luna.md)` | `useMarkdownLinks` (`true` si está desactivado) |
| **New link format** | **Shortest path when possible**, **Relative path to file**, **Absolute path in vault** | `newLinkFormat`: `shortest`, `relative`, `absolute` |

Los wikilinks son más cortos y legibles. Los enlaces Markdown funcionan en cualquier visor (GitHub, sitios estáticos). En el bootcamp se usan wikilinks con ruta más corta (valores por defecto); en la semana 14 verás cómo publicar un vault con wikilinks.

## Ideas clave

- `[[Nombre]]` busca por nombre en todo el vault; con ruta, busca ese archivo.
- `|texto` cambia lo que se muestra, no el destino.
- Renombra siempre desde Obsidian para que actualice los enlaces.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Semana 03 — Enlaces internos y backlinks](../README.md) | [Teoría — Encabezados, bloques y alias](02-encabezados-bloques-y-alias.md) → |

[↑ Semana 03](../README.md)
