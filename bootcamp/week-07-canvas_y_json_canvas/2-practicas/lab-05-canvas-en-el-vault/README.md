# Lab 05 — El canvas dentro del vault

⏱ Duración estimada: ~90 min

## Objetivo

Integrar un canvas con el resto del vault: enlazarlo e incrustarlo desde Home, ver qué pasa con sus rutas al renombrar notas dentro y fuera de Obsidian, y convertir una tarjeta de texto en una nota con properties que sí cuenta en los backlinks.

## Contexto

- Todo lo de este lab está en la [teoría 04](../../1-teoria/04-canvas-en-el-vault.md).
- `starter/maps/Cielo de invierno.canvas` muestra cuatro notas del dominio, un título y una tarjeta de texto amarilla con una idea: la adaptación del ojo a la oscuridad. Esa idea solo existe dentro del canvas.
- **Automatically update internal links** está activado (`alwaysUpdateLinks` en `starter/.obsidian/app.json`), y las notas nuevas van a `inbox/`.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-07-canvas_y_json_canvas/2-practicas/lab-05-canvas-en-el-vault
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-07-canvas_y_json_canvas/2-practicas/lab-05-canvas-en-el-vault/starter`).

2. **Abrir el canvas.** En **Files**, clic en `maps/Cielo de invierno.canvas` y `Shift+1`.
   ```bash
   jq -r '.nodes[] | select(.type == "file") | .file' "starter/maps/Cielo de invierno.canvas"
   ```
   ```
   domain/Luna.md
   domain/Pléyades.md
   domain/Júpiter.md
   domain/Saturno.md
   ```

3. **Enlazar e incrustar desde Home.** Abre **Home** y añade al final:
   ```markdown
   ## Mapa visual

   - [[Cielo de invierno.canvas]]: qué mirar en las noches largas.

   ![[Cielo de invierno.canvas]]
   ```
   En **Reading view** (`Ctrl+E`, `Cmd+E` en macOS), el embed muestra el lienzo dentro de la nota y el enlace lo abre en una pestaña. La extensión `.canvas` va escrita: sin ella, Obsidian buscaría una nota `Cielo de invierno.md`.
   ```bash
   vaultcheck links starter Home | grep canvas
   ```
   ```
   maps/Cielo de invierno.canvas
   maps/Cielo de invierno.canvas
   ```
   Dos líneas: el enlace y el embed.

4. **Renombrar desde Obsidian.** En **Files**, clic derecho sobre `domain/Saturno.md` → **Rename...** → `Saturno y sus anillos` → `Enter`.
   ```bash
   jq -r '.nodes[] | select(.type == "file") | .file' "starter/maps/Cielo de invierno.canvas" | grep Saturno
   vaultcheck broken-links starter
   ```
   ```
   domain/Saturno y sus anillos.md
   sin enlaces rotos
   ```
   Obsidian actualizó la ruta en el `.canvas` y los `[[enlaces]]` de las notas. Vuelve a renombrarla a `Saturno` y repite el primer comando: `domain/Saturno.md`.

5. **Renombrar por fuera.** En la terminal del laboratorio, quita la tilde a Júpiter:
   ```bash
   mv "starter/domain/Júpiter.md" "starter/domain/Jupiter.md"
   jq -r '.nodes[] | select(.type == "file") | .file' "starter/maps/Cielo de invierno.canvas" | while IFS= read -r f; do test -e "starter/$f" || echo "no existe: $f"; done
   vaultcheck broken-links starter
   ```
   ```
   no existe: domain/Júpiter.md
   Home.md -> Júpiter
   domain/Binoculares 10x50.md -> Júpiter
   domain/Telescopio refractor.md -> Júpiter
   maps/Mapa del cielo.md -> Júpiter
   ```
   Mira el canvas en Obsidian: la tarjeta de Júpiter está vacía, con un aviso de archivo no encontrado. Obsidian vio desaparecer una nota y aparecer otra; no sabe que son la misma. Deshazlo:
   ```bash
   mv "starter/domain/Jupiter.md" "starter/domain/Júpiter.md"
   jq -r '.nodes[] | select(.type == "file") | .file' "starter/maps/Cielo de invierno.canvas" | while IFS= read -r f; do test -e "starter/$f" || echo "no existe: $f"; done
   ```
   (sin salida)

   La tarjeta vuelve a mostrar la nota.

6. **Una idea que no cuenta.** Abre **Pléyades** y mira sus backlinks: `Ctrl+P` (`Cmd+P` en macOS) → **Backlinks: Show backlinks**.
   ```bash
   vaultcheck backlinks starter Pléyades
   ```
   ```
   Home.md
   maps/Mapa del cielo.md
   ```
   La tarjeta amarilla del canvas enlaza `[[Pléyades]]` y explica por qué se pierden sus estrellas débiles, pero no aparece en ningún lado: las tarjetas de texto no dan backlinks. Esa idea merece ser una nota.

7. **Convert to file.** En el canvas, clic derecho sobre la tarjeta amarilla → **Convert to file...** → escribe `Adaptación a la oscuridad` → **Save**.
   ```bash
   find starter -name 'Adaptación*'
   jq -r '.nodes[] | select((.file // "") | contains("Adaptación")) | "\(.type) \(.file)"' "starter/maps/Cielo de invierno.canvas"
   ```
   Algo como:
   ```
   starter/inbox/Adaptación a la oscuridad.md
   file inbox/Adaptación a la oscuridad.md
   ```
   La carpeta puede variar según tu versión de Obsidian. La tarjeta ya no es `text`: es `file`, y el texto vive ahora en una nota.

8. **Darle properties.** Abre la nota nueva (doble clic en la tarjeta o desde **Files**), cambia a **Source mode** (`Ctrl+P` → **Toggle Live Preview/Source mode**) y escribe al principio, antes del texto:
   ```markdown
   ---
   type: concept
   status: draft
   created: 2026-12-08
   tags:
     - topic/planning
   ---
   # Adaptación a la oscuridad

   ```
   Usa la fecha de hoy en `created`.

9. **Llevarla al dominio.** En **Files**, clic derecho sobre la nota → **Move file to...** → `domain`.
   ```bash
   jq -r '.nodes[] | select((.file // "") | contains("Adaptación")) | .file' "starter/maps/Cielo de invierno.canvas"
   vaultcheck require-props starter --keys type,status,created --folder domain
   vaultcheck backlinks starter Pléyades
   ```
   ```
   domain/Adaptación a la oscuridad.md
   todas las notas tienen type, status, created
   Home.md
   domain/Adaptación a la oscuridad.md
   maps/Mapa del cielo.md
   ```
   El canvas siguió a la nota al moverla, y ahora **Pléyades** sabe que esta idea la menciona.

10. **Canvas o MOC.** Abre **Home** en **Reading view**. Tienes las dos formas de mapa una debajo de otra: **Mapa del cielo** (lista con frases) y **Cielo de invierno** (lienzo). Escribe en una frase, bajo el embed, qué pregunta responde mejor cada uno.

## Criterios de éxito

- [ ] Home enlaza e incrusta `maps/Cielo de invierno.canvas` (paso 3).
- [ ] Todas las rutas del canvas existen y no hay enlaces rotos (pasos 4 y 5).
- [ ] `domain/Adaptación a la oscuridad.md` existe, tiene `type`, `status` y `created`, y la tarjeta del canvas apunta a ella (pasos 7 a 9).
- [ ] **Pléyades** tiene a **Adaptación a la oscuridad** en sus backlinks (paso 9).

## Reto extra

Añade al canvas una tarjeta de texto con una pregunta que aún no sabes responder sobre el cielo de invierno, en rojo. Una pregunta abierta es un buen uso de una tarjeta de texto: cuando tengas la respuesta, **Convert to file...**.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 04 — Depurar un canvas roto](../lab-04-canvas-roto/README.md) | [Proyecto — Mapa del dominio en un canvas](../../3-proyecto/README.md) → |

[↑ Semana 07](../../README.md)
