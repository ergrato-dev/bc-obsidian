# Lab 01 — Tu primer canvas

⏱ Duración estimada: ~90 min

## Objetivo

Crear un canvas en `maps/` con los cuatro tipos de tarjeta (texto, nota, media y web), moverte por él y comprobar en la terminal qué guarda el archivo `.canvas` de cada tarjeta.

## Contexto

- Tipos de tarjeta en la [teoría 01](../../1-teoria/01-canvas.md); formato del archivo en la [teoría 03](../../1-teoria/03-json-canvas.md).
- `starter/` es un vault pequeño de astronomía: Home, un MOC en `maps/`, seis notas en `domain/` y una imagen en `attachments/`.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-07-canvas_y_json_canvas/2-practicas/lab-01-primer-canvas
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-07-canvas_y_json_canvas/2-practicas/lab-01-primer-canvas/starter`).

2. **Comprobar que Canvas está activo.** **Settings → Core plugins → Canvas**: el interruptor debe estar encendido (viene así en un vault nuevo).

3. **Crear el canvas.** En **Files**, clic derecho sobre la carpeta `maps` → **New canvas**. Obsidian crea un archivo con un nombre como `Untitled.canvas` y lo abre. Clic derecho sobre él en **Files** → **Rename...** → `Primer lienzo` → `Enter`.
   ```bash
   ls starter/maps
   ```
   ```
   'Mapa del cielo.md'  'Primer lienzo.canvas'
   ```
   La extensión `.canvas` no se escribe al renombrar: Obsidian la conserva.

4. **Una tarjeta de texto.** Doble clic en un hueco del lienzo. Se crea una tarjeta y el cursor queda dentro. Escribe:
   ```markdown
   # Primer lienzo

   Qué se ve con cada instrumento.
   ```
   Clic fuera de la tarjeta (o `Escape`) para terminar de editar.
   ```bash
   jq -r '.nodes[] | .type' "starter/maps/Primer lienzo.canvas"
   ```
   ```
   text
   ```

5. **Tres tarjetas de nota.** Clic derecho en un hueco → **Add note from vault** → escribe `Luna` → `Enter`. Repite con **Júpiter** y **Telescopio refractor**. También puedes arrastrar una nota desde **Files** al lienzo.
   ```bash
   jq -r '.nodes[] | select(.type == "file") | .file' "starter/maps/Primer lienzo.canvas"
   ```
   ```
   domain/Luna.md
   domain/Júpiter.md
   domain/Telescopio refractor.md
   ```
   El canvas guarda la ruta completa con extensión, no el texto de la nota.

6. **Una tarjeta de media.** Clic derecho en un hueco → **Add media from vault** → `luna-llena.png`. Colócala junto a la tarjeta de **Luna**.

7. **Una tarjeta web.** Clic derecho en un hueco → **Add web page** → escribe `https://jsoncanvas.org` → **Save**. La tarjeta carga la página dentro del lienzo.
   ```bash
   jq -r '.nodes[] | .type' "starter/maps/Primer lienzo.canvas" | sort | uniq -c
   jq -r '.nodes[] | select(.type == "link") | .url' "starter/maps/Primer lienzo.canvas"
   ```
   ```
         4 file
         1 link
         1 text
   https://jsoncanvas.org
   ```
   La imagen cuenta como `file`: para JSON Canvas una nota y una imagen son lo mismo, una ruta del vault.

8. **Lo que guarda cada tarjeta.**
   ```bash
   jq -r '.nodes[] | select(.type == "text") | .text' "starter/maps/Primer lienzo.canvas"
   ```
   ```
   # Primer lienzo

   Qué se ve con cada instrumento.
   ```
   El texto de la tarjeta de texto vive **dentro** del `.canvas`. Ninguna nota del vault lo contiene.

9. **Editar una nota desde el canvas.** Doble clic dentro de la tarjeta de **Luna** y añade al final esta frase:
   ```markdown
   La miré por primera vez en el canvas.
   ```
   Clic fuera de la tarjeta.
   ```bash
   tail -n 1 starter/domain/Luna.md
   ```
   ```
   La miré por primera vez en el canvas.
   ```
   La tarjeta de nota es una ventana a la nota real: lo que escribes en ella cambia `domain/Luna.md`. Borra la frase (en la tarjeta o en la nota, da igual) y comprueba que `tail -n 1` vuelve a la frase original.

10. **Mover y redimensionar.** Mira la posición actual de la tarjeta de Júpiter:
    ```bash
    jq -c '.nodes[] | select(.file == "domain/Júpiter.md") | {x, y, width, height}' "starter/maps/Primer lienzo.canvas"
    ```
    Algo como:
    ```
    {"x":-120,"y":80,"width":400,"height":400}
    ```
    Arrástrala a la derecha y estírala desde su borde inferior. Repite el comando: cambian `x` y `height`. Obsidian guarda el archivo con cada movimiento.

11. **Moverte por el lienzo.** Practica hasta hacerlo sin pensar:
    - `Shift+1`: **Zoom to fit**, todo el lienzo a la vista.
    - `Space` + arrastrar: desplazarte.
    - `Ctrl` (`Cmd` en macOS) + rueda del ratón: zoom.
    - Selecciona dos tarjetas con `Shift` + clic → `Shift+2`: **Zoom to selection**.

12. **Ordenar.** Coloca las tarjetas así: el título arriba, el **Telescopio refractor** a la izquierda, **Luna** y **Júpiter** a su derecha, la imagen junto a **Luna** y la web abajo. Selecciona **Luna** y **Júpiter** → **Align** en la barra de selección → **Align left**.
    ```bash
    jq -r '.nodes[] | select(.type == "file" and (.file | startswith("domain/"))) | "\(.x) \(.file)"' "starter/maps/Primer lienzo.canvas"
    ```
    Algo como:
    ```
    420 domain/Luna.md
    420 domain/Júpiter.md
    -80 domain/Telescopio refractor.md
    ```
    **Luna** y **Júpiter** comparten `x`: están alineadas a la izquierda.

## Criterios de éxito

- [ ] `maps/Primer lienzo.canvas` existe (paso 3).
- [ ] Tiene 1 tarjeta de texto, 4 de archivo (tres notas y una imagen) y 1 web (pasos 4 a 7).
- [ ] `domain/Luna.md` termina como empezó (paso 9).
- [ ] **Luna** y **Júpiter** tienen la misma `x` (paso 12).
- [ ] Puedes explicar qué guarda el `.canvas` de una tarjeta de texto y qué de una de nota (pasos 5 y 8).

## Reto extra

`Ctrl+P` → **Canvas: Export as image** → **Full canvas** → **Save**, y guarda el PNG fuera del vault. Después mueve una tarjeta y vuelve a mirar el PNG: ¿por qué la imagen no cambió y el canvas sí?

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Índice de labs](../README.md) | [Lab 02 — Conexiones, grupos y color](../lab-02-conexiones-y-grupos/README.md) → |

[↑ Semana 07](../../README.md)
