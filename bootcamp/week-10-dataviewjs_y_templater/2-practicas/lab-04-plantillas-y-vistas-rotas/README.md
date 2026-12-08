# Lab 04 — Depurar plantillas y vistas rotas

⏱ Duración estimada: ~90 min

## Objetivo

Encontrar y arreglar ocho fallos en un vault con plantillas de Templater y un panel DataviewJS: errores de sintaxis, una plantilla que rompe el frontmatter, una fecha equivocada, una nota con comandos sin ejecutar, un ajuste apagado y consultas que fallan, no dibujan nada o mienten.

## Contexto

- Sintaxis de Templater y `-%>`: [teoría 01](../../1-teoria/01-templater.md) y [teoría 02](../../1-teoria/02-plantillas-que-preguntan.md). DataviewJS y sus errores típicos: [teoría 03](../../1-teoria/03-dataviewjs.md).
- `starter/` es el vault de astronomía con tres plantillas, una nota `domain/Marte.md`, una noche nublada más en `journal/` y `maps/Panel JS.md` con cinco preguntas que ninguna responde bien.
- Método para cada fallo: **síntoma** en Obsidian → **diagnóstico** en la terminal → **arreglo** → comprobación. Al final, una batería de diagnósticos que no imprime nada.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-10-dataviewjs_y_templater/2-practicas/lab-04-plantillas-y-vistas-rotas
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí.

1. Instala los dos plugins:
   ```bash
   ../../../../scripts/instalar-plugin.sh templater-obsidian starter
   ../../../../scripts/instalar-plugin.sh dataview starter
   ```
   Salida: las cinco líneas de cada plugin, con `OK` en los tres archivos de cada uno.

2. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → la carpeta `starter` de este lab (`bootcamp/week-10-dataviewjs_y_templater/2-practicas/lab-04-plantillas-y-vistas-rotas/starter`). Si Obsidian pregunta si confías en el autor del vault, elige confiar y activar los plugins (algo como **Trust author and enable plugins**). Si no pregunta: **Settings → Community plugins → Turn on community plugins** y comprueba que **Templater** y **Dataview** están activado en **Installed plugins**.

### Parte A — Plantillas

3. **Fallo 1: una nota con comandos a la vista.** Abre **Marte**: el título es `<% tp.file.title %>`. Diagnóstico:
   ```bash
   grep -rlF --include='*.md' --exclude-dir=templates '<%' starter
   ```
   Salida:
   ```text
   starter/domain/Marte.md
   ```
   Alguien insertó la plantilla con el core plugin Templates. Arreglo: con **Marte** abierta, `Ctrl+P` (`Cmd+P` en macOS) → **Templater: Replace templates in the active file**. Repite el `grep`: (sin salida).

4. **Fallo 2: Instrument no se inserta.** Crea en `domain` la nota `Prueba` y pulsa `Alt+E` (`Option+E` en macOS) → **Instrument**. No se inserta nada y aparece un aviso, algo como `Templater Error: Template parsing error, aborting.` Diagnóstico:
   ```bash
   grep -nE '<% *(const|let|var) ' starter/templates/*.md
   ```
   Salida:
   ```text
   starter/templates/Instrument.md:5:aperture_mm: <% const a = await tp.system.prompt("Apertura en mm") %>
   ```
   Una interpolación `<% %>` tiene que ser una **expresión** que dé un valor; `const a = ...` es una declaración. Arreglo: deja `aperture_mm: <% await tp.system.prompt("Apertura en mm") %>`. Vuelve a probar en **Prueba**: pregunta la apertura y se inserta.

5. **Fallo 3: Object rompe el frontmatter.** Borra el contenido de **Prueba**, `Alt+E` → **Object**, elige un tema. En la nota no aparecen **Properties**: el frontmatter se ve como texto. Diagnóstico:
   ```bash
   head -2 starter/domain/Prueba.md
   head -1 starter/templates/Object.md | grep -c -- '-%>$'
   ```
   Salida:
   ```text

   ---
   0
   ```
   La nota empieza con una línea vacía: el salto de línea que deja el `<%* %>` de la primera línea. Arreglo: termina esa línea en `-%>`. Borra **Prueba**, créala de nuevo con **Object** y repite `head -2`: la primera línea es `---`. Borra **Prueba**.

6. **Fallo 4: la daily note con la fecha de otro día.** Diagnóstico:
   ```bash
   grep -n 'tp.date.now' starter/templates/Daily.md
   ```
   Salida:
   ```text
   3:created: <% tp.date.now("YYYY-MM-DD") %>
   ```
   No da error: el fallo aparece cuando creas la daily de otro día, que recibe la fecha de hoy. Arreglo: `created: <% tp.file.title %>`.

### Parte B — Panel JS

