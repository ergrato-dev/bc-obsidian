# Lab 05 — Un flujo de captura completo

⏱ Duración estimada: ~90 min

## Objetivo

Completar el flujo de captura del vault: una carpeta de choices, una captura que escribe en la nota que tienes abierta, una nota nueva con plantilla, una revisión semanal con Tasks, y la comprobación de qué puede ejecutar el `data.json` de otra persona antes de abrir su vault.

## Contexto

- Flujo y revisión semanal: [teoría 04](../../1-teoria/04-flujo-de-captura.md). Choices y formato: [teoría 03](../../1-teoria/03-captura-con-quickadd.md).
- `starter/` es el vault del final del lab 03: tres choices (`Anotar en el diario`, `Nueva tarea` y `Nuevo objeto`), `maps/Tareas.md` con tres consultas, y tareas repartidas por `journal/` y `domain/`.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-11-tasks_quickadd_y_captura/2-practicas/lab-05-flujo-de-captura
   ```

1. Instala los tres plugins:
   ```bash
   for p in obsidian-tasks-plugin templater-obsidian quickadd; do ../../../../scripts/instalar-plugin.sh $p starter | tail -1; done
   ```
   Salida: tres líneas `Instalado en starter/.obsidian/plugins/...`.

2. En Obsidian: **Manage vaults…** → **Open folder as vault** → la carpeta `starter` de este lab (`bootcamp/week-11-tasks_quickadd_y_captura/2-practicas/lab-05-flujo-de-captura/starter`). Confía en los plugins si te lo pregunta. **Settings → Templater → Trigger Templater on new file creation**: activado.

### Parte A — Capturar en la nota que tienes abierta

3. En **Settings → QuickAdd**, pulsa **New folder** y llámala `Captura`. Dentro de ella, usa **Add choice** (el enlace de la carpeta) → **Capture**, y llama a la choice `Tarea de la nota actual`:
   1. **Capture to active file**: activado.
   2. **Write position**: **Bottom of file**.
   3. **Task**: activado.
   4. **Capture format**: activado con `#task {{VALUE}}`.
   5. **Add to command palette**: activado.

   Comprueba:
   ```bash
   jq -c '.choices[] | select(.type == "Multi") | {name, children: [.choices[].name]}' starter/.obsidian/plugins/quickadd/data.json
   jq -c '.. | objects | select(.name? == "Tarea de la nota actual") | {captureToActiveFile, write: .activeFileWritePosition, task, format: .format.format}' starter/.obsidian/plugins/quickadd/data.json
   ```
   Salida:
   ```text
   {"name":"Captura","children":["Tarea de la nota actual"]}
   {"captureToActiveFile":true,"write":"bottom","task":true,"format":"#task {{VALUE}}"}
   ```
   Una carpeta es una choice de tipo `Multi` que guarda otras en `choices`. Sirve para ordenar la lista de **QuickAdd: Run**; los comandos de la paleta siguen funcionando igual.

4. Abre `domain/Telescopio refractor.md` (desde el explorador de archivos), `Ctrl+P` → **QuickAdd: Tarea de la nota actual**, y escribe `Revisar la colimación del tubo`. Comprueba:
   ```bash
   tail -3 starter/domain/"Telescopio refractor.md"
   ```
   Algo como:
   ```text
   - [ ] #task Engrasar el enfocador 🔽 📅 2026-12-20
   - [ ] #task Comprar una tapa nueva para el objetivo
   - [ ] #task Revisar la colimación del tubo
   ```
   La tarea cae al final de la nota **abierta**, sin decir cuál: la nota es el contexto. Si ejecutas la choice sin una nota abierta, QuickAdd avisa de que no hay archivo activo.

### Parte B — Una nota nueva con su plantilla

5. En la misma carpeta **Captura**, **Add choice** → **Template**, llamada `Nuevo instrumento`: **Template path** `templates/Instrument.md`; **New note location**: **In a specific folder** con `domain`; **File name** vacío; **Open**: activado; **Add to command palette**: activado.

6. Ejecuta **QuickAdd: Nuevo instrumento**. Título: `Barlow 2x`. Templater pregunta la apertura (algo como **Apertura en mm**): escribe `0`. Comprueba:
   ```bash
   vaultcheck prop starter "Barlow 2x" type
   vaultcheck prop starter "Barlow 2x" aperture_mm
   ls starter/domain | wc -l
   ```
   Salida:
   ```text
   "instrument"
   0
   8
   ```
   Abre la nota, descríbela con una frase propia y enlázala desde `Home` como instrumento: `[[Barlow 2x]]`.

