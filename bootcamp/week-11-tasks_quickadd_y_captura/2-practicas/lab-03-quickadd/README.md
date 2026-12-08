# Lab 03 — QuickAdd: tres choices de captura

⏱ Duración estimada: ~90 min

## Objetivo

Crear tres choices de QuickAdd, dos Capture (una línea en el diario y una tarea con fecha) y una Template (una nota nueva de `domain/`), ejecutarlas desde la paleta de comandos y comprobar en disco qué guarda cada una y qué escribe al ejecutarse.

## Contexto

- Choices, ajustes de una Capture y variables: [teoría 03](../../1-teoria/03-captura-con-quickadd.md).
- `starter/` es el vault del final del lab 02: tareas con `#task` y `maps/Tareas.md` con tres consultas. Hay plantillas `Daily`, `Object` e `Instrument` hechas con Templater, y los ajustes de Templater y de Tasks ya vienen en el vault.
- QuickAdd crea la daily de hoy desde `templates/Daily.md`, que tiene comandos de Templater: por eso instalas también Templater. Sin él, la daily nacería con los `<% %>` sin ejecutar.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-11-tasks_quickadd_y_captura/2-practicas/lab-03-quickadd
   ```

1. Instala los tres plugins:
   ```bash
   for p in obsidian-tasks-plugin templater-obsidian quickadd; do ../../../../scripts/instalar-plugin.sh $p starter | tail -1; done
   jq -c . starter/.obsidian/community-plugins.json
   ```
   Salida:
   ```text
   Instalado en starter/.obsidian/plugins/obsidian-tasks-plugin
   Instalado en starter/.obsidian/plugins/templater-obsidian
   Instalado en starter/.obsidian/plugins/quickadd
   ["obsidian-tasks-plugin","templater-obsidian","quickadd"]
   ```

2. En Obsidian: **Manage vaults…** → **Open folder as vault** → la carpeta `starter` de este lab (`bootcamp/week-11-tasks_quickadd_y_captura/2-practicas/lab-03-quickadd/starter`). Confía en los plugins si te lo pregunta. **Settings → Templater → Trigger Templater on new file creation**: activado.

### Parte A — Una línea en el diario

3. **Settings → QuickAdd**. En **Choices**, pulsa **New choice** y elige **Capture**. Aparece una choice con un nombre como `New capture`. Ábrela con su icono de ajustes y ponle nombre `Anotar en el diario`.

4. En el formulario de la choice:
   1. **Capture to**: `journal/{{DATE:YYYY-MM-DD}}.md`
   2. **Create file if it doesn't exist**: activado, y **Create file with a template**: activado con **Template path** `templates/Daily.md`.
   3. **Write position**: **After line…**, con **Insert after**: `## Aprendí`.
   4. **Capture format**: activado, con `- {{VALUE}} ({{DATE:HH:mm}})`.
   5. **Add to command palette**: activado.

   Cierra el formulario. Comprueba:
   ```bash
   jq -c '.choices[] | {name, type, command}' starter/.obsidian/plugins/quickadd/data.json
   jq -c '.choices[0] | {captureTo, task, after: .insertAfter.after, format: .format.format}' starter/.obsidian/plugins/quickadd/data.json
   ```
   Salida:
   ```text
   {"name":"Anotar en el diario","type":"Capture","command":true}
   {"captureTo":"journal/{{DATE:YYYY-MM-DD}}.md","task":false,"after":"## Aprendí","format":"- {{VALUE}} ({{DATE:HH:mm}})"}
   ```
   Cada ajuste del formulario es una clave de `data.json`. Ese archivo, y no la interfaz, es lo que viaja con el vault.

5. `Ctrl+P` (`Cmd+P` en macOS) → **QuickAdd: Anotar en el diario**. Escribe `Con el ocular de 25 mm Saturno cabe entero en el campo` y pulsa `Enter`. Comprueba:
   ```bash
   ls starter/journal | tail -1
   grep -A1 '^## Aprendí' starter/journal/$(date +%F).md
   grep -c '<%' starter/journal/$(date +%F).md
   ```
   Algo como (la fecha y la hora son las de tu día):
   ```text
   2026-12-08.md
   ## Aprendí
   - Con el ocular de 25 mm Saturno cabe entero en el campo (21:40)
   0
   ```
   QuickAdd creó la daily de hoy con la plantilla, Templater ejecutó sus comandos (el `0` final: ningún `<%` sin ejecutar) y la línea cayó bajo `## Aprendí`. Ejecútala otra vez con otro texto: la nueva línea va **encima** de la anterior, justo bajo el encabezado.

6. Prueba el error típico. En la choice, cambia **Insert after** a `## Aprendi` (sin tilde), ejecútala con el texto `Prueba` y mira la daily:
   ```bash
   grep -n '^## Aprend' starter/journal/$(date +%F).md
   ```
   Algo como:
   ```text
   3:## Aprendi
   18:## Aprendí
   ```
   Como **Create line if not found** viene activado, QuickAdd creó el encabezado que no existía en otro sitio de la nota, en vez de fallar. La captura «funcionó» y la nota quedó mal. Borra el encabezado y la línea de prueba de la daily, y vuelve a poner `## Aprendí`.

### Parte B — Una tarea con fecha

