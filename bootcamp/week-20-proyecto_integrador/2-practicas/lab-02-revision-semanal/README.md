# Lab 02 — La revisión semanal

⏱ Duración estimada: ~90 min

## Objetivo

Montar una revisión semanal con lo que trae Obsidian (Templates, búsquedas embebidas, Bases y Note composer) y hacer la primera: vaciar `inbox/`, enlazar lo suelto y elegir un borrador que avanzar.

## Contexto

- `starter/` es el vault de astronomía con una semana de capturas sin procesar en `inbox/`: cuatro notas, cada una con un destino distinto.
- Todo es core: no hace falta ningún community plugin. Templates y Bases ya están activados en `.obsidian/core-plugins.json`, y `.obsidian/templates.json` apunta a `templates/`.
- La teoría está en [Mantener el vault vivo](../../1-teoria/02-mantener-el-vault-vivo.md).

## Instrucciones

0. Dentro del laboratorio (`docker compose run --rm lab`):
   ```bash
   L=bootcamp/week-20-proyecto_integrador/2-practicas/lab-02-revision-semanal
   cp -a $L/starter $L/trabajo
   cd $L/trabajo
   vaultcheck notes . --folder inbox
   vaultcheck orphans .
   ```
   Salida:
   ```text
   4
   inbox/Enlace sobre Bortle.md
   inbox/Pilas para el buscador.md
   inbox/Sin título.md
   inbox/Venus al atardecer.md
   templates/Object.md
   ```
   Las capturas no tienen enlaces: es normal, están esperando. Abre el vault en Obsidian: **Open folder as vault** → la carpeta `trabajo` de este lab.

1. **La plantilla de la revisión.** En el explorador de archivos, clic derecho en `templates` → **New note**, llámala `Weekly review` y pega en modo Source (`Ctrl+P` / `Cmd+P` → **Toggle Live Preview/Source mode**):
   ````markdown
   ---
   type: review
   created: {{date:YYYY-MM-DD}}
   ---
   # Revisión de la semana

   ## 1. Vaciar inbox/

   ```query
   path:inbox
   ```

   - [ ] Cada nota de inbox/ tiene destino: domain/, una tarea del diario, otra nota o la papelera

   ## 2. Huérfanas

   - [ ] En **Graph view**, con **Orphans** activado, ninguna nota de domain/ está suelta

   ## 3. Borradores

   ```query
   path:domain [status:draft]
   ```

   - [ ] Un borrador elegido para pasar a review esta semana: 

   ## 4. Qué aprendí
   ````
   - `{{date:YYYY-MM-DD}}` lo sustituye el core plugin Templates por la fecha del día al insertar la plantilla.
   - Un bloque `query` es una búsqueda embebida: muestra los resultados de **Search** dentro de la nota y se actualiza solo. `path:inbox` busca en la carpeta; `[status:draft]`, por property.

   Comprueba en disco:
   ```bash
   vaultcheck blocks . --lang query --folder templates | jq -r .code
   ```
   Salida:
   ```text
   path:inbox

   path:domain [status:draft]

   ```

2. **Una vista de borradores.** Abre `maps/Catálogo.base`. Arriba a la izquierda está el nombre de la vista, **Por estado**: haz clic en él → **Add view**. Llámala `Borradores`, tipo **Table**. En **Filter** → **Add filter**: `status` **is** `draft`. En **Sort**: `created`, ascendente. Los borradores más viejos quedan arriba.

   Comprueba:
   ```bash
   vaultcheck yaml maps/Catálogo.base | jq -c '[.views[].name]'
   ```
   Salida:
   ```text
   ["Por estado","Borradores"]
   ```
   El filtro queda en el YAML de la vista, algo como `status == "draft"` dentro de `filters`.

