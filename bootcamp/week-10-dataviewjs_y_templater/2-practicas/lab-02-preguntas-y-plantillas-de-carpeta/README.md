# Lab 02 — Plantillas que preguntan y plantillas de carpeta

⏱ Duración estimada: ~90 min

## Objetivo

Hacer que las plantillas pregunten lo que no pueden adivinar, guardar respuestas en variables con comandos de ejecución, controlar los saltos de línea y conseguir que toda nota nueva de `inbox/` y toda daily note nazcan con su plantilla sin pulsar nada.

## Contexto

- `prompt`, `suggester`, `<%* %>`, `-%>` y plantillas de carpeta: [teoría 02](../../1-teoria/02-plantillas-que-preguntan.md).
- `starter/` es el vault del final del lab 01: plantillas `Daily`, `Object` e `Instrument` ya escritas con Templater, el core plugin Templates apagado y Templater configurado con `templates/` (su `data.json` viene en el starter; el código lo instalas en el paso 1).

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-10-dataviewjs_y_templater/2-practicas/lab-02-preguntas-y-plantillas-de-carpeta
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí.

1. Instala Templater:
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

2. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → la carpeta `starter` de este lab (`bootcamp/week-10-dataviewjs_y_templater/2-practicas/lab-02-preguntas-y-plantillas-de-carpeta/starter`). Si Obsidian pregunta si confías en el autor del vault, elige confiar y activar los plugins (algo como **Trust author and enable plugins**). Si no pregunta: **Settings → Community plugins → Turn on community plugins** y comprueba que **Templater** está activado en **Installed plugins**.

### Parte A — Preguntar

3. En `templates/Instrument.md`, añade debajo de `created` esta línea del frontmatter:
   ```markdown
   aperture_mm: <% await tp.system.prompt("Apertura en mm (0 si no tiene)", "80") %>
   ```

4. Clic derecho sobre `domain` → **New note** → `Telescopio reflector`. `Alt+E` (`Option+E` en macOS) → **Instrument**. Aparece un cuadro con tu pregunta y `80` escrito. Escribe `130` y pulsa `Enter`. Comprueba:
   ```bash
   vaultcheck prop starter "Telescopio reflector" aperture_mm
   ```
   Salida:
   ```text
   130
   ```
   Sin comillas: `types.json` declara `aperture_mm` como número y el valor lo es.

5. Mira qué pasa si cancelas. Crea en `domain` la nota `Prueba`, `Alt+E` → **Instrument** y pulsa `Esc` en el cuadro:
   ```bash
   grep aperture_mm starter/domain/Prueba.md
   ```
   Algo como:
   ```text
   aperture_mm: null
   ```
   La plantilla siguió con un valor vacío. Borra **Prueba**.

### Parte B — Elegir y guardar la respuesta

6. Sustituye las seis primeras líneas de `templates/Object.md` (el frontmatter) por:
   ```markdown
   <%* const topic = await tp.system.suggester(["Sistema solar", "Cielo profundo"], ["topic/solar-system", "topic/deep-sky"], true, "¿Dónde está este objeto?") -%>
   ---
   type: object
   status: draft
   created: <% tp.date.now("YYYY-MM-DD") %>
   tags:
     - <% topic %>
   ---
   ```
   El `true` es `throw_on_cancel`: si pulsas `Esc`, la plantilla se detiene en vez de escribir `null`.

7. Crea en `domain` la nota `Galaxia de Andrómeda`, `Alt+E` → **Object** y elige **Cielo profundo**. Comprueba:
   ```bash
   vaultcheck tags starter --note "Galaxia de Andrómeda"
   head -1 "starter/domain/Galaxia de Andrómeda.md"
   ```
   Salida:
   ```text
   topic/deep-sky
   ---
   ```
   Elegiste en español; la nota recibió el tag en inglés.

8. Quita el guion de `-%>` en la primera línea de la plantilla (deja `%>`). Crea en `domain` la nota `Prueba` con **Object** y mira el principio:
   ```bash
   head -2 starter/domain/Prueba.md
   ```
   Salida:
   ```text

   ---
   ```
   Una línea vacía antes de `---`: Obsidian ya no ve el frontmatter (en la nota no aparecen **Properties**). Borra **Prueba** y vuelve a poner el guion.

9. Añade a `templates/Object.md`, justo antes de `## Cómo se observa`:
   ```markdown
   <%* if (topic === "topic/deep-sky") { -%>
   > [!tip] Cielo profundo
   > Busca un cielo de clase 4 o menos en la escala de Bortle y deja 20 minutos al ojo.

   <%* } -%>
   ```
   Crea en `domain` `Cúmulo de la Colmena` (**Cielo profundo**) y `Mercurio` (**Sistema solar**). Comprueba:
   ```bash
   grep -l '\[!tip\]' starter/domain/*.md
   ```
   Salida:
   ```text
   starter/domain/Cúmulo de la Colmena.md
   ```
   Andrómeda no lo tiene: se creó antes del cambio.

