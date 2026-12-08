# Canvas: un lienzo de tarjetas

## Pensar en dos dimensiones

Hasta ahora todo tu vault es texto en línea: una nota se lee de arriba abajo, y un MOC (semana 05) ordena notas en una lista con una frase para cada una. Hay preguntas que una lista responde mal. ¿Qué instrumento muestra cada objeto? ¿Qué ideas dependen de cuál? Esas preguntas piden **posición**: cosas cerca de otras, en bloques, con flechas entre ellas.

**Canvas** es el core plugin que da ese espacio: un lienzo infinito donde colocas tarjetas, las mueves, las agrupas y las unes con líneas. Viene activado en un vault nuevo (**Settings → Core plugins → Canvas**).

Cada lienzo es un archivo con extensión `.canvas`. No es una nota: no tiene frontmatter ni Markdown, sino JSON en un formato abierto llamado **JSON Canvas** (teoría 03). Lo creas así:

- Clic derecho sobre una carpeta en **Files** → **New canvas**. Queda en esa carpeta.
- `Ctrl+P` (`Cmd+P` en macOS) → **Canvas: Create new canvas**. Queda en la carpeta de la nota activa.

En `knowledge-vault`, los canvas viven en `maps/`, junto a los MOC: los dos son mapas del dominio.

## Cuatro tipos de tarjeta

![Un canvas con las cuatro clases de tarjeta: una de texto, dos que muestran notas del vault, una con una imagen de attachments y otra con una página web, más un grupo con nombre y conexiones con etiqueta](../0-assets/01-anatomia-de-un-canvas.svg)

| Tarjeta | Cómo se añade | Qué guarda el `.canvas` |
|---|---|---|
| **Texto** | Doble clic en un hueco, o clic derecho → **Add card** | El texto entero, en Markdown |
| **Nota** | Clic derecho → **Add note from vault**, o arrastrar desde **Files** | Solo la ruta: `domain/Luna.md` |
| **Media** | Clic derecho → **Add media from vault** | Solo la ruta: `attachments/luna-llena.png` |
| **Web** | Clic derecho → **Add web page** | Solo la URL |

La diferencia que más importa es entre las dos primeras:

- Una **tarjeta de texto** vive dentro del `.canvas`. Puedes escribir Markdown y `[[enlaces]]`, pero no es una nota: no tiene properties, no sale en búsquedas por carpeta y **no aparece en los backlinks** de lo que enlaza.
- Una **tarjeta de nota** es una ventana a un archivo del vault. Si haces doble clic y escribes en ella, editas la nota de verdad, la misma que abres desde **Files**. El canvas solo guarda dónde está.

Una tarjeta de texto sirve para títulos, leyendas y borradores; si crece, **Convert to file...** la convierte en nota (teoría 04).

Una tarjeta de nota muestra la nota entera. Para enseñar solo un trozo, clic derecho → **Narrow to heading...** o **Narrow to block...**.

## Moverse por el lienzo

| Acción | Cómo |
|---|---|
| Desplazarte | `Space` + arrastrar, o la rueda del ratón (`Shift` + rueda en horizontal) |
| Zoom | `Ctrl` (`Cmd` en macOS) + rueda, o los botones arriba a la derecha |
| Ver todo | `Shift+1` (**Zoom to fit**) |
| Seleccionar varias | Arrastrar un recuadro en un hueco, o `Shift` + clic |
| Mover o redimensionar | Arrastrar la tarjeta o uno de sus bordes |
| Deshacer | `Ctrl+Z` (`Cmd+Z` en macOS) |

Cada movimiento cambia unas coordenadas en el `.canvas`, y Obsidian guarda el archivo al momento. Lo compruebas desde la terminal con `jq`, igual que los JSON de `.obsidian/`.

## Canvas, MOC y grafo

Ya conoces otras dos formas de ver el vault. No compiten: responden preguntas distintas.

| | MOC (semana 05) | Graph view (semana 03) | Canvas |
|---|---|---|---|
| Quién decide la forma | Tú, en una lista | Obsidian, con todos los enlaces | Tú, en el espacio |
| Qué dice de cada relación | Una frase | Solo que existe | Una flecha con etiqueta |
| Qué entra | Lo que eliges | Todo el vault | Lo que eliges |
| Para qué sirve mejor | Leer un tema en orden | Descubrir conexiones que no buscabas | Explicar una estructura de un vistazo |

Un canvas no sustituye a los enlaces de las notas: si Júpiter se ve con el telescopio, la nota **Júpiter** debe decirlo con un `[[enlace]]` dentro de una frase. El canvas resume y ordena lo que las notas ya dicen.

## Ideas clave

- Un canvas es un archivo `.canvas` en JSON, no una nota; en este vault vive en `maps/`.
- Las tarjetas de nota y de media guardan solo una ruta; las de texto guardan su texto y no cuentan como nota.
- Editar una tarjeta de nota edita la nota real.
- MOC, grafo y canvas responden preguntas distintas; el canvas no sustituye los enlaces dentro de las notas.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Semana 07 — Canvas y JSON Canvas](../README.md) | [Teoría — Conexiones, grupos y color](02-conexiones-grupos-y-color.md) → |

[↑ Semana 07](../README.md)
