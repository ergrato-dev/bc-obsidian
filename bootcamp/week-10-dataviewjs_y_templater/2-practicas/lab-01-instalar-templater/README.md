# Lab 01 — Instalar Templater y primeras plantillas

⏱ Duración estimada: ~90 min

## Objetivo

Instalar Templater 2.26.0 con versión fijada, darle la carpeta `templates/`, ver qué pasa al mezclar el core plugin Templates con comandos de Templater y pasar las tres plantillas del vault de `{{date}}` a `<% %>`.

## Contexto

- Qué es Templater, el objeto `tp` y dónde guarda sus ajustes: [teoría 01](../../1-teoria/01-templater.md).
- `starter/` es el vault de astronomía de la semana 09: 7 notas en `domain/`, tres noches en `journal/` y tres plantillas en `templates/` (`Daily`, `Object`, `Instrument`) escritas para el core plugin Templates.
- Templates y Daily notes están activados; ningún community plugin todavía.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-10-dataviewjs_y_templater/2-practicas/lab-01-instalar-templater
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí.

1. Instala Templater con el script del bootcamp (el mismo procedimiento que Dataview en la semana 09; el id del plugin es `templater-obsidian`):
   ```bash
   ../../../../scripts/instalar-plugin.sh templater-obsidian starter
   ```
   Salida:
   ```text
   Descargando templater-obsidian 2.26.0 de github.com/SilentVoid13/Templater
   main.js: OK
   manifest.json: OK
   styles.css: OK
   Instalado en starter/.obsidian/plugins/templater-obsidian
   ```
   Lee su manifiesto:
   ```bash
   jq '{id, version, minAppVersion, isDesktopOnly}' starter/.obsidian/plugins/templater-obsidian/manifest.json
   ```
   Salida:
   ```json
   {
     "id": "templater-obsidian",
     "version": "2.26.0",
     "minAppVersion": "1.13.0",
     "isDesktopOnly": false
   }
   ```

2. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → la carpeta `starter` de este lab (`bootcamp/week-10-dataviewjs_y_templater/2-practicas/lab-01-instalar-templater/starter`). Si Obsidian pregunta si confías en el autor del vault, elige confiar y activar los plugins (algo como **Trust author and enable plugins**). Si no pregunta: **Settings → Community plugins → Turn on community plugins** y comprueba que **Templater** está activado en **Installed plugins**.

### Parte A — La carpeta de plantillas

3. **Settings → Templater → Template folder location**: escribe `templates` y elige la carpeta en la lista. Comprueba qué guardó:
   ```bash
   jq '{templates_folder, trigger_on_file_creation_mode, user_scripts_folder}' starter/.obsidian/plugins/templater-obsidian/data.json
   ```
   Salida:
   ```json
   {
     "templates_folder": "templates",
     "trigger_on_file_creation_mode": "none",
     "user_scripts_folder": ""
   }
   ```
   `data.json` no existía hasta que cambiaste un ajuste. Ábrelo entero (`jq . starter/.obsidian/plugins/templater-obsidian/data.json`): son todos los ajustes de Templater con su valor por defecto.

### Parte B — Templates frente a Templater

4. Mira cómo están escritas hoy las plantillas:
   ```bash
   grep -n '{{' starter/templates/*.md
   ```
   Salida:
   ```text
   starter/templates/Daily.md:3:created: "{{date}}"
   starter/templates/Daily.md:5:# {{title}}
   starter/templates/Instrument.md:4:created: "{{date}}"
   starter/templates/Instrument.md:7:# {{title}}
   starter/templates/Object.md:4:created: "{{date}}"
   starter/templates/Object.md:7:# {{title}}
   ```
   Son variables del core plugin Templates. Templater no las entiende.

5. Abre `templates/Object.md` en Obsidian y sustituye todo su contenido por:
   ```markdown
   ---
   type: object
   status: draft
   created: <% tp.date.now("YYYY-MM-DD") %>
   tags: []
   ---
   # <% tp.file.title %>

   <% tp.file.cursor() %>

   %% Qué es, en una frase, y por qué merece la pena buscarlo. %%

   ## Cómo se observa

   %% Con qué instrumento, a cuántos aumentos y en qué época del año. Enlaza el instrumento. %%

   ## Qué buscar

   %% Detalles que distinguen una buena observación de una mala. %%
   ```
   `created` ya no lleva comillas: el resultado del comando es una fecha y así la lee Obsidian como fecha. Comprueba:
   ```bash
   grep -c '<%' starter/templates/Object.md
   ```
   Salida:
   ```text
   3
   ```

6. Inserta esa plantilla con el plugin **equivocado**. Clic derecho sobre `domain` → **New note** → nombre `Venus`. Con la nota abierta: `Ctrl+P` (`Cmd+P` en macOS) → **Templates: Insert template** → **Object**. Mira la nota en disco:
   ```bash
   grep -n '<%' starter/domain/Venus.md
   ```
   Salida:
   ```text
   4:created: <% tp.date.now("YYYY-MM-DD") %>
   7:# <% tp.file.title %>
   9:<% tp.file.cursor() %>
   ```
   Templates copió el texto sin ejecutar nada.