7. **Fallo 5: el panel enseña código.** Abre **Panel JS**: los cinco bloques se ven como código. Diagnóstico:
   ```bash
   jq .enableDataviewJs starter/.obsidian/plugins/dataview/data.json
   ```
   Salida:
   ```text
   false
   ```
   Arreglo: **Settings → Dataview → Enable JavaScript queries**. Antes, lee los cinco bloques: es código que se va a ejecutar. Cierra y abre **Panel JS**.

8. Ahora cada bloque hace algo distinto. Lista de sospechosos desde la terminal:
   ```bash
   vaultcheck blocks starter --lang dataviewjs | jq -r '.code' | grep -nE "dv\.pages\([^'\"]|p\.[A-Z]|=> p\.[a-z_.]+ = "
   ```
   Salida:
   ```text
   1:dv.paragraph(dv.pages(domain).length + " notas en domain/");
   3:dv.list(dv.pages('"domain"').where(p => p.Status === "draft").file.link);
   5:dv.table(["Objeto", "Estado"], dv.pages('"domain"').where(p => p.type = "object").map(p => [p.file.link, p.status]));
   ```

   1. **¿Cuántas notas hay en domain/?** muestra un error, algo como `Evaluation Error: ReferenceError: domain is not defined`. La fuente va como texto: `dv.pages('"domain"')`. Debe decir `8 notas en domain/`.
   2. **¿Qué notas siguen en borrador?** muestra una lista vacía, sin error. La property es `status`, en minúsculas, y JavaScript distingue mayúsculas: `p.Status` no existe. Arreglo: `p.status`. Salen 4 notas (Marte incluida).
   3. **¿Qué objetos hay?** muestra las 8 notas. Un solo `=` asigna. Arreglo: `===`. Salen 5 objetos.

9. **¿Cuáles fueron las últimas noches?** no muestra nada y no da error. Diagnóstico, los bloques sin ninguna función de dibujo:
   ```bash
   vaultcheck blocks starter --lang dataviewjs | jq -r 'select(.code | test("dv\\.(list|table|paragraph|span|header|taskList|view)") | not) | .code'
   ```
   Salida:
   ```text
   const nights = dv.pages('"journal"').sort(p => p.file.day, "desc").limit(3);
   ```
   Calcula `nights` y no lo dibuja. Arreglo: añade la línea `dv.list(nights.file.link);`. Salen `2026-12-06`, `2026-12-05` y `2026-12-01`.

10. **¿Qué seeing medio tengo?** dice `Seeing medio: NaN` (*Not a Number*). El código está bien escrito; el problema son los datos:
    ```bash
    grep -L 'seeing::' starter/journal/*.md
    ```
    Salida:
    ```text
    starter/journal/2026-12-06.md
    ```
    La noche nublada no tiene `seeing`; sumar un valor vacío da `NaN`. No inventes un valor: arregla la consulta para que cuente solo las noches con dato. Cambia la primera línea por:
    ```js
    const values = dv.pages('"journal"').where(p => p.seeing).map(p => p.seeing);
    ```
    Muestra `Seeing medio: 3`.

### Parte C — Diagnósticos finales

11. Ejecuta la batería completa:
    ```bash
    grep -rlF --include='*.md' --exclude-dir=templates '<%' starter
    grep -nE '<% *(const|let|var) ' starter/templates/*.md
    head -1 starter/templates/Object.md | grep -q -- '-%>$' || echo "Object.md: la primera línea no termina en -%>"
    grep -n 'tp.date.now' starter/templates/Daily.md
    jq -e '.enableDataviewJs' starter/.obsidian/plugins/dataview/data.json > /dev/null || echo "DataviewJS apagado"
    vaultcheck blocks starter --lang dataviewjs | jq -r '.code' | grep -nE "dv\.pages\([^'\"]|p\.[A-Z]|=> p\.[a-z_.]+ = "
    vaultcheck blocks starter --lang dataviewjs | jq -r 'select(.code | test("dv\\.(list|table|paragraph|span|header|taskList|view)") | not) | .code'
    ```
    (sin salida)

## Criterios de éxito

- [ ] **Marte** no tiene `<%` y su título es `Marte` (paso 3).
- [ ] **Instrument** y **Object** se insertan y la nota empieza por `---` (pasos 4 y 5).
- [ ] **Daily** toma la fecha de su título (paso 6).
- [ ] Las cinco secciones de **Panel JS** responden: 8 notas, 4 borradores, 5 objetos, 3 noches y seeing medio 3 (pasos 7 a 10).
- [ ] La batería del paso 11 no imprime nada.

## Reto extra

El paso 8.2 falló en silencio. Añade al bloque de borradores un aviso para cuando la lista salga vacía: si `drafts.length === 0`, `dv.paragraph("Ningún borrador. ¿Está bien escrita la property?")`. Rompe otra vez `p.status` y comprueba que el aviso aparece.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 03 — DataviewJS](../lab-03-dataviewjs/README.md) | [Lab 05 — Scripts de usuario y vistas reutilizables](../lab-05-scripts-y-vistas/README.md) → |

[↑ Semana 10](../../README.md)
