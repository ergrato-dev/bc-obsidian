# Lab 01 — Instalar Tasks y primeras tareas

⏱ Duración estimada: ~90 min

## Objetivo

Instalar Tasks con versión fijada, elegir el filtro global, convertir las casillas de las daily notes en tareas con fechas y comprobar en disco qué escribe Tasks al marcar, repetir y editar una tarea.

## Contexto

- Campos con emoji, filtro global y qué va a git: [teoría 01](../../1-teoria/01-tasks.md).
- `starter/` es el vault de la semana 10 con tres daily notes que ya traen casillas `- [ ]` sin filtro ni fechas. Tasks aún no está instalado.
- `vaultcheck tasks` imprime cada casilla del vault como un JSON, con los campos que Tasks reconocería. Es la comprobación de este lab: lee el archivo, no Obsidian.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-11-tasks_quickadd_y_captura/2-practicas/lab-01-instalar-tasks
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí.

### Parte A — Instalar

1. Instala Tasks:
   ```bash
   ../../../../scripts/instalar-plugin.sh obsidian-tasks-plugin starter
   ```
   Salida:
   ```text
   Descargando obsidian-tasks-plugin 8.6.0 de github.com/obsidian-tasks-group/obsidian-tasks
   main.js: OK
   manifest.json: OK
   styles.css: OK
   Instalado en starter/.obsidian/plugins/obsidian-tasks-plugin
   ```
   El script no usa el botón **Install** de Obsidian, que instalaría la última versión sin comprobarla: baja la 8.6.0 y verifica el SHA-256 de cada archivo.

2. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → la carpeta `starter` de este lab (`bootcamp/week-11-tasks_quickadd_y_captura/2-practicas/lab-01-instalar-tasks/starter`). Si Obsidian pregunta si confías en el autor del vault, elige confiar y activar los plugins (algo como **Trust author and enable plugins**). Si no pregunta: **Settings → Community plugins → Turn on community plugins** y activa **Tasks** en **Installed plugins**.

3. Comprueba que está activado:
   ```bash
   jq -c . starter/.obsidian/community-plugins.json
   jq -r .version starter/.obsidian/plugins/obsidian-tasks-plugin/manifest.json
   ```
   Salida:
   ```text
   ["obsidian-tasks-plugin"]
   8.6.0
   ```

### Parte B — El filtro global

4. Antes de elegir filtro, cuenta las casillas del vault:
   ```bash
   vaultcheck tasks starter | jq -s length
   ```
   Salida:
   ```text
   6
   ```
   Tres notas, dos casillas cada una. Ninguna es todavía una tarea de Tasks: sin filtro global, Tasks las trataría todas como tareas, también las listas de comprobación.

5. **Settings → Tasks → Global task filter**: escribe `#task`. Deja **Remove global filter from description** apagado: así el tag se ve en la nota. Comprueba:
   ```bash
   jq -c '{globalFilter, removeGlobalFilter, setDoneDate, taskFormat}' starter/.obsidian/plugins/obsidian-tasks-plugin/data.json
   ```
   Salida:
   ```text
   {"globalFilter":"#task","removeGlobalFilter":false,"setDoneDate":true,"taskFormat":"tasksPluginEmoji"}
   ```
   Tasks escribe en `data.json` todos sus ajustes la primera vez que cambias uno; los otros tres son los valores por defecto. `setDoneDate` activado es **Set done date on every completed task**.

6. Convierte las casillas en tareas. Abre cada daily y sustituye las dos líneas de `## Tareas`.

   En `journal/2026-11-28.md`:
   ```markdown
   - [x] #task Limpiar los oculares ✅ 2026-11-28
   - [ ] #task Probar el [[Filtro lunar]] en luna llena 📅 2026-12-04
   ```
   En `journal/2026-12-01.md` (la primera estaba hecha: la reabres para repetirla en el paso 9):
   ```markdown
   - [ ] #task Revisar el pronóstico de nubes 🔁 every week 📅 2026-12-01
   - [ ] #task Dibujar la posición de las lunas de [[Júpiter]] ⏳ 2026-12-10
   ```
   En `journal/2026-12-05.md`:
   ```markdown
   - [ ] #task Buscar las [[Pléyades]] con los [[Binoculares 10x50]] 📅 2026-12-15
   - [ ] #task Ver los anillos de [[Saturno]] antes de que se ponga
   ```
   Comprueba:
   ```bash
   vaultcheck tasks starter --filter '#task' | jq -r '"\(.file):\(.line) [\(.status)] due=\(.due // "-") done=\(.done // "-")"'
   ```
   Salida:
   ```text
   journal/2026-11-28.md:13 [x] due=- done=2026-11-28
   journal/2026-11-28.md:14 [ ] due=2026-12-04 done=-
   journal/2026-12-01.md:13 [ ] due=2026-12-01 done=-
   journal/2026-12-01.md:14 [ ] due=- done=-
   journal/2026-12-05.md:13 [ ] due=2026-12-15 done=-
   journal/2026-12-05.md:14 [ ] due=- done=-
   ```
   La que lleva `⏳` tiene fecha programada, no límite: por eso su `due` es `-`.

