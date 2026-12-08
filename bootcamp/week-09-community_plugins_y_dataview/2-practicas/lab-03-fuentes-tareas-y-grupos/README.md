# Lab 03 — Fuentes, tareas y grupos

⏱ Duración estimada: ~90 min

## Objetivo

Elegir páginas con cada tipo de fuente de `FROM` (carpeta, tag, enlaces de entrada y de salida) y combinarlas; agrupar con `GROUP BY` y `rows`; repartir listas con `FLATTEN`; y consultar las tareas del diario con `TASK`, marcándolas desde el resultado.

## Contexto

- Fuentes, `GROUP BY`, `FLATTEN` y `TASK`: [teoría 03](../../1-teoria/03-fuentes-filtros-y-grupos.md).
- `starter/journal/` tiene tres noches de observación con 6 tareas, 2 hechas y 4 pendientes.
- Las consultas van en `maps/Panel.md`, una debajo de otra con su encabezado `##`.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-09-community_plugins_y_dataview/2-practicas/lab-03-fuentes-tareas-y-grupos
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

2. En Obsidian: **Manage vaults…** → **Open folder as vault** → la carpeta `starter` de este lab (`bootcamp/week-09-community_plugins_y_dataview/2-practicas/lab-03-fuentes-tareas-y-grupos/starter`). Si Obsidian pregunta si confías en el autor del vault, elige confiar y activar los plugins (algo como **Trust author and enable plugins**). Si no pregunta: **Settings → Community plugins → Turn on community plugins** y comprueba que **Dataview** está activado en **Installed plugins**.

### Parte A — Fuentes

3. Crea `maps/Panel.md` con una consulta por tag:
   ~~~markdown
   # Panel

   ## Sistema solar

   ```dataview
   LIST
   FROM #topic/solar-system
   ```
   ~~~
   Tres notas. Compruébalo en disco:
   ```bash
   grep -l 'topic/solar-system' starter/domain/*.md
   ```
   Salida:
   ```text
   starter/domain/Júpiter.md
   starter/domain/Luna.md
   starter/domain/Saturno.md
   ```
   Cambia la fuente a `#topic`: salen las 7 notas, porque un tag padre incluye a sus hijos. Devuélvela a `#topic/solar-system`.

4. Las notas que enlazan a la Luna:
   ~~~markdown
   ## Hablan de la Luna

   ```dataview
   LIST
   FROM [[Luna]]
   ```
   ~~~
   Comprueba:
   ```bash
   vaultcheck backlinks starter Luna
   ```
   Salida:
   ```text
   Home.md
   domain/Binoculares 10x50.md
   domain/Filtro lunar.md
   domain/Telescopio refractor.md
   journal/2026-11-28.md
   maps/Mapa del cielo.md
   ```
   Las mismas seis notas que la lista. **Panel** no sale: el enlace `[[Luna]]` de la consulta está dentro de un bloque de código.

5. Las notas que enlaza un MOC:
   ~~~markdown
   ## Lo que propone el mapa

   ```dataview
   TABLE status
   FROM outgoing([[Mapa del cielo]])
   ```
   ~~~
   Comprueba:
   ```bash
   vaultcheck links starter "Mapa del cielo"
   ```
   Salida:
   ```text
   domain/Luna.md
   domain/Pléyades.md
   domain/Júpiter.md
   domain/Saturno.md
   ```
   El MOC decide qué notas entran; la tabla añade su estado.

6. Combina fuentes. Todo `domain/` menos los instrumentos:
   ~~~markdown
   ## Objetos

   ```dataview
   LIST
   FROM "domain" and -#topic/instruments
   ```
   ~~~
   Cuatro notas: **Júpiter**, **Luna**, **Pléyades** y **Saturno**. Cambia `and` por `or`: salen muchas más, también Home, el diario y los mapas. Explica por qué antes de devolverlo a `and`.

### Parte B — Grupos

7. Una fila por tipo de nota:
   ~~~markdown
   ## Por tipo

   ```dataview
   TABLE rows.file.link AS "Notas", length(rows) AS "Cuántas"
   FROM "domain"
   GROUP BY type
   ```
   ~~~
   Dos filas: `instrument` con 3 notas y `object` con 4. La primera columna se llama **Group**. Cuenta en disco:
   ```bash
   grep -h '^type:' starter/domain/*.md | sort | uniq -c
   ```
   Salida:
   ```text
         3 type: instrument
         4 type: object
   ```

