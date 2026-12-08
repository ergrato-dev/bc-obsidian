# Lab 03 — DataviewJS

⏱ Duración estimada: ~90 min

## Objetivo

Activar DataviewJS sabiendo qué activas, escribir consultas con `dv.pages`, `where`, `sort`, `map` y `groupBy`, compararlas con su versión DQL y resolver dos preguntas que DQL no responde bien: un cálculo entre notas y una lista que depende de la nota donde está.

## Contexto

- API `dv`, DataArray y diferencias con DQL: [teoría 03](../../1-teoria/03-dataviewjs.md).
- `starter/` es el vault de astronomía: 7 notas en `domain/` (4 objetos y 3 instrumentos) y tres noches en `journal/` con un campo `seeing` de 1 a 5. Su `data.json` de Dataview trae DataviewJS **apagado**.
- Todas las consultas van en una nota nueva, `maps/Panel JS.md`, cada una con su encabezado `##`.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-10-dataviewjs_y_templater/2-practicas/lab-03-dataviewjs
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí.

1. Instala Dataview:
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

2. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → la carpeta `starter` de este lab (`bootcamp/week-10-dataviewjs_y_templater/2-practicas/lab-03-dataviewjs/starter`). Si Obsidian pregunta si confías en el autor del vault, elige confiar y activar los plugins (algo como **Trust author and enable plugins**). Si no pregunta: **Settings → Community plugins → Turn on community plugins** y comprueba que **Dataview** está activado en **Installed plugins**.

### Parte A — Activar DataviewJS

3. Crea `maps/Panel JS.md` (clic derecho sobre `maps` → **New note** → `Panel JS`) con:
   ~~~markdown
   # Panel JS

   ## Notas del dominio

   ```dataviewjs
   dv.list(dv.pages('"domain"').file.link);
   ```
   ~~~
   Saca el cursor del bloque: ves el código, no una lista. Comprueba por qué:
   ```bash
   jq .enableDataviewJs starter/.obsidian/plugins/dataview/data.json
   ```
   Salida:
   ```text
   false
   ```

