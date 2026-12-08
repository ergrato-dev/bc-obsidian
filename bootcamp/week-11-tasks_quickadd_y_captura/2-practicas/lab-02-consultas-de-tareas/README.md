# Lab 02 — Consultas de tareas

⏱ Duración estimada: ~90 min

## Objetivo

Escribir consultas `tasks` en una página de `maps/`, y entender cada una: qué filtra, qué deja fuera sin avisar, cómo se agrupa y qué hace Tasks cuando no entiende una línea.

## Contexto

- Filtros, orden, agrupación y `explain`: [teoría 02](../../1-teoria/02-consultas-de-tareas.md).
- `starter/` es el vault del final del lab 01: tareas con `#task` en las tres dailies, y algunas más repartidas por `domain/` (con fechas, una prioridad, una cancelada y una lista de comprobación que no es tarea). Los ajustes de Tasks ya traen el filtro global `#task`.
- Las consultas no se pueden ejecutar desde la terminal, pero cada resultado se puede **predecir** con `vaultcheck tasks` y `jq`: si la predicción y Obsidian coinciden, has entendido la consulta. Usarás fechas absolutas para que el resultado sea el mismo hoy y dentro de un mes.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-11-tasks_quickadd_y_captura/2-practicas/lab-02-consultas-de-tareas
   ```

1. Instala Tasks:
   ```bash
   ../../../../scripts/instalar-plugin.sh obsidian-tasks-plugin starter
   ```
   Salida: las cuatro líneas del lab 01 (`Descargando...`, tres `OK` y `Instalado en starter/.obsidian/plugins/obsidian-tasks-plugin`).

2. En Obsidian: **Manage vaults…** → **Open folder as vault** → la carpeta `starter` de este lab (`bootcamp/week-11-tasks_quickadd_y_captura/2-practicas/lab-02-consultas-de-tareas/starter`). Confía en los plugins si te lo pregunta.

### Parte A — La primera consulta

3. Clic derecho sobre la carpeta `maps` → **New note** → `Tareas`. Pega este texto:
   ````markdown
   ---
   type: moc
   ---
   # Tareas

   Las tareas del vault llevan #task y viven en la nota donde nacen; esta página solo las consulta.

   ## Pendientes por nota

   ```tasks
   not done
   ```
   ````
   En **Reading view** (`Ctrl+E` / `Cmd+E`) aparece una lista de tareas con un total al pie (algo como `9 tasks`). Predice ese número desde la terminal:
   ```bash
   vaultcheck tasks starter --filter '#task' | jq -s 'map(select(.status == " ")) | length'
   ```
   Salida:
   ```text
   9
   ```
   `not done` deja pasar las tareas con `[ ]`. Quedan fuera las hechas (`[x]`) y la cancelada (`[-]`).

4. Añade `sort by due` debajo de `not done`. Las tareas con fecha pasan arriba, de la más próxima a la más lejana, y las que no tienen fecha quedan al final.

### Parte B — Filtrar por fecha, y lo que desaparece

5. Añade `due before 2026-12-12` debajo de `not done`. Predice el resultado:
   ```bash
   vaultcheck tasks starter --filter '#task' | jq -s 'map(select(.status == " " and .due and .due < "2026-12-12")) | length'
   ```
   Salida:
   ```text
   3
   ```
   Obsidian muestra 3 tareas. Fíjate en lo que falta: antes había 9.

6. Las otras 6 se dividen en dos grupos: las que vencen más tarde y las que no tienen fecha límite. Cuenta las segundas:
   ```bash
   vaultcheck tasks starter --filter '#task' | jq -s 'map(select(.status == " " and (.due | not))) | length'
   ```
   Salida:
   ```text
   3
   ```
   **«Comprar una tapa nueva para el objetivo»** no tiene fecha y no aparece: `due before ...` es falso para una tarea sin fecha. Una consulta por fecha nunca te dirá qué tareas no tienen. Para verlas, haz una consulta aparte con `not done` y `no due date`.

### Parte C — Agrupar, explicar y equivocarse

7. Sustituye el bloque por este y mira el resultado en **Reading view**:
   ````markdown
   ```tasks
   not done
   group by filename
   sort by due
   ```
   ````
   Cada nota con tareas abiertas es un encabezado. Predice los encabezados:
   ```bash
   vaultcheck tasks starter --filter '#task' | jq -rs 'map(select(.status == " ")) | group_by(.file) | map("\(length) \(.[0].file)") | .[]'
   ```
   Salida:
   ```text
   1 domain/Júpiter.md
   1 domain/Luna.md
   2 domain/Telescopio refractor.md
   1 journal/2026-11-28.md
   2 journal/2026-12-01.md
   2 journal/2026-12-05.md
   ```
   Seis encabezados, con las mismas cantidades.

8. Añade una línea `explain` al final del bloque. Bajo la lista aparece un texto que repite, línea a línea, cómo ha entendido Tasks la consulta (algo como `not done`, `group by filename`, `sort by due`). Quita la línea `explain`: es una herramienta de depuración, no parte de la página.

9. Rompe la consulta a propósito: cambia `not done` por `not donee`. En lugar de la lista aparece un mensaje de error (algo como `Tasks query: do not understand query`) con la línea que no entiende. Una sola línea mala invalida el bloque entero, no solo esa condición. Arréglala.

### Parte D — Hechas, listas y presentación

10. Añade a la página una segunda sección con las hechas desde el 30 de noviembre:
    ````markdown
    ## Hecho desde el 30 de noviembre

    ```tasks
    done after 2026-11-30
    sort by done reverse
    ```
    ````
    Predice:
    ```bash
    vaultcheck tasks starter --filter '#task' | jq -s 'map(select(.status == "x" and .done > "2026-11-30")) | length'
    ```
    Salida:
    ```text
    1
    ```
    Es **Revisar el pronóstico de nubes**, cerrada el 2026-12-01. **Limpiar los oculares** se cerró el 28 de noviembre y queda fuera, y la cancelada tiene `❌`, no `✅`.

11. Abre `domain/Binoculares 10x50.md`: tiene dos casillas, **Correas ajustadas** y **Tapas en la bolsa**, y no aparecen en ninguna consulta. Cuenta la diferencia:
    ```bash
    vaultcheck tasks starter | jq -s length
    vaultcheck tasks starter --filter '#task' | jq -s length
    ```
    Salida:
    ```text
    14
    12
    ```
    Las dos casillas sin `#task` son listas de comprobación: Obsidian las dibuja, pero Tasks las ignora gracias al filtro global.

