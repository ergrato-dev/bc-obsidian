# Lab 05 — Campos inline, consultas inline y `this`

⏱ Duración estimada: ~90 min

## Objetivo

Añadir datos en el cuerpo de las notas con campos inline (de línea, entre corchetes y entre paréntesis, también en tareas), consultarlos, mostrar valores sueltos con consultas inline y escribir una consulta con `this` que sirve igual en cualquier nota.

## Contexto

- Campos inline, consultas inline, `this` y ajustes: [teoría 04](../../1-teoria/04-campos-y-consultas-inline.md).
- El diario de `starter/journal/` no tiene aún datos de cada noche. Vas a añadir `seeing` (calidad del cielo, de 1 a 5) y `temperature` (grados).
- Escribe en Obsidian, en **Live Preview**; la terminal solo comprueba.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-09-community_plugins_y_dataview/2-practicas/lab-05-campos-y-consultas-inline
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

2. En Obsidian: **Manage vaults…** → **Open folder as vault** → la carpeta `starter` de este lab (`bootcamp/week-09-community_plugins_y_dataview/2-practicas/lab-05-campos-y-consultas-inline/starter`). Si Obsidian pregunta si confías en el autor del vault, elige confiar y activar los plugins (algo como **Trust author and enable plugins**). Si no pregunta: **Settings → Community plugins → Turn on community plugins** y comprueba que **Dataview** está activado en **Installed plugins**.

### Parte A — Campos inline

3. Abre `journal/2026-11-28` y añade, debajo del primer párrafo y con una línea en blanco entre ambos:
   ```markdown
   seeing:: 3
   Hizo frío: [temperature:: -3] grados a medianoche.
   ```
   En `journal/2026-12-01`:
   ```markdown
   seeing:: 4
   Sin viento, [temperature:: 2] grados.
   ```
   En `journal/2026-12-05`:
   ```markdown
   seeing:: 1
   ```
   En Reading view los campos se ven resaltados, con su clave. Comprueba desde la terminal:
   ```bash
   vaultcheck fields starter --folder journal
   ```
   Salida:
   ```text
   journal/2026-11-28.md	seeing
   journal/2026-11-28.md	temperature
   journal/2026-12-01.md	seeing
   journal/2026-12-01.md	temperature
   journal/2026-12-05.md	seeing
   ```

4. Prueba el error típico. En `2026-12-05`, añade otra línea `seeing: 2` (un solo `:`) y repite el comando: la salida no cambia. Con un `:` es una frase, no un campo. Borra esa línea.

5. Crea `maps/Panel.md`:
   ~~~markdown
   # Panel

   ## Noches

   ```dataview
   TABLE seeing AS "Seeing", temperature AS "Temperatura"
   FROM "journal"
   SORT seeing DESC
   ```
   ~~~
   Tres filas: **2026-12-01** (4, 2), **2026-11-28** (3, -3) y **2026-12-05** (1 y un guion, porque no anotaste temperatura). Añade `WHERE seeing >= 3` antes de `SORT`: quedan dos noches. Dataview leyó `3` y `-3` como números, por eso compara y ordena bien.

6. La forma entre paréntesis oculta la clave al leer. En `2026-12-05`, añade:
   ```markdown
   Me quedé leyendo hasta las (end_time:: 23:30).
   ```
   En Reading view la frase termina en `23:30`, sin `end_time`. Para Dataview es un campo como los demás:
   ```bash
   vaultcheck fields starter --folder journal | grep end_time
   ```
   Salida:
   ```text
   journal/2026-12-05.md	end_time
   ```

7. Campos en tareas. En `2026-12-01`, cambia la tarea pendiente para que tenga fecha límite:
   ```markdown
   - [ ] Dibujar la posición de las lunas de [[Júpiter]] [due:: 2026-12-10]
   ```
   Y en `2026-12-05`, la primera:
   ```markdown
   - [ ] Buscar las [[Pléyades]] con los [[Binoculares 10x50]] [due:: 2026-12-08]
   ```
   Añade al panel:
   ~~~markdown
   ## Con fecha límite

   ```dataview
   TASK
   FROM "journal"
   WHERE !completed and due
   SORT due ASC
   ```
   ~~~
   Dos tareas, la de las **Pléyades** primero. `WHERE due` deja fuera las tareas sin `due`: un `null` cuenta como falso. `due` pertenece a la tarea, y Dataview además lo copia a su nota: `TABLE due FROM "journal"` muestra la fecha en las filas de **2026-12-01** y **2026-12-05**.

