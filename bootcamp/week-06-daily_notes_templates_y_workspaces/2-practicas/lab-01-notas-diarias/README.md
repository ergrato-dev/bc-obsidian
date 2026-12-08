# Lab 01 — Notas diarias

⏱ Duración estimada: ~90 min

## Objetivo

Configurar el core plugin **Daily notes** para que cree una nota por día en `journal/`, con nombre `YYYY-MM-DD`, y moverte entre días sin buscar archivos.

## Contexto

- Qué es una daily note y por qué el formato `YYYY-MM-DD` en la [teoría 01](../../1-teoria/01-notas-diarias.md).
- `starter/` trae cuatro notas en `domain/` y dos daily notes antiguas en `journal/`, escritas a mano antes de activar el plugin.
- La nota **Luna** tiene una property `observed` de tipo **Date**: la usarás en el paso 7.

> La fecha de hoy depende del reloj de tu equipo. En las salidas de ejemplo aparece `2026-12-07`; tú verás la tuya.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-06-daily_notes_templates_y_workspaces/2-practicas/lab-01-notas-diarias
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-06-daily_notes_templates_y_workspaces/2-practicas/lab-01-notas-diarias/starter`).

2. **Activar el plugin.** **Settings** (engranaje abajo a la izquierda) → **Core plugins** → busca **Daily notes** y comprueba que el interruptor está activado. Si ya lo estaba, desactívalo y vuelve a activarlo: así Obsidian escribe el estado en disco.
   ```bash
   jq '."daily-notes"' starter/.obsidian/core-plugins.json
   ```
   ```
   true
   ```

3. **Configurar dónde y cómo.** En **Settings**, baja por la barra lateral hasta la sección **Core plugins** y entra en **Daily notes**:
   - **Date format**: escribe `YYYY-MM-DD`.
   - **New file location**: escribe `journal` y elige la carpeta en la lista.
   - **Template file location**: déjalo vacío (lo usarás en el lab 04).

   Cierra **Settings** y comprueba:
   ```bash
   jq . starter/.obsidian/daily-notes.json
   ```
   Algo como (el orden de las claves puede cambiar):
   ```
   {
     "format": "YYYY-MM-DD",
     "folder": "journal"
   }
   ```

4. **La nota de hoy.** `Ctrl+P` (`Cmd+P` en macOS) → **Daily notes: Open today's daily note**. También sirve el icono de calendario de la barra izquierda (**Open today's daily note**). Se abre una nota vacía con la fecha de hoy como título.
   ```bash
   ls starter/journal
   ```
   Algo como:
   ```
   2026-11-28.md  2026-11-29.md  2026-12-07.md
   ```
   Ejecuta el comando otra vez: Obsidian abre la misma nota, no crea otra. Un día, una nota.

5. **Escribir el día.** Pega en la nota de hoy:
   ```markdown
   ## Observaciones

   - Repaso las lunas de [[Júpiter]] con los [[Binoculares 10x50]] apoyados en la ventana: veo tres.

   ## Para revisar

   - Júpiter: añadir que sin apoyo no se separan las lunas.
   ```
   ```bash
   vaultcheck backlinks starter Júpiter
   ```
   Algo como:
   ```
   Home.md
   domain/Binoculares 10x50.md
   domain/Telescopio refractor.md
   journal/2026-11-29.md
   journal/2026-12-07.md
   ```
   El diario apunta al dominio; el panel **Backlinks** de **Júpiter** muestra cada día en que hablaste de él.

6. **Moverte entre días.** Con la nota de hoy abierta: `Ctrl+P` → **Daily notes: Open previous daily note**. Se abre `2026-11-29`; repite y llegas a `2026-11-28`. **Daily notes: Open next daily note** vuelve hacia hoy. El plugin salta los días sin nota: busca por el nombre del archivo, no por el calendario.

7. **Una fecha que lleva a su día.** Abre **Luna** en Live Preview. La property `observed` (`2026-11-28`) aparece como enlace: con Daily notes activo, toda property de tipo **Date** enlaza a la daily note de esa fecha. Haz clic y se abre `2026-11-28`. Comprueba que en disco sigue siendo una fecha, no un enlace:
   ```bash
   vaultcheck prop starter Luna observed
   ```
   ```
   "2026-11-28"
   ```

8. **Por qué `YYYY-MM-DD`.** En **Settings → Daily notes → Date format** escribe `DD-MM-YYYY` y ejecuta **Daily notes: Open today's daily note**.
   ```bash
   ls starter/journal
   ```
   Algo como:
   ```
   07-12-2026.md  2026-11-28.md  2026-11-29.md  2026-12-07.md
   ```
   Obsidian no reconoce tu nota de hoy (busca un archivo con el formato nuevo) y crea otra vacía. Además, `07-12-2026` se ordena por día del mes, no por fecha. Borra `07-12-2026` (clic derecho → **Delete**) y vuelve a poner `YYYY-MM-DD`.
   ```bash
   ls starter/journal | grep -vcE '^[0-9]{4}-[0-9]{2}-[0-9]{2}\.md$'
   ```
   ```
   0
   ```

9. **Abrir el día al arrancar.** **Settings → Daily notes → Open daily note on startup**: actívalo.
   ```bash
   jq .autorun starter/.obsidian/daily-notes.json
   ```
   ```
   true
   ```
   Cierra y abre Obsidian: aparece la nota de hoy.

## Criterios de éxito

- [ ] `daily-notes.json` tiene `folder: journal` y `format: YYYY-MM-DD` (paso 3).
- [ ] `journal/` tiene la nota de hoy, con dos enlaces a `domain/` (pasos 4 y 5).
- [ ] Todas las notas de `journal/` siguen el formato `YYYY-MM-DD` (paso 8).
- [ ] `autorun` vale `true` (paso 9).
- [ ] Puedes explicar por qué cambiar el **Date format** "pierde" las notas anteriores.

## Reto extra

Prueba el formato `YYYY/MM/YYYY-MM-DD`: la barra crea subcarpetas por año y mes. ¿Qué ganas y qué pierdes frente a una carpeta plana en un vault que crece una nota por día? Vuelve a `YYYY-MM-DD` al terminar.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Índice de labs](../README.md) | [Lab 02 — Plantillas y variables](../lab-02-plantillas-y-variables/README.md) → |

[↑ Semana 06](../../README.md)
