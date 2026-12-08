# Inbox y adjuntos

## Capturar y procesar son dos momentos

Cuando aparece una idea, decidir dónde va, qué properties lleva y con qué enlazarla interrumpe lo que estabas haciendo. Por eso se separan:

1. **Capturar**: escribir rápido en `inbox/`, sin pensar en la estructura. En la semana 01 configuraste **Default location for new notes** en `inbox/`: `Ctrl+N` ya captura ahí.
2. **Procesar** (la O de CODE, teoría 04): más tarde, con calma, decidir qué hacer con cada nota del inbox.

![Flujo del inbox: cada nota capturada se borra si no sirve, se funde con una nota existente si repite algo, o se convierte en nota del dominio con properties, enlaces y un lugar en un MOC](../0-assets/04-flujo-del-inbox.svg)

## Procesar una nota del inbox

Para cada nota, una de tres decisiones:

| Decisión | Cuándo | Cómo en Obsidian |
|---|---|---|
| **Borrar** | Ya no sirve, o era un recordatorio cumplido | Clic derecho → **Delete** (va a `.trash/`) |
| **Fundir** | Repite o amplía una nota que ya existe | **Note composer: Merge current file with another file** |
| **Convertir** | Es una idea nueva del dominio | Reescribirla, moverla a `domain/`, properties, enlaces y MOC |

"Convertir" no es solo mover: una nota que llega a `domain/` cumple las reglas del vault (properties, al menos dos enlaces, está en un MOC).

Ritmo: procesa el inbox **a menudo** (al final del día o de la semana). Un inbox con 200 notas ya no es un inbox, es un segundo vault desordenado.

## Note composer

Core plugin para dividir y unir notas:

| Comando | Qué hace |
|---|---|
| **Note composer: Merge current file with another file** | Añade el contenido de la nota activa al final de otra y borra la activa. Los enlaces a la nota borrada pasan a apuntar a la otra |
| **Note composer: Extract current selection** | Mueve el texto seleccionado a una nota nueva y deja en su lugar un enlace (o un embed) |

Extraer es la herramienta para hacer notas atómicas: seleccionas una sección que trata otra idea y la conviertes en su propia nota.

En **Settings → Note composer** eliges qué queda en el sitio del texto extraído (**Text after extraction**: enlace, embed o nada).

## Adjuntos

Las imágenes y PDF se guardan donde diga **Settings → Files and links → Default location for new attachments**. En `knowledge-vault` es `attachments/` (semana 01). Consejos:

- **Nombres descriptivos**: `jupiter-lunas-galileanas.png`, no `Pasted image 20261207213001.png`. Renómbralos desde Obsidian (clic derecho → **Rename...**) para que se actualicen los embeds.
- **Un adjunto sin embed es basura**: si ninguna nota lo usa, bórralo.
- **Peso**: las fotos del teléfono pesan varios MB. En un vault versionado con Git (semana 13), cada imagen se guarda para siempre en el historial.

Encontrar adjuntos que ninguna nota usa, desde la terminal:

~~~bash
for f in attachments/*; do grep -rqF "$(basename "$f")" --include=*.md . || echo "sin uso: $f"; done
~~~

## Ideas clave

- Captura en `inbox/` sin pensar; procesa después con tres decisiones: borrar, fundir, convertir.
- Note composer extrae y funde notas manteniendo los enlaces.
- Adjuntos en `attachments/`, con nombre descriptivo y siempre usados por alguna nota.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Second Brain: CODE y PARA](04-second-brain-code-y-para.md) | [Índice de labs](../2-practicas/README.md) → |

[↑ Semana 05](../README.md)
