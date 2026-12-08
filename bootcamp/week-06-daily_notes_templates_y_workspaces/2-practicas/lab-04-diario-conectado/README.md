# Lab 04 — Un diario conectado al dominio

⏱ Duración estimada: ~90 min

## Objetivo

Dar a las daily notes una plantilla con properties, poner al día las notas antiguas del diario y enlazarlas con el dominio, para que cada nota muestre en sus backlinks los días en que apareció.

## Contexto

- Diario frente a dominio en la [teoría 01](../../1-teoria/01-notas-diarias.md); variables en la [teoría 02](../../1-teoria/02-plantillas.md).
- `starter/` trae Daily notes configurado (`journal/`, `YYYY-MM-DD`) y Templates apuntando a `templates/`, que está vacía.
- En `journal/` hay tres días escritos sin properties ni enlaces: mencionan **Luna**, **Júpiter** y los instrumentos como texto plano.

> La fecha de hoy depende del reloj de tu equipo. En las salidas de ejemplo aparece `2026-12-07`; tú verás la tuya.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-06-daily_notes_templates_y_workspaces/2-practicas/lab-04-diario-conectado
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-06-daily_notes_templates_y_workspaces/2-practicas/lab-04-diario-conectado/starter`).

2. **La plantilla Daily.** Comprueba en **Settings → Core plugins** que **Daily notes** y **Templates** están activados. Crea `templates/Daily.md` y pega en **Source mode** (`Ctrl+P` → **Toggle Live Preview/Source mode**):
   ```markdown
   ---
   type: daily
   created: "{{date}}"
   ---
   # {{title}}

   ## Observaciones

   %% Qué miraste, con qué instrumento y en qué condiciones. Enlaza cada objeto y cada instrumento. %%

   ## Para revisar

   %% Notas del dominio que este día cambia o contradice. %%
   ```
   ```bash
   vaultcheck frontmatter starter
   ```
   ```
   frontmatter valido en todas las notas
   ```

3. **Conectar la plantilla.** **Settings → Daily notes → Template file location**: escribe `templates/Daily` y elígela en la lista.
   ```bash
   jq .template starter/.obsidian/daily-notes.json
   ```
   ```
   "templates/Daily"
   ```

4. **La nota de hoy, con plantilla.** `Ctrl+P` (`Cmd+P` en macOS) → **Daily notes: Open today's daily note**.
   ```bash
   head -5 starter/journal/$(ls starter/journal | tail -1)
   ```
   Algo como (`created` puede ir con o sin comillas):
   ```
   ---
   type: daily
   created: "2026-12-07"
   ---
   # 2026-12-07
   ```
   En una daily note, `{{title}}` y `{{date}}` valen lo mismo: el nombre del archivo es la fecha. Si la nota de hoy ya existía, el plugin no aplica la plantilla: borra la nota y repite.

5. **Escribir el día.** Debajo de **Observaciones** escribe (y borra los comentarios):
   ```markdown
   - La [[Luna]] con el [[Telescopio refractor]]: el cráter Copérnico en el terminador.
   ```
   Debajo de **Para revisar**:
   ```markdown
   - Luna: añadir Copérnico a lo que hay que buscar.
   ```

6. **Poner al día los días antiguos.** Las notas de noviembre no tienen properties. Abre `2026-11-20` en Source mode y añade arriba del todo:
   ```markdown
   ---
   type: daily
   created: 2026-11-20
   ---
   ```
   Haz lo mismo en `2026-11-23` y `2026-11-27`, cada una con **su** fecha. No insertes la plantilla en estas notas: `{{date}}` es el día en que **insertas**, no el día del que habla la nota, y todas acabarían con la fecha de hoy.
   ```bash
   vaultcheck require-props starter --keys type,created --folder journal
   vaultcheck prop starter 2026-11-23 created
   ```
   ```
   todas las notas tienen type, created
   "2026-11-23"
   ```

7. **De menciones a enlaces.** Abre **Júpiter** y el panel de backlinks (`Ctrl+P` → **Backlinks: Show backlinks**). Despliega **Unlinked mentions**: salen `2026-11-23` y `2026-11-27`, que dicen "Júpiter" sin enlazarlo. Pulsa **Link** en cada una. Repite con **Luna**, **Binoculares 10x50** y **Telescopio refractor**.
   ```bash
   for f in starter/journal/*.md; do n=$(basename "$f" .md); printf '%s: ' "$n"; vaultcheck links starter "$n" | grep -c '^domain/'; done
   ```
   Algo como (la última línea es hoy):
   ```
   2026-11-20: 2
   2026-11-23: 1
   2026-11-27: 2
   2026-12-07: 2
   ```
   Ningún día con 0.

8. **El historial desde la nota.** Vuelve a **Júpiter**: en **Linked mentions** aparecen los días en que lo observaste.
   ```bash
   vaultcheck backlinks starter Júpiter | grep '^journal/'
   ```
   ```
   journal/2026-11-23.md
   journal/2026-11-27.md
   ```
   Es el historial de observación de Júpiter, y no lo escribiste en Júpiter: lo construyeron los enlaces del diario.

9. **El diario en Home.** Añade al final de **Home**:
   ~~~markdown
   ## Diario

   ```query
   path:journal
   ```
   ~~~
   En modo lectura (`Ctrl+E`, `Cmd+E` en macOS) ves la lista de días con su texto.
   ```bash
   grep -A1 '^```query' starter/Home.md
   vaultcheck broken-links starter --strict
   ```
   ~~~
   ```query
   path:journal
   sin enlaces rotos
   ~~~

## Criterios de éxito

- [ ] `daily-notes.json` usa `templates/Daily` (paso 3).
- [ ] Las cuatro notas de `journal/` tienen `type: daily` y `created` con su propia fecha (pasos 4 y 6).
- [ ] Cada día enlaza al menos una nota de `domain/` (paso 7).
- [ ] Home lista el diario con una búsqueda embebida, sin enlaces rotos (paso 9).
- [ ] Puedes explicar por qué no se inserta la plantilla en una daily note antigua.

## Reto extra

Añade al final de **Luna** una búsqueda embebida `path:journal Luna` y compárala con su panel **Backlinks**. ¿Cuál encuentra más días? ¿Cuál se equivoca con un día que dice "Luna" sin hablar de la Luna (por ejemplo, "Luna nueva, sin nada que mirar")?

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 03 — Plantillas por tipo de nota](../lab-03-plantillas-por-tipo/README.md) | [Lab 05 — Workspaces](../lab-05-workspaces/README.md) → |

[↑ Semana 06](../../README.md)
