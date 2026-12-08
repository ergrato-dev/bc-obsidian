# Lab 04 — Depurar tareas y capturas rotas

⏱ Duración estimada: ~90 min

## Objetivo

Encontrar y arreglar ocho fallos de un vault con tareas y choices de QuickAdd: cinco están en las notas y en la consulta, tres en el `data.json` de QuickAdd. Ninguno da un error visible al escribirlo: las tareas desaparecen de las consultas y las capturas escriben donde no debes, o no escriben.

## Contexto

- Campos al final de la línea, filtro global y consultas: [teoría 01](../../1-teoria/01-tasks.md) y [teoría 02](../../1-teoria/02-consultas-de-tareas.md). Choices y formato: [teoría 03](../../1-teoria/03-captura-con-quickadd.md).
- `starter/` es el vault del lab 03 con ocho fallos metidos a propósito. El filtro global es `#task`.
- Método: **primero un comando que enseñe el fallo en el disco, después el arreglo, después el mismo comando sin salida**. Los comandos de diagnóstico están en los pasos 3 a 9 y, al final, los vuelves a correr todos juntos.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-11-tasks_quickadd_y_captura/2-practicas/lab-04-tareas-y-capturas-rotas
   ```

1. Instala los tres plugins:
   ```bash
   for p in obsidian-tasks-plugin templater-obsidian quickadd; do ../../../../scripts/instalar-plugin.sh $p starter | tail -1; done
   ```
   Salida: tres líneas `Instalado en starter/.obsidian/plugins/...`.

2. En Obsidian: **Manage vaults…** → **Open folder as vault** → la carpeta `starter` de este lab (`bootcamp/week-11-tasks_quickadd_y_captura/2-practicas/lab-04-tareas-y-capturas-rotas/starter`). Confía en los plugins si te lo pregunta.

### Parte A — Las tareas

3. **Fallo 1.** Una tarea con la casilla mal escrita:
   ```bash
   grep -rnE '^[ ]*- \[\]' starter --include='*.md'
   ```
   Salida:
   ```text
   starter/journal/2026-12-05.md:15:- [] #task Cargar la batería del buscador 📅 2026-12-11
   ```
   Una casilla necesita un espacio dentro: `[ ]`. Con `[]` Obsidian no la dibuja como casilla y Tasks no la ve. Corrige la línea en `journal/2026-12-05.md`.

4. **Fallo 2.** Una tarea que no es tarea:
   ```bash
   grep -rnE '^[ ]*- \[.\] ' starter --include='*.md' | grep -v '#task' | grep -E '📅|⏳|🛫|✅'
   ```
   Salida:
   ```text
   starter/journal/2026-12-05.md:16:- [ ] Llamar al club de astronomía 📅 2026-12-11
   ```
   Tiene fecha pero no `#task`: Tasks la trata como casilla suelta y ninguna consulta la muestra. Es una tarea de verdad: añádele `#task` detrás de la casilla.

5. **Fallos 3 y 4.** Fechas que Tasks no lee:
   ```bash
   vaultcheck tasks starter --filter '#task' | jq -r 'select(((.text | test("📅")) and (.due | not)) or .invalid) | "\(.file):\(.line)"'
   ```
   Salida:
   ```text
   journal/2026-12-05.md:17
   journal/2026-12-05.md:18
   ```
   La línea 17 tiene `📅 2026-12-10 de la noche`: hay texto detrás de la fecha, así que no cuenta como campo. Escríbela como `Revisar el pronóstico de la noche 📅 2026-12-10`. La línea 18 tiene `2026-13-02`: no existe el mes 13. Ponle `2026-12-13`. Después del arreglo, el comando no imprime nada.

6. **Fallo 5.** Una consulta con un error de escritura:
   ```bash
   vaultcheck blocks starter --lang tasks | jq -r .code | grep -vE '^(not done|done|sort by (due|done)( reverse)?|group by (filename|due)|due (before|after|on) [0-9-]+|done (before|after|on) [0-9-]+|short mode|explain|)$'
   ```
   Salida:
   ```text
   due befor 2026-12-20
   ```
   El comando enseña las líneas de los bloques `tasks` que no son ninguna de las que conoces. En Obsidian, ese bloque, en `maps/Tareas.md`, muestra un error (algo como `do not understand query`) en vez de la lista. Corrige `befor` en `maps/Tareas.md` y comprueba en **Reading view** que la lista vuelve.

### Parte B — QuickAdd

7. **Fallo 6.** Una choice de tareas que escribe tareas que Tasks no ve:
   ```bash
   g=$(jq -r .globalFilter starter/.obsidian/plugins/obsidian-tasks-plugin/data.json); jq -r --arg g "$g" '.choices[] | select(.type == "Capture" and .task == true and (.format.format | contains($g) | not)) | .name' starter/.obsidian/plugins/quickadd/data.json
   ```
   Salida:
   ```text
   Nueva tarea
   ```
   Su **Capture format** no contiene el filtro global, así que cada tarea capturada nacería sin `#task`. En **Settings → QuickAdd**, abre **Nueva tarea** y pon:
   ```text
   #task {{VALUE}} 📅 {{VDATE:fecha límite,YYYY-MM-DD}}
   ```
   Vuelve a correr el comando: sin salida.