7. **New choice** → **Capture**, llamada `Nueva tarea`: **Capture to**, **Create file if it doesn't exist** y la plantilla igual que en el paso 4. **Write position**: **After line…** con `## Tareas`. **Task**: activado. **Capture format**: activado con:
   ```text
   #task {{VALUE}} 📅 {{VDATE:fecha límite,YYYY-MM-DD}}
   ```
   **Add to command palette**: activado. Comprueba:
   ```bash
   jq -c '.choices[1] | {name, task, after: .insertAfter.after, format: .format.format}' starter/.obsidian/plugins/quickadd/data.json
   ```
   Salida:
   ```text
   {"name":"Nueva tarea","task":true,"after":"## Tareas","format":"#task {{VALUE}} 📅 {{VDATE:fecha límite,YYYY-MM-DD}}"}
   ```
   Con **Task** activado QuickAdd escribe `- [ ] ` delante: no lo pongas en el formato.

8. Ejecuta **QuickAdd: Nueva tarea** dos veces. La primera: `Revisar el enfoque del refractor` y, en la pregunta de la fecha, `tomorrow`. La segunda: `Buscar a Marte` y `2026-12-20`. Comprueba:
   ```bash
   vaultcheck tasks starter --filter '#task' --folder journal | tail -2 | jq -r '"\(.file):\(.line) [\(.status)] due=\(.due // "-") done=\(.done // "-")"'
   ```
   Algo como (la segunda tarea que lanzaste queda **encima** de la primera, y la fecha de `tomorrow` es la de mañana):
   ```text
   journal/2026-12-08.md:20 [ ] due=2026-12-20 done=-
   journal/2026-12-08.md:21 [ ] due=2026-12-09 done=-
   ```
   La fecha de la pregunta entiende lenguaje natural en inglés (`tomorrow`, `next monday`) y siempre escribe en el formato que le diste, `YYYY-MM-DD`. Abre `maps/Tareas`: las dos tareas salen en las consultas sin tocar nada.

### Parte C — Una nota nueva

9. **New choice** → **Template**, llamada `Nuevo objeto`: **Template path**: `templates/Object.md`; **New note location**: **In a specific folder** con la carpeta `domain`; **File name**: vacío (pregunta el título); **Open**: activado; **Add to command palette**: activado. Comprueba:
   ```bash
   jq -c '.choices[2] | {name, type, templatePath, folders: .folder.folders, openFile}' starter/.obsidian/plugins/quickadd/data.json
   ```
   Salida:
   ```text
   {"name":"Nuevo objeto","type":"Template","templatePath":"templates/Object.md","folders":["domain"],"openFile":true}
   ```

10. Ejecuta **QuickAdd: Nuevo objeto**. Escribe `Cometa Halley` como título; Templater hace sus preguntas (algo como el tema y el mejor mes): elige **Sistema solar** y **mayo**. La nota se abre. Comprueba:
    ```bash
    vaultcheck prop starter "Cometa Halley" type
    vaultcheck tags starter --note "Cometa Halley"
    ls starter/domain | grep -c Halley
    ```
    Salida:
    ```text
    "object"
    topic/solar-system
    1
    ```
    Una Template choice une dos plugins: QuickAdd decide el nombre y la carpeta, y Templater, el contenido. Borra la nota `Cometa Halley` si no quieres conservarla.

### Parte D — Qué viaja

11. **Settings → QuickAdd**, desactiva **Add to command palette** en **Nuevo objeto**: ya no aparece en `Ctrl+P`, pero sigue en **QuickAdd: Run**, la lista de todas las choices. Vuelve a activarlo. El interruptor es la clave `command`:
    ```bash
    jq -c '.choices[] | {name, command}' starter/.obsidian/plugins/quickadd/data.json
    ```
    Salida:
    ```text
    {"name":"Anotar en el diario","command":true}
    {"name":"Nueva tarea","command":true}
    {"name":"Nuevo objeto","command":true}
    ```

12. En git va la configuración (`data.json`, `manifest.json`); el código de los plugins, no:
    ```bash
    git check-ignore -v starter/.obsidian/plugins/quickadd/main.js
    ```
    Salida:
    ```text
    starter/.gitignore:5:.obsidian/plugins/*/main.js	starter/.obsidian/plugins/quickadd/main.js
    ```

## Criterios de éxito

- [ ] `data.json` tiene tres choices (`Capture`, `Capture`, `Template`) con las claves de los pasos 4, 7 y 9.
- [ ] La daily de hoy tiene tu línea bajo `## Aprendí` y ningún `<%` (paso 5).
- [ ] `vaultcheck tasks` lee dos tareas nuevas con fecha en la daily de hoy (paso 8).
- [ ] `Cometa Halley` tiene `type: object` y su tag de tema (paso 10).
- [ ] Sabes explicar por qué un encabezado con una tilde de menos no hizo fallar la captura (paso 6).

## Reto extra

Crea una cuarta choice, Capture, que escriba en `inbox/Ideas.md` (crea el archivo si falta) cada idea como una línea `- {{VALUE}}` al final del archivo (**Write position** → **Bottom of file**). Ejecútala tres veces y comprueba con `wc -l` que son tres líneas.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 02 — Consultas de tareas](../lab-02-consultas-de-tareas/README.md) | [Lab 04 — Depurar tareas y capturas rotas](../lab-04-tareas-y-capturas-rotas/README.md) → |

[↑ Semana 11](../../README.md)
