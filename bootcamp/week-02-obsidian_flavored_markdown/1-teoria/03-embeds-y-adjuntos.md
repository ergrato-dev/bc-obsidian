# Embeds y adjuntos

## Enlace frente a embed

Un **enlace interno** (`[[Luna]]`) es un puntero: para ver la otra nota hay que hacer clic. Un **embed** (`![[Luna]]`, con `!` delante) **muestra el contenido** de la otra nota dentro de la actual. En la semana 03 estudias los enlaces a fondo; aquí basta con saber que un embed es un enlace con `!`.

![Transclusión: la nota Plan de observación incrusta la sección Qué buscar de la nota Luna; si cambia Luna, cambia lo que se ve en el plan, porque el texto solo existe en un archivo](../0-assets/02-transclusion.svg)

A esto se le llama **transclusión**: el texto vive en un solo archivo y se muestra en varios sitios. Si editas el original, todas las notas que lo incrustan muestran el cambio. No hay copia que se desactualice.

## Qué puedes incrustar

| Escribes | Muestra |
|---|---|
| `![[Luna]]` | La nota entera |
| `![[Luna#Qué buscar]]` | Solo esa sección: desde el encabezado hasta el siguiente del mismo nivel o superior |
| `![[Luna#^crateres]]` | Solo un bloque (párrafo, elemento de lista) marcado con `^crateres` (semana 03) |
| `![[luna-llena.png]]` | Una imagen |
| `![[luna-llena.png\|300]]` | La imagen con 300 px de ancho. `\|300x200` fija ancho y alto |
| `![[carta.pdf]]` | Un visor de PDF |
| `![[carta.pdf#page=2]]` | El PDF abierto en la página 2 |
| `![[grabacion.mp3]]` / `![[video.mp4]]` | Un reproductor de audio o video |
| `![descripción](https://ejemplo.org/img.png)` | Una imagen de internet (sintaxis Markdown estándar) |

Dentro de una tabla, la barra de `|300` se escapa (`\|300`) para no partir la celda. Fuera de tablas se escribe `![[luna-llena.png|300]]`.

Para incrustar un archivo, su extensión tiene que aparecer en el enlace (`.png`, `.pdf`). Para una nota no hace falta `.md`.

## Adjuntos

Un **adjunto** es cualquier archivo que no es una nota: imágenes, PDF, audio. Llegan al vault de tres formas:

1. **Arrastrar** un archivo desde tu explorador de archivos a una nota abierta.
2. **Pegar** una imagen del portapapeles (`Ctrl+V` tras una captura de pantalla). Obsidian la guarda como `Pasted image 20261207153012.png`.
3. **Copiar** el archivo a la carpeta de adjuntos desde la terminal o el explorador, y escribir el embed a mano.

En los dos primeros casos Obsidian **copia** el archivo dentro del vault, a la carpeta definida en **Files and links → Default location for new attachments** (en tu proyecto, `attachments/`), y escribe el embed por ti. El original fuera del vault no se toca.

Formatos que Obsidian muestra: imágenes `png`, `jpg`, `gif`, `webp`, `svg`, `bmp`, `avif`; audio `mp3`, `wav`, `m4a`, `ogg`, `flac`, `webm`; video `mp4`, `webm`, `ogv`, `mov`, `mkv`; y `pdf`. Otros formatos se guardan, pero solo se pueden abrir con su programa.

## Nombres de adjuntos

`Pasted image 20261207153012.png` no dice nada. Renombra los adjuntos con nombres descriptivos en minúsculas y con guiones (`luna-cuarto-creciente.png`): con **Automatically update internal links** activado, Obsidian actualiza los embeds al renombrar.

## Cuándo usar embed y cuándo enlace

- **Embed** cuando el lector necesita ese contenido aquí para entender la nota (una definición, un diagrama, una tabla de datos).
- **Enlace** cuando es una referencia para quien quiera profundizar.
- No incrustes notas enteras largas: la nota que las recibe se vuelve ilegible. Incrusta la sección que hace falta.

## Ideas clave

- `![[...]]` muestra; `[[...]]` apunta.
- `#Encabezado` y `#^bloque` acotan lo que se incrusta.
- Los adjuntos se copian dentro del vault, a la carpeta configurada.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Callouts](02-callouts.md) | [Teoría — Footnotes, matemáticas, Mermaid y comentarios](04-footnotes-math-mermaid-comentarios.md) → |

[↑ Semana 02](../README.md)
