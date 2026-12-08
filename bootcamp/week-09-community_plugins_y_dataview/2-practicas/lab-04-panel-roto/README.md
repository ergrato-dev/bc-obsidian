# Lab 04 — Depurar un panel roto

⏱ Duración estimada: ~90 min

## Objetivo

Encontrar y arreglar las tres clases de fallo de un panel de Dataview: ajustes del plugin, consultas que no se pueden leer (error de sintaxis) y consultas que se leen pero devuelven otra cosa (texto sin comillas, fuente equivocada, campo que no existe, datos mal escritos).

## Contexto

- Reglas de `FROM`, comillas y `null`: [teoría 03](../../1-teoria/03-fuentes-filtros-y-grupos.md). Ajustes en `data.json`: [teoría 04](../../1-teoria/04-campos-y-consultas-inline.md).
- `starter/maps/Panel roto.md` trae seis consultas y una consulta inline, todas con un fallo. `starter/.obsidian/plugins/dataview/data.json` y `starter/journal/2026-12-05.md` también vienen tocados.
- Regla de este lab: **antes de cambiar una nota desde la terminal, cierra su pestaña en Obsidian**. Si la tiene abierta, puede guardar su versión encima de la tuya.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-09-community_plugins_y_dataview/2-practicas/lab-04-panel-roto
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí.

1. Instala Dataview en el vault del lab con el script del bootcamp (los mismos pasos que hiciste a mano en el lab 01):
   ```bash
   ../../../../scripts/instalar-plugin.sh dataview starter
   ```
   Salida:
   ```text
   Descargando dataview 0.5.68 de github.com/blacksmithgu/obsidian-dataview
   main.js: OK
   manifest.json: OK
   styles.css: OK
   Instalado en starter/.obsidian/plugins/dataview
   ```

2. En Obsidian: **Manage vaults…** → **Open folder as vault** → la carpeta `starter` de este lab (`bootcamp/week-09-community_plugins_y_dataview/2-practicas/lab-04-panel-roto/starter`). Si Obsidian pregunta si confías en el autor del vault, elige confiar y activar los plugins (algo como **Trust author and enable plugins**). Si no pregunta: **Settings → Community plugins → Turn on community plugins** y comprueba que **Dataview** está activado en **Installed plugins**.

   El starter ya traía `data.json`; el script solo añade el código:
   ```bash
   ls starter/.obsidian/plugins/dataview
   ```
   Salida:
   ```text
   data.json
   main.js
   manifest.json
   styles.css
   ```

3. Abre **Panel roto** en **Reading view** (`Ctrl+E`, `Cmd+E` en macOS) y recórrelo. Anota qué ves en cada sección antes de seguir. Después cierra la pestaña.

### Parte A — Ajustes del plugin

4. La primera frase muestra `= this.file.name` como código en lugar de **Panel roto**. La consulta inline está bien escrita; mira los ajustes:
   ```bash
   jq . starter/.obsidian/plugins/dataview/data.json
   ```
   Salida:
   ```json
   {
     "enableInlineDataview": false,
     "enableDataviewJs": false,
     "inlineQueryPrefix": "="
   }
   ```
   Las consultas inline están apagadas. Arréglalo en la interfaz: **Settings → Dataview** → activa las consultas inline (**Enable Inline Queries**). Comprueba:
   ```bash
   jq '.enableInlineDataview' starter/.obsidian/plugins/dataview/data.json
   ```
   Salida:
   ```text
   true
   ```
   Al guardar, Dataview escribe en `data.json` todos sus ajustes, no solo los tres que había.

### Parte B — Consultas que no se pueden leer

5. Lista las consultas del panel, una por línea (` | ` separa las líneas de cada consulta):
   ```bash
   vaultcheck blocks starter --folder maps --lang dataview | jq -r '.code | rtrimstr("\n") | gsub("\n"; " | ")'
   ```
   Salida:
   ```text
   LIST | FRON "domain"
   TABLE type, status | FROM domain
   LIST | FROM "domain" | WHERE status = draft
   LIST | FROM "#topic/solar-system"
   TABLE aperture | FROM "domain" | WHERE type = "instrument"
   TASK | FROM "journal" | WHERE !completed
   ```

6. Las secciones 1 y 2 mostraban un recuadro de error en lugar de un resultado. Algo como:
   ```text
   Dataview: Error:
   -- PARSING FAILED --------------------------------------------------

   > 2 | FROM domain
       |      ^

   Expected one of the following:
   ...
   ```
   La flecha señala dónde dejó de entender. Saca la fuente de cada consulta:
   ```bash
   vaultcheck blocks starter --folder maps --lang dataview | jq -r '.code | capture("FROM (?<f>[^\n]*)").f'
   ```
   Salida:
   ```text
   domain
   "domain"
   "#topic/solar-system"
   "domain"
   "journal"
   ```
   Seis consultas y cinco fuentes: la primera no tiene `FROM`, porque está escrito `FRON`. Dataview lee `FRON` como un campo para `LIST` y no sabe qué hacer con `"domain"`. La primera fuente de la lista, `domain`, es la de la consulta 2: una carpeta sin comillas, que no es ninguna fuente válida.

### Parte C — Consultas que se leen pero mienten

7. La sección 3 (**Borradores**) decía algo como `Dataview: No results to show for list query.` Busca texto sin comillas detrás de `=`:
   ```bash
   vaultcheck blocks starter --folder maps --lang dataview | jq -r '.code | scan("= [a-z][a-z_]*")'
   ```
   Salida:
   ```text
   = draft
   ```
   Sin comillas, `draft` es un campo que no existe (`null`): ninguna nota tiene `status` igual a `null`.