### Parte C — Lo que escribe Tasks

7. Abre `journal/2026-12-05.md` y pon el cursor en la línea de **Saturno**. `Ctrl+P` (`Cmd+P` en macOS) → **Tasks: Create or edit task**. Se abre un formulario (algo como: **Description**, **Priority**, **Recurs**, **Due**, **Scheduled**, **Start**). Pon **Priority** en alta (**High**) y **Due** en `2026-12-09`, y aplica el formulario (algo como el botón **Apply**). Comprueba:
   ```bash
   grep -n Saturno starter/journal/2026-12-05.md
   ```
   Salida:
   ```text
   14:- [ ] #task Ver los anillos de [[Saturno]] antes de que se ponga ⏫ 📅 2026-12-09
   ```
   El formulario escribe los emoji por ti y los deja al final de la línea, en el orden que Tasks espera.

8. Marca **Probar el Filtro lunar** en `journal/2026-11-28.md` con un clic en su casilla (en **Reading view**) o con **Tasks: Toggle task done**. Comprueba:
   ```bash
   grep -n 'Filtro lunar' starter/journal/2026-11-28.md
   ```
   Algo como (la fecha de cierre es la de tu día de hoy):
   ```text
   14:- [x] #task Probar el [[Filtro lunar]] en luna llena 📅 2026-12-04 ✅ 2026-12-08
   ```
   Desmárcala con otro clic y repite el `grep`: desaparece el `✅` y vuelve `[ ]`.

9. Marca **Revisar el pronóstico de nubes** en `journal/2026-12-01.md`:
   ```bash
   grep -n 'pronóstico' starter/journal/2026-12-01.md
   ```
   Algo como:
   ```text
   13:- [ ] #task Revisar el pronóstico de nubes 🔁 every week 📅 2026-12-08
   14:- [x] #task Revisar el pronóstico de nubes 🔁 every week 📅 2026-12-01 ✅ 2026-12-08
   ```
   Tasks cerró la línea y creó **encima** la siguiente, una semana después de la fecha límite (no de hoy). Si hubieras marcado la tarea tres semanas tarde, la siguiente sería 2026-12-08 igualmente. Es la razón de que la tarea repetida no se acumule.

### Parte D — Dos trampas

10. Crea en `inbox/` la nota `Prueba` con este texto:
    ```markdown
    - [ ] #task Probar el buscador 📅 2026-12-20 de la tarde
    - [ ] Comprar pilas 📅 2026-12-20
    - [ ] #task Revisar la montura 📅 2026-12-20
    ```
    Comprueba:
    ```bash
    vaultcheck tasks starter --filter '#task' --folder inbox | jq -r '"\(.file):\(.line) [\(.status)] due=\(.due // "-") done=\(.done // "-")"'
    ```
    Salida:
    ```text
    inbox/Prueba.md:1 [ ] due=- done=-
    inbox/Prueba.md:3 [ ] due=2026-12-20 done=-
    ```
    La línea 1 tiene fecha, pero detrás hay más texto: Tasks no la lee. La línea 2 no está: sin `#task` no es tarea. Corrige la 1 (pon `de la tarde` antes del emoji), repite el comando y comprueba que sale `due=2026-12-20`. Borra **Prueba**.

## Criterios de éxito

- [ ] `community-plugins.json` lista `obsidian-tasks-plugin` y el manifest dice `8.6.0` (paso 3).
- [ ] `data.json` tiene `"globalFilter":"#task"` (paso 5).
- [ ] Seis tareas con `#task` en las tres dailies, y la de Saturno con `⏫` y `📅 2026-12-09` (pasos 6 y 7).
- [ ] Sabes explicar de dónde sale cada `✅` y por qué la repetida creó una línea nueva (pasos 8 y 9).
- [ ] Sabes por qué `Probar el buscador 📅 2026-12-20 de la tarde` no tiene fecha y por qué `Comprar pilas` no es tarea (paso 10).

## Reto extra

Pon `🛫 2026-12-12` (inicio) a una tarea, y comprueba con `vaultcheck tasks` que lo lee. Después busca en la documentación de Tasks qué hace Tasks con una tarea cuyo inicio aún no ha llegado y cómo se pide una consulta que la oculte.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Índice de labs](../README.md) | [Lab 02 — Consultas de tareas](../lab-02-consultas-de-tareas/README.md) → |

[↑ Semana 11](../../README.md)