12. Añade una tercera sección con las más urgentes en formato compacto:
    ````markdown
    ## Vencen antes del 20 de diciembre

    ```tasks
    not done
    due before 2026-12-20
    sort by due
    short mode
    ```
    ````
    Con `short mode` cada tarea ocupa una línea, con los iconos de los campos y sin el texto de las fechas.

13. Enlaza la página desde **Home**: en `Home.md`, debajo de `- [[Mapa del cielo]]: qué mirar esta temporada.`, escribe:
    ```markdown
    - [[Tareas]]: lo que queda por hacer.
    ```
    Comprueba que el vault sigue sin enlaces rotos, y los bloques de la página:
    ```bash
    vaultcheck broken-links starter --strict
    vaultcheck blocks starter --lang tasks --folder maps | jq -s length
    ```
    Salida:
    ```text
    sin enlaces rotos
    3
    ```

## Criterios de éxito

- [ ] `maps/Tareas.md` tiene tres bloques `tasks` y sabes decir qué muestra cada uno (pasos 3, 10 y 12).
- [ ] Obsidian muestra 3 tareas con `due before 2026-12-12` y sabes por qué faltan las otras 6 (pasos 5 y 6).
- [ ] La consulta agrupada tiene seis encabezados con las cantidades del paso 7.
- [ ] Sabes qué hace `explain` y qué pasa con una línea que Tasks no entiende (pasos 8 y 9).
- [ ] Sabes por qué las casillas de **Binoculares 10x50** no salen en ninguna consulta (paso 11).

## Reto extra

Escribe una consulta que muestre solo las tareas sin fecha límite y sin fecha programada, `not done`, `no due date` y `no scheduled date`. Predice cuántas son con `vaultcheck tasks` y `jq` antes de abrir Obsidian.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 01 — Instalar Tasks y primeras tareas](../lab-01-instalar-tasks/README.md) | [Lab 03 — QuickAdd: tres choices de captura](../lab-03-quickadd/README.md) → |

[↑ Semana 11](../../README.md)