8. La sección 4 (**Sistema solar**) también salía vacía. Entre comillas, `"#topic/solar-system"` es una **carpeta**:
   ```bash
   ls starter
   ```
   Salida:
   ```text
   Home.md
   attachments
   domain
   inbox
   journal
   maps
   ```
   No hay ninguna carpeta con ese nombre. Los tags van sin comillas.

9. La sección 5 (**Instrumentos**) daba tres filas con un guion en cada celda de `aperture`. Lista las properties que existen de verdad:
   ```bash
   grep -h '^[a-z_]*:' starter/domain/*.md | cut -d: -f1 | sort -u
   ```
   Salida:
   ```text
   aperture_mm
   cover
   created
   magnitude
   status
   tags
   type
   ```
   `aperture` no está: la property es `aperture_mm`.

10. La sección 6 (**Tareas pendientes**) solo mostraba 2 tareas, y el diario tiene 4 pendientes. Compara lo que parece una tarea con lo que es una tarea:
    ```bash
    grep -nE '^\s*[-*+]\s*\[' starter/journal/*.md
    grep -nE '^\s*[-*+] \[.\] ' starter/journal/*.md
    ```
    Salida:
    ```text
    starter/journal/2026-11-28.md:11:- [x] Limpiar los oculares
    starter/journal/2026-11-28.md:12:- [ ] Probar el [[Filtro lunar]] en luna llena
    starter/journal/2026-12-01.md:11:- [x] Revisar el pronóstico de nubes
    starter/journal/2026-12-01.md:12:- [ ] Dibujar la posición de las lunas de [[Júpiter]]
    starter/journal/2026-12-05.md:11:-[ ] Buscar las [[Pléyades]] con los [[Binoculares 10x50]]
    starter/journal/2026-12-05.md:12:- [] Ver los anillos de [[Saturno]] antes de que se ponga
    starter/journal/2026-11-28.md:11:- [x] Limpiar los oculares
    starter/journal/2026-11-28.md:12:- [ ] Probar el [[Filtro lunar]] en luna llena
    starter/journal/2026-12-01.md:11:- [x] Revisar el pronóstico de nubes
    starter/journal/2026-12-01.md:12:- [ ] Dibujar la posición de las lunas de [[Júpiter]]
    ```
    El primer `grep` encuentra 6 líneas; el segundo, que exige el formato exacto, 4. A `-[ ]` le falta el espacio tras el guion; a `- []`, el espacio dentro de los corchetes. La consulta estaba bien: el fallo estaba en los datos.

### Parte D — Arreglar y comprobar

11. Con las pestañas de **Panel roto** y **2026-12-05** cerradas, arregla las cinco consultas y las dos tareas:
    ```bash
    sed -i 's/^FRON /FROM /; s/^FROM domain$/FROM "domain"/; s/status = draft$/status = "draft"/; s|^FROM "#topic/solar-system"$|FROM #topic/solar-system|; s/^TABLE aperture$/TABLE aperture_mm/' "starter/maps/Panel roto.md"
    sed -i 's/^-\[ \] /- [ ] /; s/^- \[\] /- [ ] /' starter/journal/2026-12-05.md
    ```
    (sin salida)

12. Repite los diagnósticos. Las fuentes:
    ```bash
    vaultcheck blocks starter --folder maps --lang dataview | jq -r '.code | capture("FROM (?<f>[^\n]*)").f'
    ```
    Salida:
    ```text
    "domain"
    "domain"
    "domain"
    #topic/solar-system
    "domain"
    "journal"
    ```
    Seis fuentes para seis consultas. El comando del paso 7 ya no imprime nada, y las tareas pendientes son 4:
    ```bash
    grep -cE '^\s*[-*+] \[ \] ' starter/journal/*.md
    ```
    Salida:
    ```text
    starter/journal/2026-11-28.md:1
    starter/journal/2026-12-01.md:1
    starter/journal/2026-12-05.md:2
    ```

13. Abre **Panel roto** en Reading view: la frase dice **Panel roto**; la sección 1 lista 7 notas; la 2, una tabla de 7 filas; la 3, estos borradores:
    ```bash
    grep -l '^status: draft' starter/domain/*.md
    ```
    Salida:
    ```text
    starter/domain/Filtro lunar.md
    starter/domain/Júpiter.md
    starter/domain/Saturno.md
    ```
    La 4 muestra **Júpiter**, **Luna** y **Saturno**; la 5, 50 y 80 en `aperture_mm` (y un guion en **Filtro lunar**, que no tiene apertura); la 6, 4 tareas.

## Criterios de éxito

- [ ] `enableInlineDataview` es `true` y la consulta inline muestra el nombre de la nota (paso 4).
- [ ] Puedes explicar por qué `FRON` y `FROM domain` dan error de sintaxis y `FROM "#topic/solar-system"` no (pasos 6 y 8).
- [ ] El comando del paso 7 no imprime nada y las seis consultas tienen fuente (paso 12).
- [ ] La sección 6 muestra las 4 tareas pendientes (pasos 10 a 13).
- [ ] Puedes clasificar cada fallo: ajuste, sintaxis, lógica o datos.

## Reto extra

Rompe tú una consulta de otra manera (por ejemplo, `SORT` antes de `FROM`, o `GROUP BY` sin campo), lee el mensaje de Dataview y escribe en una frase qué te dice la flecha. Deshaz el cambio.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 03 — Fuentes, tareas y grupos](../lab-03-fuentes-tareas-y-grupos/README.md) | [Lab 05 — Campos inline, consultas inline y `this`](../lab-05-campos-y-consultas-inline/README.md) → |

[↑ Semana 09](../../README.md)