### Parte C — Plantilla de carpeta

10. Crea `templates/Inbox.md`:
    ```markdown
    <%*
    if (tp.file.title.startsWith("Untitled")) {
      await tp.file.rename(await tp.system.prompt("¿Qué idea quieres guardar?", "", true));
    }
    const source = await tp.system.suggester(["Una noche de observación", "Un libro", "Una web"], ["observation", "book", "web"], true, "¿De dónde viene?");
    -%>
    ---
    type: capture
    source: <% source %>
    created: <% tp.date.now("YYYY-MM-DD") %>
    ---
    # <% tp.file.title %>

    <% tp.file.cursor() %>
    ```
    `tp.file.title` cambia tras el `rename`: el título de la nota ya es el nuevo.

11. **Settings → Templater**:
    1. Activa **Trigger Templater on new file creation** y acepta el aviso.
    2. **Template matching mode** → **Folder templates**.
    3. **Add folder template**: carpeta `inbox`, plantilla `templates/Inbox.md`.

    Comprueba:
    ```bash
    jq -c '{trigger_on_file_creation_mode, folder_templates}' starter/.obsidian/plugins/templater-obsidian/data.json
    grep -c trigger_on_file_creation starter/.obsidian/plugins/templater-obsidian/data.json
    ```
    Salida:
    ```text
    {"trigger_on_file_creation_mode":"folder","folder_templates":[{"folder":"inbox","template":"templates/Inbox.md"}]}
    1
    ```
    Una sola línea con `trigger_on_file_creation`: la del modo. El interruptor que activaste en el punto 1 no está en el vault; vive en tu equipo ([teoría 01](../../1-teoria/01-templater.md)).

12. Pulsa `Ctrl+N` (`Cmd+N`). Obsidian crea `Untitled` en `inbox/` (lo dice `app.json`), Templater ve un archivo vacío en una carpeta con regla y lanza **Inbox**. Escribe `Probar un ocular de 25 mm` y elige **Una web**. Comprueba:
    ```bash
    ls starter/inbox
    vaultcheck prop starter "Probar un ocular de 25 mm" source
    ```
    Salida:
    ```text
    Probar un ocular de 25 mm.md
    "web"
    ```

### Parte D — La daily note

13. `Ctrl+P` → **Daily notes: Open today's daily note**. Daily notes copia `templates/Daily.md` en `journal/` y Templater, con el interruptor activado, ejecuta sus comandos. Comprueba:
    ```bash
    grep -rc '<%' starter/journal | grep -v ':0'
    ls starter/journal
    ```
    Algo como (el último archivo es el de hoy):
    ```text
    2026-11-28.md
    2026-12-01.md
    2026-12-05.md
    2026-12-08.md
    ```
    El primer comando no imprime nada: ninguna daily tiene comandos sin ejecutar.

14. Apaga **Trigger Templater on new file creation**, borra la daily de hoy y vuelve a crearla como en el paso 13. Ahora:
    ```bash
    grep -c '<%' starter/journal/$(date +%F).md
    ```
    Salida:
    ```text
    2
    ```
    Daily notes copió la plantilla y nadie ejecutó los comandos. Arréglala con **Templater: Replace templates in the active file** y vuelve a activar el interruptor.

## Criterios de éxito

- [ ] **Telescopio reflector** tiene `aperture_mm: 130` (paso 4).
- [ ] **Galaxia de Andrómeda** tiene `topic/deep-sky` y su archivo empieza por `---` (paso 7).
- [ ] Sabes explicar qué hace el guion de `-%>` (paso 8) y solo **Cúmulo de la Colmena** tiene el aviso (paso 9).
- [ ] `data.json` tiene la regla de `inbox` y una nota creada con `Ctrl+N` nació con `type: capture` (pasos 11 y 12).
- [ ] La daily de hoy no tiene `<%` y sabes por qué hace falta el interruptor (pasos 13 y 14).

## Reto extra

Añade una segunda regla de carpeta para `maps` con una plantilla `templates/Moc.md` (`type: moc` y un encabezado con el título). Crea un MOC nuevo en `maps/` y comprueba con `vaultcheck prop` que nació con `type: moc`.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 01 — Instalar Templater y primeras plantillas](../lab-01-instalar-templater/README.md) | [Lab 03 — DataviewJS](../lab-03-dataviewjs/README.md) → |

[↑ Semana 10](../../README.md)