### Parte B — Consultas inline y `this`

8. Abre **Luna** y añade al final:
   ```markdown
   ## Ficha

   - Nota: `= this.file.name`
   - Magnitud: `= this.magnitude`
   - Notas que la enlazan: `= length(this.file.inlinks)`
   ```
   Saca el cursor de cada línea: algo como `Luna`, `-12.7` y `6`. Compara la última con:
   ```bash
   vaultcheck backlinks starter Luna | wc -l
   ```
   Salida:
   ```text
   6
   ```

9. Copia la sección **Ficha** tal cual en **Júpiter**. Sin cambiar nada, dice **Júpiter**, `-2.5` y sus propios enlaces: `this` es siempre la nota donde está la consulta.

10. Ahora una consulta de bloque con `this`. Añade a **Luna**, debajo de **Ficha**:
    ~~~markdown
    ## Noches en el diario

    ```dataview
    LIST seeing
    FROM [[]]
    WHERE file.folder = "journal"
    ```
    ~~~
    Una noche: **2026-11-28**, con su seeing 3. Cópiala en **Júpiter**: muestra **2026-12-01**. Comprueba qué notas del diario enlazan a cada una:
    ```bash
    vaultcheck backlinks starter Luna | grep journal
    vaultcheck backlinks starter Júpiter | grep journal
    ```
    Salida:
    ```text
    journal/2026-11-28.md
    journal/2026-12-01.md
    ```

11. En Home, añade una línea con valores de otras notas:
    ```markdown
    Hoy es `= date(today)`. Objetivo de la próxima noche: [[Luna]], magnitud `= [[Luna]].magnitude`.
    ```

### Parte C — Ajustes

12. **Settings → Dataview**: desactiva las consultas inline (**Enable Inline Queries**). Vuelve a **Luna**: la **Ficha** muestra el código. Comprueba:
    ```bash
    jq '{enableInlineDataview, inlineQueryPrefix}' starter/.obsidian/plugins/dataview/data.json
    ```
    Salida:
    ```json
    {
      "enableInlineDataview": false,
      "inlineQueryPrefix": "="
    }
    ```
    Vuelve a activarlas. Las consultas de bloque no dependen de ese ajuste.

13. Cuenta lo que añadiste:
    ```bash
    grep -rlE --include='*.md' '`=[^`]+`' starter | sort
    ```
    Salida:
    ```text
    starter/Home.md
    starter/domain/Júpiter.md
    starter/domain/Luna.md
    ```

## Criterios de éxito

- [ ] `vaultcheck fields starter --folder journal` lista `seeing` en las tres noches y `temperature` en dos (paso 3).
- [ ] **Noches** ordena por seeing y el filtro `seeing >= 3` deja dos (paso 5).
- [ ] **Con fecha límite** muestra dos tareas ordenadas por `due` (paso 7).
- [ ] La **Ficha** y **Noches en el diario** funcionan sin cambios en **Luna** y en **Júpiter** (pasos 8 a 10).
- [ ] Puedes explicar cuándo pondrías un dato en el frontmatter y cuándo en un campo inline.

## Reto extra

Crea `maps/Noches.base` con un filtro `file.inFolder("journal")` y añade la columna `seeing`. Sale vacía: Bases no lee campos inline. Pasa `seeing` al frontmatter de una noche y mira cómo aparece en la base y sigue apareciendo en la tabla de Dataview.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 04 — Depurar un panel roto](../lab-04-panel-roto/README.md) | [Proyecto — Dashboards con consultas DQL](../../3-proyecto/README.md) → |

[↑ Semana 09](../../README.md)
