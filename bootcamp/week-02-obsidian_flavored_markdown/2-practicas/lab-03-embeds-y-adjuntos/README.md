# Lab 03 — Embeds y adjuntos

⏱ Duración estimada: ~90 min

## Objetivo

Incrustar notas, secciones, imágenes y páginas de un PDF en una nota, y gestionar adjuntos sin romper sus embeds.

## Contexto

- Sintaxis de embeds y adjuntos en la [teoría 03](../../1-teoria/03-embeds-y-adjuntos.md).
- El vault `starter/` ya tiene `attachments/` configurada como carpeta de adjuntos y **Automatically update internal links** activado.
- `vaultcheck broken-links` (comando del laboratorio) lista los enlaces y embeds que no apuntan a nada; con `--strict` también revisa que existan los encabezados.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-02-obsidian_flavored_markdown/2-practicas/lab-03-embeds-y-adjuntos
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-02-obsidian_flavored_markdown/2-practicas/lab-03-embeds-y-adjuntos/starter`). Revisa los adjuntos que trae:
   ```bash
   ls starter/attachments
   ```
   ```
   carta-celeste.pdf  luna-llena.png
   ```

2. **Embed de una sección.** Abre **Plan de observación** y añade al final:
   ```markdown

   ## Objetivo de la noche

   ![[Luna#Qué buscar]]
   ```
   Al escribir `![[Lu`, Obsidian sugiere notas; al escribir `#`, sugiere los encabezados de esa nota. En Live Preview aparece la lista de **Qué buscar** dentro del plan, con un icono para saltar a la nota original.

3. **Transclusión en vivo.** Abre **Luna** en un split a la derecha (clic derecho en la pestaña de Plan → **Split right**, y abre Luna en el panel nuevo). En Luna, añade un elemento a **Qué buscar**:
   ```markdown
   - El Mar de la Tranquilidad, donde alunizó el Apolo 11
   ```
   El plan lo muestra al instante. Comprueba que el texto solo existe en un archivo:
   ```bash
   grep -l "Tranquilidad" starter/*.md
   ```
   ```
   starter/Luna.md
   ```

4. **Imagen con tamaño.** En el plan, añade:
   ```markdown

   ## Referencia visual

   ![[luna-llena.png|250]]
   ```
   Cambia `250` por `120` y mira cómo cambia el tamaño. El archivo de imagen no cambia: el tamaño es solo de la vista.

5. **Página de un PDF.** Añade:
   ```markdown

   ## Carta para la noche

   ![[carta-celeste.pdf#page=2]]
   ```
   El visor se abre en la página 2 (**Orion**). Con `height` fijas la altura del visor: prueba `![[carta-celeste.pdf#page=2&height=300]]`.

6. **Adjunto nuevo.** Arrastra cualquier imagen de tu equipo (una foto o una captura de pantalla) al final del plan. Obsidian la **copia** a `attachments/` y escribe el embed:
   ```bash
   ls starter/attachments
   tail -1 "starter/Plan de observación.md"
   ```
   Algo como:
   ```
   carta-celeste.pdf  luna-llena.png  'Pasted image 20261207213045.png'
   ![[Pasted image 20261207213045.png]]
   ```
   El nombre depende de tu imagen (si arrastraste un archivo, conserva su nombre; si pegaste una captura, se llama `Pasted image` + fecha y hora).

7. **Renombrar el adjunto.** En **Files**, abre `attachments`, clic derecho sobre tu imagen → **Rename** → `mi-referencia` (Obsidian conserva la extensión). Comprueba que el embed se actualizó:
   ```bash
   tail -1 "starter/Plan de observación.md"
   ```
   Algo como `![[mi-referencia.png]]`, con la extensión de tu imagen.

8. **Un embed roto a propósito.** Añade `![[Luna#Fases]]`. En Live Preview se ve un aviso de que la sección no existe. Compruébalo:
   ```bash
   vaultcheck broken-links starter --strict
   ```
   ```
   Plan de observación.md -> Luna#Fases
   ```
   Sin `--strict` no aparece, porque la nota **Luna** sí existe. Borra la línea y vuelve a comprobar:
   ```bash
   vaultcheck broken-links starter --strict
   ```
   ```
   sin enlaces rotos
   ```

9. **Embed frente a enlace.** Añade al final `Más datos en [[Luna#Datos]].` y pasa a Reading view: el embed muestra contenido; el enlace solo es un texto en el que se hace clic. Lista lo que apunta el plan:
   ```bash
   vaultcheck links starter "Plan de observación"
   ```
   Algo como:
   ```
   Luna.md#Qué buscar
   attachments/luna-llena.png
   attachments/carta-celeste.pdf#page=2
   attachments/mi-referencia.png
   Luna.md#Datos
   ```
   Si en el paso 5 dejaste `&height=300`, también aparece en esa línea. `vaultcheck` no distingue embed de enlace: los dos son referencias al otro archivo.

## Criterios de éxito

- [ ] El plan incrusta una sección de **Luna**, una imagen con tamaño y la página 2 del PDF (pasos 2, 4 y 5).
- [ ] `grep -l "Tranquilidad" starter/*.md` solo lista `Luna.md` (paso 3).
- [ ] Tu imagen está en `attachments/` con nombre descriptivo y el embed la encuentra (pasos 6 y 7).
- [ ] `vaultcheck broken-links starter --strict` imprime `sin enlaces rotos` (paso 8).

## Reto extra

Incrusta la nota **Luna** entera dentro del plan. ¿Qué pasa si Luna incrusta a su vez el plan? Pruébalo y explica lo que muestra Obsidian.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 02 — Callouts](../lab-02-callouts/README.md) | [Lab 04 — Footnotes y matemáticas](../lab-04-footnotes-y-matematicas/README.md) → |

[↑ Semana 02](../../README.md)