7. Con **Venus** abierta: `Ctrl+P` → **Templater: Replace templates in the active file**. Templater ejecuta los comandos que encuentra. Comprueba:
   ```bash
   grep -c '<%' starter/domain/Venus.md
   head -7 starter/domain/Venus.md
   ```
   Algo como (la fecha es la de hoy):
   ```text
   0
   ---
   type: object
   status: draft
   created: 2026-12-08
   tags: []
   ---
   # Venus
   ```

8. Para que no vuelva a pasar, apaga el core plugin: **Settings → Core plugins → Templates**, interruptor apagado. Comprueba:
   ```bash
   jq .templates starter/.obsidian/core-plugins.json
   ```
   Salida:
   ```text
   false
   ```

### Parte C — Insertar con Templater y el cursor

9. **Settings → Templater → Automatic jump to cursor**: actívalo. Comprueba:
   ```bash
   jq .auto_jump_to_cursor starter/.obsidian/plugins/templater-obsidian/data.json
   ```
   Salida:
   ```text
   true
   ```

10. Clic derecho sobre `domain` → **New note** → nombre `Mercurio`. Pulsa `Alt+E` (`Option+E` en macOS) o `Ctrl+P` → **Templater: Open insert template modal** → **Object**. La nota se rellena y el cursor queda debajo del título, donde estaba `tp.file.cursor()`. Escribe una frase sobre Mercurio con un enlace a `[[Telescopio refractor]]` y comprueba:
    ```bash
    grep -c '<%' starter/domain/Mercurio.md; vaultcheck prop starter Mercurio type
    ```
    Salida:
    ```text
    0
    "object"
    ```

### Parte D — Fechas

11. Crea `templates/Fechas.md` (clic derecho sobre `templates` → **New note** → `Fechas`) con este contenido. Templater no ejecuta nada dentro de `templates/`, así que puedes escribirlo tranquilo:
    ```markdown
    - Título: <% tp.file.title %>
    - Carpeta: <% tp.file.folder() %>
    - Hoy: <% tp.date.now("YYYY-MM-DD") %>
    - Hoy, con nombre del día: <% tp.date.now("dddd D MMMM YYYY") %>
    - Mañana: <% tp.date.tomorrow() %>
    - Dentro de una semana: <% tp.date.now("YYYY-MM-DD", 7) %>
    - El día después de la nota 2026-12-01: <% tp.date.now("YYYY-MM-DD", 1, "2026-12-01", "YYYY-MM-DD") %>
    ```

12. Clic derecho sobre `inbox` → **New note** → `Probar fechas`. `Alt+E` → **Fechas**. Compara cada línea con su comando:
    ```bash
    cat "starter/inbox/Probar fechas.md"
    ```
    Algo como (cambian las fechas; el nombre del día y del mes sale en el idioma de Obsidian):
    ```text
    - Título: Probar fechas
    - Carpeta: inbox
    - Hoy: 2026-12-08
    - Hoy, con nombre del día: Tuesday 8 December 2026
    - Mañana: 2026-12-09
    - Dentro de una semana: 2026-12-15
    - El día después de la nota 2026-12-01: 2026-12-02
    ```
    La última línea no depende de hoy: parte de la fecha que le das. Borra la nota (clic derecho → **Delete**) y `templates/Fechas.md`.

### Parte E — Las otras dos plantillas

13. En `templates/Instrument.md` cambia `created: "{{date}}"` por `created: <% tp.date.now("YYYY-MM-DD") %>`, `# {{title}}` por `# <% tp.file.title %>` y añade `<% tp.file.cursor() %>` en una línea propia debajo del título, como en **Object**.

14. En `templates/Daily.md` la fecha está en el título de la nota (`2026-12-08`). Si un día creas la daily de ayer, `tp.date.now` pondría la de hoy. Usa el título:
    ```markdown
    ---
    type: daily
    created: <% tp.file.title %>
    ---
    # <% tp.file.title %>
    ```
    Deja igual el resto de la plantilla. Comprueba que ya no queda nada de Templates:
    ```bash
    grep -n '{{' starter/templates/*.md
    grep -c '<%' starter/templates/*.md
    ```
    Salida:
    ```text
    starter/templates/Daily.md:2
    starter/templates/Instrument.md:3
    starter/templates/Object.md:3
    ```
    El primer `grep` no imprime nada.

## Criterios de éxito

- [ ] `data.json` de Templater tiene `templates_folder: "templates"` y `auto_jump_to_cursor: true` (pasos 3 y 9).
- [ ] **Venus** y **Mercurio** no tienen ningún `<%` y sí `created` con fecha (pasos 7 y 10).
- [ ] El core plugin Templates está apagado y sabes explicar qué pasó en el paso 6 (paso 8).
- [ ] Puedes explicar por qué la última línea del paso 12 no cambia con el día.
- [ ] Ninguna plantilla tiene `{{` y **Daily** toma la fecha del título (pasos 13 y 14).

## Reto extra

Busca en `starter/.obsidian/plugins/templater-obsidian/data.json` la clave del interruptor **Trigger Templater on new file creation**. No está: explica dónde la guarda Templater y por qué ([teoría 01](../../1-teoria/01-templater.md)).

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Índice de labs](../README.md) | [Lab 02 — Plantillas que preguntan y plantillas de carpeta](../lab-02-preguntas-y-plantillas-de-carpeta/README.md) → |

[↑ Semana 10](../../README.md)
