# Lab 02 — LIST y TABLE

⏱ Duración estimada: ~90 min

## Objetivo

Construir paso a paso un panel de consultas `LIST` y `TABLE`: columnas, títulos con `AS`, filtros con `WHERE`, orden, límite, campos implícitos `file.*` y funciones, y comprobar cada resultado contra los archivos.

## Contexto

- Tipos de consulta y campos implícitos: [teoría 02](../../1-teoria/02-dataview-y-dql.md). `WHERE`, `SORT` y funciones: [teoría 03](../../1-teoria/03-fuentes-filtros-y-grupos.md).
- `starter/` es el vault de astronomía: 7 notas en `domain/` con `type`, `status`, `created` y, según el tipo, `magnitude` o `aperture_mm`.
- Todas las consultas van en una nota nueva, `maps/Panel.md`. Escribe cada bloque debajo del anterior, con su encabezado `##`: al final tendrás un panel completo.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-09-community_plugins_y_dataview/2-practicas/lab-02-list-y-table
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

2. En Obsidian: **Manage vaults…** → **Open folder as vault** → la carpeta `starter` de este lab (`bootcamp/week-09-community_plugins_y_dataview/2-practicas/lab-02-list-y-table/starter`). Si Obsidian pregunta si confías en el autor del vault, elige confiar y activar los plugins (algo como **Trust author and enable plugins**). Si no pregunta: **Settings → Community plugins → Turn on community plugins** y comprueba que **Dataview** está activado en **Installed plugins**.

3. Crea `maps/Panel.md` (clic derecho sobre `maps` → **New note** → `Panel`) con este contenido:
   ~~~markdown
   # Panel

   ## Estado de cada nota

   ```dataview
   LIST status
   FROM "domain"
   ```
   ~~~
   Cada elemento muestra el enlace y su `status`, algo como `Luna: done`. La expresión detrás de `LIST` se escribe junto a cada nota.

4. Añade una tabla:
   ~~~markdown
   ## Catálogo

   ```dataview
   TABLE type, status, created
   FROM "domain"
   SORT created DESC
   ```
   ~~~
   Siete filas, con la primera columna **File** y la más reciente arriba. Comprueba el orden desde el disco:
   ```bash
   grep '^created:' starter/domain/*.md | sort -t: -k3 -r
   ```
   Salida:
   ```text
   starter/domain/Filtro lunar.md:created: 2026-11-23
   starter/domain/Pléyades.md:created: 2026-11-16
   starter/domain/Saturno.md:created: 2026-11-09
   starter/domain/Júpiter.md:created: 2026-11-02
   starter/domain/Telescopio refractor.md:created: 2026-10-12
   starter/domain/Luna.md:created: 2026-10-05
   starter/domain/Binoculares 10x50.md:created: 2026-10-05
   ```
   **Luna** y **Binoculares 10x50** comparten fecha: su orden entre sí puede salir al revés. Para fijarlo, añade un segundo criterio: `SORT created DESC, file.name ASC`.

5. Filtra lo que está sin terminar:
   ~~~markdown
   ## Pendientes

   ```dataview
   TABLE type, status
   FROM "domain"
   WHERE status != "done"
   SORT status ASC
   ```
   ~~~
   Comprueba qué notas no tienen `status: done`:
   ```bash
   grep -L '^status: done' starter/domain/*.md
   ```
   Salida:
   ```text
   starter/domain/Filtro lunar.md
   starter/domain/Júpiter.md
   starter/domain/Pléyades.md
   starter/domain/Saturno.md
   starter/domain/Telescopio refractor.md
   ```
   Las mismas cinco de la tabla. `draft` va antes que `review` porque `SORT` ordena el texto alfabéticamente.

6. Dos condiciones a la vez, con `and`:
   ~~~markdown
   ## Brillantes

   ```dataview
   TABLE magnitude
   FROM "domain"
   WHERE type = "object" and magnitude < 1
   SORT magnitude ASC
   ```
   ~~~
   Tres filas: **Luna** (-12.7), **Júpiter** (-2.5) y **Saturno** (0.5). **Pléyades** (1.6) queda fuera. En magnitudes, menor es más brillante. Fíjate en el `=` simple: es la igualdad de Dataview.