8. **Fallo 7.** Una choice que apunta a un encabezado que no existe:
   ```bash
   jq -r '.choices[] | select(.type == "Capture") | .insertAfter.after' starter/.obsidian/plugins/quickadd/data.json | while IFS= read -r h; do grep -qxF "$h" starter/templates/Daily.md || echo "falta en Daily.md: $h"; done
   ```
   Salida:
   ```text
   falta en Daily.md: ## Aprendi
   ```
   **Anotar en el diario** inserta bajo `## Aprendi`, sin tilde, y la plantilla `Daily` tiene `## Aprendí`. Esta choice tiene **Create line if not found** desactivado, así que, en vez de crear otro encabezado (lab 03, paso 6), falla con un aviso (algo como `Unable to find insert after line`). Corrige **Insert after** a `## Aprendí` y deja desactivado **Create line if not found**: es mejor que falle a que escriba donde no debe.

9. **Fallo 8.** Una choice que apunta a una plantilla que no existe:
   ```bash
   jq -r '.choices[] | select(.type == "Template") | .templatePath' starter/.obsidian/plugins/quickadd/data.json | while IFS= read -r t; do test -f "starter/$t" || echo "falta $t"; done
   ```
   Salida:
   ```text
   falta templates/Objeto.md
   ```
   La plantilla se llama `Object.md`, no `Objeto.md`. Corrige **Template path** en **Nuevo objeto**.

### Parte C — Todo junto

10. Con todo arreglado, ejecuta cada choice una vez (`Ctrl+P` → **QuickAdd: Anotar en el diario** con el texto `Prueba del diario`, **QuickAdd: Nueva tarea** con `tomorrow` y **QuickAdd: Nuevo objeto**) y comprueba:
    ```bash
    grep -A1 '^## Aprendí' starter/journal/$(date +%F).md | tail -1
    vaultcheck tasks starter --filter '#task' --folder journal | tail -1 | jq -r '"\(.file):\(.line) [\(.status)] due=\(.due // "-") done=\(.done // "-")"'
    ls starter/domain | wc -l
    ```
    Algo como (tu línea, la tarea de hoy con la fecha de mañana y una nota más en `domain/`):
    ```text
    - Prueba del diario (21:55)
    journal/2026-12-08.md:20 [ ] due=2026-12-09 done=-
    8
    ```
    Algo como (la tarea de hoy, con la fecha de mañana, y una nota más en `domain/`):
    ```text
    journal/2026-12-08.md:19 [ ] due=2026-12-09 done=-
    11
    ```

11. Corre la **batería** completa: los comandos de los pasos 3 a 9, en este orden, y comprueba que ninguno imprime nada:
    ```bash
    grep -rnE '^[ ]*- \[\]' starter --include='*.md'
    grep -rnE '^[ ]*- \[.\] ' starter --include='*.md' | grep -v '#task' | grep -E '📅|⏳|🛫|✅'
    vaultcheck tasks starter --filter '#task' | jq -r 'select(((.text | test("📅")) and (.due | not)) or .invalid) | "\(.file):\(.line)"'
    vaultcheck blocks starter --lang tasks | jq -r .code | grep -vE '^(not done|done|sort by (due|done)( reverse)?|group by (filename|due)|due (before|after|on) [0-9-]+|done (before|after|on) [0-9-]+|short mode|explain|)$'
    g=$(jq -r .globalFilter starter/.obsidian/plugins/obsidian-tasks-plugin/data.json); jq -r --arg g "$g" '.choices[] | select(.type == "Capture" and .task == true and (.format.format | contains($g) | not)) | .name' starter/.obsidian/plugins/quickadd/data.json
    jq -r '.choices[] | select(.type == "Capture") | .insertAfter.after' starter/.obsidian/plugins/quickadd/data.json | while IFS= read -r h; do grep -qxF "$h" starter/templates/Daily.md || echo "falta en Daily.md: $h"; done
    jq -r '.choices[] | select(.type == "Template") | .templatePath' starter/.obsidian/plugins/quickadd/data.json | while IFS= read -r t; do test -f "starter/$t" || echo "falta $t"; done
    vaultcheck broken-links starter --strict
    ```
    Salida: solo la última línea,
    ```text
    sin enlaces rotos
    ```

## Criterios de éxito

- [ ] Los ocho fallos están arreglados y la batería del paso 11 no imprime nada, salvo `sin enlaces rotos`.
- [ ] Sabes explicar por qué `- [] #task ...` y `📅 2026-12-10 de la noche` desaparecen de las consultas sin dar error (pasos 3 y 5).
- [ ] Sabes por qué conviene dejar **Create line if not found** desactivado en una choice que apunta a una plantilla (paso 8).
- [ ] `vaultcheck tasks` lee 16 tareas con `#task` antes de ejecutar las choices (batería del paso 11 y `vaultcheck tasks starter --filter '#task' | jq -s length`).

## Reto extra

Escribe un octavo comando de diagnóstico que avise de una tarea hecha (`[x]`) sin fecha `✅`. Pista: `vaultcheck tasks` y `jq` con `select(.status == "x" and (.done | not))`. Pruébalo marcando una tarea a mano con un editor de texto.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 03 — QuickAdd: tres choices de captura](../lab-03-quickadd/README.md) | [Lab 05 — Un flujo de captura completo](../lab-05-flujo-de-captura/README.md) → |

[↑ Semana 11](../../README.md)