### Parte C — La revisión semanal

7. Cuenta las tareas abiertas que no tienen fecha límite, antes de la revisión. Son las 3 del starter más la de la colimación:
   ```bash
   vaultcheck tasks starter --filter '#task' | jq -s 'map(select(.status == " " and (.due | not))) | length'
   ```
   Salida:
   ```text
   4
   ```
   Añade a `maps/Tareas.md` una sección para esta revisión:
   ````markdown
   ## Sin fecha: decidir en la revisión

   ```tasks
   not done
   no due date
   no scheduled date
   group by filename
   ```
   ````
   Es la consulta que la teoría 02 dijo que una consulta por fecha nunca te da. Obsidian muestra solo 2 tareas, no las 4 del comando: **Dibujar la posición de las lunas de Júpiter** y **Anotar la Gran Mancha Roja** no tienen fecha límite, pero sí fecha programada (`⏳`), y la consulta las deja fuera. Quedan **Comprar una tapa nueva para el objetivo** y la de la colimación.

8. Decide sobre dos de ellas. Marca la de la tapa del objetivo con un clic en su casilla, y la de la colimación con **Tasks: Toggle task done**. Comprueba:
   ```bash
   vaultcheck tasks starter --filter '#task' | jq -s --arg hoy "$(date +%F)" 'map(select(.done == $hoy)) | length'
   vaultcheck tasks starter --filter '#task' | jq -s 'map(select(.status == " " and (.due | not) and (.scheduled | not))) | length'
   ```
   Salida:
   ```text
   2
   0
   ```
   Dos tareas cerradas con la fecha de hoy, y ninguna abierta sin fecha: la revisión ha terminado. Esa segunda consulta cuenta lo mismo que tu bloque `tasks`.

### Parte D — Antes de abrir el vault de otra persona

9. Una choice de tipo Macro de QuickAdd ejecuta JavaScript. Antes de abrir un vault ajeno con QuickAdd instalado, mira qué tiene su `data.json`. Con el tuyo:
   ```bash
   jq '[.. | objects | select(.type? == "Macro")] | length' starter/.obsidian/plugins/quickadd/data.json
   jq -r '.. | strings | select(test("\\.js$"))' starter/.obsidian/plugins/quickadd/data.json
   ```
   Salida:
   ```text
   0
   ```
   El primer comando da 0 (ninguna Macro) y el segundo no imprime nada (ninguna ruta a un `.js`). Si un vault ajeno da otro número, no ejecutes sus choices hasta leer el script al que apuntan.

10. Comprueba que el vault queda coherente:
    ```bash
    vaultcheck broken-links starter --strict
    git check-ignore -v starter/.obsidian/plugins/quickadd/main.js | cut -f1
    ```
    Salida:
    ```text
    sin enlaces rotos
    starter/.gitignore:5:.obsidian/plugins/*/main.js
    ```

## Criterios de éxito

- [ ] `data.json` tiene la carpeta `Captura` con una Capture y una Template dentro (pasos 3 y 5).
- [ ] La tarea de la colimación cayó al final de `domain/Telescopio refractor.md` sin que dijeras la nota (paso 4).
- [ ] **Barlow 2x** tiene `type: instrument` y `aperture_mm: 0` (paso 6).
- [ ] Hay dos tareas con `✅` de hoy y ninguna abierta sin fecha (paso 8).
- [ ] Sabes por qué una Macro es el tipo de choice que hay que mirar antes de abrir un vault ajeno (paso 9).

## Reto extra

Crea una choice Capture `Idea al inbox` que escriba cada idea como `- {{VALUE}} ({{DATE:YYYY-MM-DD}})` al final de `inbox/Ideas.md` (crea el archivo si falta). Añade a `maps/Tareas.md` una tarea recurrente semanal, `#task Procesar inbox/Ideas 🔁 every week`, y explica con tus palabras cómo se conectan las dos cosas.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 04 — Depurar tareas y capturas rotas](../lab-04-tareas-y-capturas-rotas/README.md) | [Proyecto — Flujo de captura con QuickAdd y tareas con Tasks](../../3-proyecto/README.md) → |

[↑ Semana 11](../../README.md)