7. Títulos de columna y sin columna **File**:
   ~~~markdown
   ## Instrumentos

   ```dataview
   TABLE WITHOUT ID file.link AS "Instrumento", aperture_mm AS "Apertura (mm)"
   FROM "domain"
   WHERE type = "instrument"
   ```
   ~~~
   Tres filas. **Filtro lunar** no tiene `aperture_mm`: su celda muestra un guion. Un campo que falta vale `null` y Dataview lo dibuja así.

8. Campos implícitos. Cuántas notas enlazan a cada una:
   ~~~markdown
   ## Las más enlazadas

   ```dataview
   TABLE length(file.inlinks) AS "Entradas", length(file.outlinks) AS "Salidas", file.tags AS "Tags"
   FROM "domain"
   SORT length(file.inlinks) DESC
   LIMIT 3
   ```
   ~~~
   **Binoculares 10x50** y **Telescopio refractor** encabezan la tabla, empatados. Compruébalo con la primera:
   ```bash
   vaultcheck backlinks starter "Binoculares 10x50"
   ```
   Salida:
   ```text
   Home.md
   domain/Júpiter.md
   domain/Luna.md
   domain/Pléyades.md
   domain/Saturno.md
   domain/Telescopio refractor.md
   journal/2026-11-28.md
   journal/2026-12-05.md
   ```
   Ocho notas: las mismas **Entradas** que dice la tabla. Con un empate, el orden entre las dos puede variar. `file.tags` incluye el tag padre (`#topic`) además del que escribiste. Mueve `LIMIT 3` encima de `SORT` y mira cómo cambia el resultado: ahora corta tres notas cualesquiera y después las ordena. Devuélvelo a su sitio.

9. Funciones en columnas:
   ~~~markdown
   ## De un vistazo

   ```dataview
   TABLE WITHOUT ID file.link AS "Nota", choice(status = "done", "✅", "✏️") AS "Estado", dateformat(created, "yyyy-MM") AS "Mes", default(magnitude, "—") AS "Magnitud"
   FROM "domain"
   SORT file.name ASC
   ```
   ~~~
   Los instrumentos muestran `—` en **Magnitud**, gracias a `default`, en vez del guion del paso 7.

10. Comprueba que el panel tiene siete consultas y que `vaultcheck` las ve como bloques, no como enlaces:
    ```bash
    vaultcheck blocks starter --lang dataview | jq -r '.code | split("\n")[0]'
    ```
    Salida:
    ```text
    LIST status
    TABLE type, status, created
    TABLE type, status
    TABLE magnitude
    TABLE WITHOUT ID file.link AS "Instrumento", aperture_mm AS "Apertura (mm)"
    TABLE length(file.inlinks) AS "Entradas", length(file.outlinks) AS "Salidas", file.tags AS "Tags"
    TABLE WITHOUT ID file.link AS "Nota", choice(status = "done", "✅", "✏️") AS "Estado", dateformat(created, "yyyy-MM") AS "Mes", default(magnitude, "—") AS "Magnitud"
    ```
    Siete líneas: la primera línea de cada consulta, en orden.

## Criterios de éxito

- [ ] `maps/Panel.md` tiene las siete consultas y todas muestran resultado (pasos 3 a 9).
- [ ] **Pendientes** muestra las cinco notas que da `grep -L` (paso 5).
- [ ] **Brillantes** muestra 3 objetos, ordenados de más a menos brillante (paso 6).
- [ ] Puedes explicar por qué **Filtro lunar** tiene un guion en **Apertura (mm)** (paso 7).
- [ ] **Entradas** de **Binoculares 10x50** coincide con `vaultcheck backlinks` (paso 8).

## Reto extra

Haz la misma pregunta de **Pendientes** con Bases (semana 08): `maps/Pendientes.base` con filtro `file.inFolder("domain")` y `status != "done"`. Cambia un `status` desde la base y comprueba que la tabla de Dataview se actualiza sola. ¿Puedes hacer el cambio al revés, desde Dataview?

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 01 — Instalar Dataview con versión fijada](../lab-01-instalar-dataview/README.md) | [Lab 03 — Fuentes, tareas y grupos](../lab-03-fuentes-tareas-y-grupos/README.md) → |

[↑ Semana 09](../../README.md)