4. Antes de activarlo, busca qué código se ejecutaría al abrir las notas de este vault:
   ```bash
   grep -rln --include='*.md' '^```dataviewjs' starter
   ```
   Salida:
   ```text
   starter/maps/Panel JS.md
   ```
   Solo el tuyo. **Settings → Dataview → Enable JavaScript queries**: actívalo. Comprueba:
   ```bash
   jq .enableDataviewJs starter/.obsidian/plugins/dataview/data.json
   ```
   Salida:
   ```text
   true
   ```
   Cierra y vuelve a abrir **Panel JS**: aparece la lista de las 7 notas de `domain/`.

### Parte B — Filtrar, ordenar y hacer tablas

5. Añade:
   ~~~markdown
   ## Borradores, los más antiguos primero

   ```dataviewjs
   const drafts = dv.pages('"domain"')
     .where(p => p.status === "draft")
     .sort(p => p.created, "asc");
   dv.list(drafts.file.link);
   ```
   ~~~
   Salen **Júpiter**, **Filtro lunar** y **Saturno** en el orden de su `created`. Compara con el disco:
   ```bash
   grep -l '^status: draft' starter/domain/*.md | wc -l
   ```
   Salida:
   ```text
   3
   ```

6. La misma tabla, en DQL y en JavaScript. Añade los dos bloques:
   ~~~markdown
   ## Objetos (DQL)

   ```dataview
   TABLE status AS "Estado", created AS "Creada"
   FROM "domain"
   WHERE type = "object"
   SORT created DESC
   ```

   ## Objetos (JS)

   ```dataviewjs
   const objects = dv.pages('"domain"')
     .where(p => p.type === "object")
     .sort(p => p.created, "desc");
   dv.table(["Objeto", "Estado", "Creada"], objects.map(p => [p.file.link, p.status, p.created]));
   ```
   ~~~
   Las dos muestran los 4 objetos en el mismo orden. En la JS escribiste tú la columna del enlace y las cabeceras.

7. Rompe la JS a propósito: cambia `p.type === "object"` por `p.type = "object"` (un solo `=`). La tabla muestra **las 7 notas**, instrumentos incluidos, todas como si fueran objetos: `=` asigna `"object"` a cada nota y la condición vale siempre. El archivo no cambió:
   ```bash
   grep -c '^type: instrument' starter/domain/*.md | grep -v ':0' | wc -l
   ```
   Salida:
   ```text
   3
   ```
   Vuelve a poner `===`.

### Parte C — Lo que DQL no hace

8. Una sección por tipo, con su recuento, y la lista solo si queda algo pendiente:
   ~~~markdown
   ## Progreso por tipo

   ```dataviewjs
   for (const g of dv.pages('"domain"').groupBy(p => p.type)) {
     const pending = g.rows.where(p => p.status !== "done");
     dv.header(3, `${g.key}: ${g.rows.length - pending.length} de ${g.rows.length} terminadas`);
     if (pending.length > 0) dv.list(pending.file.link);
   }
   ```
   ~~~
   Ves `instrument: 1 de 3 terminadas` y `object: 1 de 4 terminadas`, cada uno con su lista. Cambia `status` de **Saturno**, **Júpiter** y **Pléyades** a `done`: la lista de objetos desaparece y queda solo el encabezado `object: 4 de 4 terminadas`. Deja **Saturno** y **Júpiter** como estaban (`draft`) y **Pléyades** en `review`.

9. Un cálculo con todas las noches:
   ~~~markdown
   ## Seeing medio

   ```dataviewjs
   const rated = dv.pages('"journal"').where(p => p.seeing);
   const total = rated.seeing.array().reduce((a, b) => a + b, 0);
   dv.paragraph(`Seeing medio de ${rated.length} noches: ${(total / rated.length).toFixed(1)}`);
   ```
   ~~~
   Muestra `Seeing medio de 3 noches: 3.0`. Comprueba los valores en disco:
   ```bash
   vaultcheck fields starter | grep seeing
   grep -h 'seeing::' starter/journal/*.md
   ```
   Salida:
   ```text
   journal/2026-11-28.md	seeing
   journal/2026-12-01.md	seeing
   journal/2026-12-05.md	seeing
   seeing:: 3
   seeing:: 4
   seeing:: 2
   ```
   `.array()` convierte el DataArray en una lista normal de JavaScript para usar `reduce`, que suma los valores.

10. Una lista que depende de la nota donde está. Abre **Luna** y añade al final:
    ~~~markdown
    ## Noches en el diario

    ```dataviewjs
    const here = dv.current().file.path;
    const nights = dv.pages('"journal"')
      .where(p => p.file.outlinks.some(l => l.path === here))
      .sort(p => p.file.day, "desc");
    dv.table(["Noche", "Seeing"], nights.map(p => [p.file.link, p.seeing]));
    ```
    ~~~
    Aparece `2026-11-28` con seeing 3. Copia el mismo bloque al final de **Pléyades**: aparece `2026-12-05`. El código es idéntico; cambia `dv.current()`. Comprueba que son copias exactas:
    ```bash
    vaultcheck blocks starter --lang dataviewjs --folder domain | jq -r '.code' | sort | uniq -c | awk '{print $1}' | sort -u
    ```
    Salida:
    ```text
    2
    ```
    Cada línea del bloque aparece dos veces: copiaste el mismo código. En el lab 05 lo pasarás a una sola vista.

### Parte D — JavaScript dentro de una frase

11. **Settings → Dataview → Enable inline JavaScript queries**: actívalo. En **Home**, debajo del título, añade:
    ```markdown
    Llevo `$= dv.pages('"journal"').length` noches en el diario y `$= dv.pages('"domain"').where(p => p.status === "done").length` notas terminadas.
    ```
    En vista de lectura: `Llevo 3 noches en el diario y 2 notas terminadas.` Comprueba los dos ajustes:
    ```bash
    jq -c '{enableDataviewJs, enableInlineDataviewJs}' starter/.obsidian/plugins/dataview/data.json
    ```
    Salida:
    ```text
    {"enableDataviewJs":true,"enableInlineDataviewJs":true}
    ```

12. Cuenta lo que has escrito:
    ```bash
    vaultcheck blocks starter --lang dataviewjs | jq -r '.file' | sort | uniq -c
    ```
    Salida:
    ```text
          1 domain/Luna.md
          1 domain/Pléyades.md
          5 maps/Panel JS.md
    ```

## Criterios de éxito

- [ ] `data.json` tiene `enableDataviewJs` y `enableInlineDataviewJs` a `true`, y revisaste los bloques antes de activarlo (pasos 4 y 11).
- [ ] **Panel JS** tiene los cinco bloques `dataviewjs` y su tabla DQL del paso 6 (paso 12).
- [ ] Sabes explicar por qué `=` dejó pasar las 7 notas (paso 7).
- [ ] **Progreso por tipo** y **Seeing medio** coinciden con lo que dicen `grep` y `vaultcheck` (pasos 8 y 9).
- [ ] **Luna** y **Pléyades** muestran cada una sus noches con el mismo bloque (paso 10).

## Reto extra

Escribe en **Panel JS** una sección **Tareas pendientes por noche** con `dv.taskList(dv.pages('"journal"').file.tasks.where(t => !t.completed), true)`. Compárala con la consulta `TASK` de la semana 09 y explica qué hace el segundo argumento, `true`.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 02 — Plantillas que preguntan y plantillas de carpeta](../lab-02-preguntas-y-plantillas-de-carpeta/README.md) | [Lab 04 — Depurar plantillas y vistas rotas](../lab-04-plantillas-y-vistas-rotas/README.md) → |

[↑ Semana 10](../../README.md)