8. Provoca el error típico. Añade `status` como tercera columna: `TABLE rows.file.link AS "Notas", length(rows) AS "Cuántas", status`. La columna sale vacía: después de `GROUP BY`, cada fila es un grupo, y un grupo no tiene `status`. Cámbialo por `rows.status`: ahora sale la lista de estados de cada grupo.

9. Cuántas notas hay con cada tag:
   ~~~markdown
   ## Por tag

   ```dataview
   TABLE length(rows) AS "Notas"
   FROM "domain"
   FLATTEN file.tags AS tag
   GROUP BY tag
   ```
   ~~~
   Cuatro grupos: `#topic` (7), `#topic/deep-sky` (1), `#topic/instruments` (3) y `#topic/solar-system` (3). `#topic` aparece porque `file.tags` incluye los tags padre. Compara con los tags que escribiste:
   ```bash
   vaultcheck tags starter
   ```
   Salida:
   ```text
   topic/deep-sky
   topic/instruments
   topic/solar-system
   ```
   Para contar solo esos, cambia `file.tags` por `file.etags` (*explicit tags*): el grupo `#topic` desaparece.

### Parte C — Tareas

10. Todas las tareas del diario:
    ~~~markdown
    ## Tareas del diario

    ```dataview
    TASK
    FROM "journal"
    ```
    ~~~
    Seis tareas, agrupadas por nota. Compara con el disco:
    ```bash
    grep -nE '^\s*[-*+] \[.\] ' starter/journal/*.md
    ```
    Salida:
    ```text
    starter/journal/2026-11-28.md:11:- [x] Limpiar los oculares
    starter/journal/2026-11-28.md:12:- [ ] Probar el [[Filtro lunar]] en luna llena
    starter/journal/2026-12-01.md:11:- [x] Revisar el pronóstico de nubes
    starter/journal/2026-12-01.md:12:- [ ] Dibujar la posición de las lunas de [[Júpiter]]
    starter/journal/2026-12-05.md:11:- [ ] Buscar las [[Pléyades]] con los [[Binoculares 10x50]]
    starter/journal/2026-12-05.md:12:- [ ] Ver los anillos de [[Saturno]] antes de que se ponga
    ```

11. Solo las pendientes, por noche:
    ~~~markdown
    ## Pendientes del diario

    ```dataview
    TASK
    FROM "journal"
    WHERE !completed
    GROUP BY file.link
    ```
    ~~~
    Cuatro tareas en tres grupos. `!completed` es "no completada".

12. Marca desde el resultado la casilla de **Dibujar la posición de las lunas de Júpiter**. Desaparece de **Pendientes del diario** y Dataview la marca en la nota original:
    ```bash
    grep -n 'lunas de' starter/journal/2026-12-01.md
    ```
    Salida:
    ```text
    12:- [x] Dibujar la posición de las lunas de [[Júpiter]]
    ```
    Es lo único que Dataview escribe en tus notas. Desmárcala (en **Tareas del diario** o en la nota) y comprueba que vuelve `- [ ]`.

## Criterios de éxito

- [ ] **Sistema solar**, **Hablan de la Luna** y **Lo que propone el mapa** coinciden con `grep` y `vaultcheck` (pasos 3 a 5).
- [ ] **Objetos** muestra 4 notas (paso 6).
- [ ] **Por tipo** muestra 2 grupos, y sabes por qué `status` sale vacío y `rows.status` no (pasos 7 y 8).
- [ ] **Por tag** cuenta cada tag (paso 9).
- [ ] **Pendientes del diario** muestra las tareas sin hacer y marcar una cambia el archivo (pasos 11 y 12).

## Reto extra

Pega esta consulta en **Luna**, **Júpiter** y **Saturno**, sin cambiar nada:
~~~markdown
```dataview
TASK
FROM "journal"
WHERE contains(outlinks, this.file.link)
```
~~~
Cada nota muestra las tareas que la mencionan. `outlinks`, sin `file.`, son los enlaces de la propia tarea; `this` es la nota donde está la consulta (teoría 04).

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 02 — LIST y TABLE](../lab-02-list-y-table/README.md) | [Lab 04 — Depurar un panel roto](../lab-04-panel-roto/README.md) → |

[↑ Semana 09](../../README.md)