3. **Vaciar `inbox/`**, una nota cada vez. Para cada una, la pregunta es: ¿adónde va?
   1. **`Venus al atardecer`: una nota nueva del dominio.** Ábrela, `Ctrl+P` → **Move current file to another folder** → `domain`. Haz clic en el título y cámbialo a `Venus`. En modo Source, sustituye todo el contenido por:
      ```markdown
      ---
      type: object
      status: draft
      created: 2026-12-15
      tags:
        - topic/solar-system
      ---
      # Venus

      Lo más brillante del cielo al atardecer, después de la [[Luna]]. Con los [[Binoculares 10x50]] parece un poco alargada: es su fase, porque Venus tiene fases como la Luna.
      ```
      Y en `maps/Mapa del cielo.md`, bajo **Con telescopio**, añade:
      ```markdown
      - [[Venus]]: las fases, al atardecer.
      ```
   2. **`Pilas para el buscador`: una tarea.** `Ctrl+P` → **Daily notes: Open today's daily note** (se crea en `journal/`). Añade:
      ```markdown
      - [ ] Comprar pilas CR2032 para el buscador de punto rojo antes del sábado
      ```
      Vuelve a la nota de `inbox/` → `Ctrl+P` → **Delete current file**. Con `trashOption: local`, va a `.trash/` del vault.
   3. **`Enlace sobre Bortle`: va con una nota que ya existe.** Ábrela → `Ctrl+P` → **Note composer: Merge current file with another file** → `Escala de Bortle`. El texto se añade al final de `domain/Escala de Bortle.md` y la nota de `inbox/` desaparece. Abre `Escala de Bortle` y reescribe esas líneas a tu gusto (el enlace queda; "Añadir a la nota de la escala" sobra).
   4. **`Sin título`: vacía.** **Delete current file**.

   Comprueba:
   ```bash
   vaultcheck notes . --folder inbox
   vaultcheck require-props . --folder domain --keys type,status,created
   vaultcheck backlinks . Venus
   ```
   Salida:
   ```text
   0
   todas las notas tienen type, status, created
   maps/Mapa del cielo.md
   ```

4. **La nota de la revisión.** Clic derecho en `journal` → **New note** → `2026-W51` (el año y la semana ISO de hoy). `Ctrl+P` → **Templates: Insert template** → `Weekly review`. Repasa cada sección: la búsqueda de `inbox/` sale vacía; en **Graph view** (`Ctrl+G`), abre los ajustes del grafo y activa **Orphans**: ninguna nota de `domain/` aparece suelta. Marca las dos primeras casillas, escribe en la tercera el borrador que vas a avanzar (por ejemplo `[[Júpiter]]`) y dos líneas en **Qué aprendí**.

   Comprueba:
   ```bash
   vaultcheck tasks . --folder journal | jq -c '{file, status, text}'
   vaultcheck orphans . | grep '^domain/'
   ```
   Salida (algo como; cambia la fecha de la daily note):
   ```text
   {"file":"journal/2026-12-15.md","status":" ","text":"Comprar pilas CR2032 para el buscador de punto rojo antes del sábado"}
   {"file":"journal/2026-W51.md","status":"x","text":"Cada nota de inbox/ tiene destino: domain/, una tarea del diario, otra nota o la papelera"}
   {"file":"journal/2026-W51.md","status":"x","text":"En **Graph view**, con **Orphans** activado, ninguna nota de domain/ está suelta"}
   {"file":"journal/2026-W51.md","status":" ","text":"Un borrador elegido para pasar a review esta semana: [[Júpiter]]"}
   ```
   `grep` no imprime nada: ninguna huérfana en `domain/`.

5. **La semana que viene.** La revisión funciona si es fácil empezarla. Añade `journal/2026-W51.md` a **Bookmarks** (clic derecho en la pestaña → **Bookmark**) o, mejor, deja un enlace a la última revisión en `Home.md`. La próxima vez: nota nueva, **Insert template**, y las búsquedas ya te dicen qué hay.

## Criterios de éxito

- [ ] `templates/Weekly review.md` con las dos búsquedas embebidas (paso 1)
- [ ] `maps/Catálogo.base` con la vista `Borradores`, filtrada y ordenada por `created` (paso 2)
- [ ] `inbox/` vacío, cada captura en su destino y `Venus` enlazada desde su mapa (paso 3)
- [ ] La nota de la revisión en `journal/` con sus casillas (paso 4)
- [ ] Puedes explicar por qué cada una de las cuatro capturas fue a un destino distinto

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 01 — Depurar un vault completo](../lab-01-depurar-un-vault-completo/README.md) | [Lab 03 — Un informe del vault con jq](../lab-03-informe-del-vault-con-jq/README.md) → |

[↑ Semana 20](../../README.md)
