# Lab 03 — Plantillas por tipo de nota

⏱ Duración estimada: ~90 min

## Objetivo

Reparar dos plantillas rotas, escribir una nueva y crear notas del dominio con la plantilla de su tipo, de modo que todas nazcan con las mismas properties.

## Contexto

- Una plantilla por tipo y cómo se funden las properties en la [teoría 03](../../1-teoria/03-plantillas-por-tipo.md); las comillas de `{{date}}`, en la [teoría 02](../../1-teoria/02-plantillas.md).
- Los tipos de este vault (property `type`) son `object`, `instrument` y `concept`, en inglés como todas las properties.
- `starter/` trae Templates ya configurado (`templates.json` apunta a `templates`) y dos plantillas **con errores a propósito**: `Object.md` e `Instrument.md`. En `inbox/` hay una captura, **Nebulosa de Orión**, que ya tiene un tag.

> La fecha de hoy depende del reloj de tu equipo. En las salidas de ejemplo aparece `2026-12-07`; tú verás la tuya.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-06-daily_notes_templates_y_workspaces/2-practicas/lab-03-plantillas-por-tipo
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-06-daily_notes_templates_y_workspaces/2-practicas/lab-03-plantillas-por-tipo/starter`).

2. **Templates activado.** **Settings → Core plugins → Templates**: activa el interruptor si no lo está.
   ```bash
   jq .templates starter/.obsidian/core-plugins.json
   jq .folder starter/.obsidian/templates.json
   ```
   ```
   true
   "templates"
   ```

3. **Error 1: YAML roto.** Busca el problema desde la terminal:
   ```bash
   vaultcheck frontmatter starter
   ```
   Algo como:
   ```
   templates/Object.md: linea 4: while constructing a mapping
   ```
   En la línea 4 está `created: {{date}}`. Para YAML, una llave `{` abre un diccionario, así que `{{date}}` no es texto: es un diccionario dentro de otro, y el archivo no se puede leer. Abre `templates/Object.md`, pasa a **Source mode** (`Ctrl+P` → **Toggle Live Preview/Source mode**) y pon comillas:
   ```markdown
   created: "{{date}}"
   ```
   Edita las plantillas siempre en **Source mode**: en Live Preview, el panel de properties puede reescribir las variables sin comillas.
   ```bash
   vaultcheck frontmatter starter
   ```
   ```
   frontmatter valido en todas las notas
   ```

4. **Error 2: una variable que no existe.** `Ctrl+N` (`Cmd+N` en macOS) → título `Trípode` → `Ctrl+P` → **Templates: Insert template** → **Instrument**.
   ```bash
   grep -rlF '{{' --include=*.md starter | grep -v '^starter/templates/'
   vaultcheck prop starter Trípode type
   ```
   ```
   starter/inbox/Trípode.md
   "instrumento"
   ```
   Dos fallos: `{{titulo}}` no es una variable de Templates (solo existen `{{title}}`, `{{date}}` y `{{time}}`), así que se copia tal cual; y `type: instrumento` no coincide con los otros instrumentos del vault, que usan `instrument`. Una búsqueda `[type:instrument]` no encontraría el trípode.
   1. En `templates/Instrument.md` (Source mode): `{{titulo}}` → `{{title}}` y `type: instrumento` → `type: instrument`.
   2. En **Trípode**: cambia el encabezado a `# Trípode` y `type` a `instrument`.
   ```bash
   grep -rlF '{{' --include=*.md starter | grep -v '^starter/templates/'
   vaultcheck prop starter Trípode type
   ```
   ```
   "instrument"
   ```
   (El `grep` ya no imprime nada.)

5. **Una plantilla nueva: Concept.** Crea `templates/Concept.md` (clic derecho en `templates` → **New note**) y pega en Source mode:
   ```markdown
   ---
   type: concept
   status: draft
   created: "{{date}}"
   tags: []
   ---
   # {{title}}

   %% La idea, con tus palabras, en dos o tres frases. %%

   ## Por qué importa al observar

   %% Qué decisión cambia esta idea. Enlaza el objeto o el instrumento afectado. %%
   ```
   Los comentarios `%% %%` guían al escribir y no se ven en modo lectura; bórralos cuando la nota esté escrita.
   ```bash
   ls starter/templates
   ```
   ```
   Concept.md  Instrument.md  Object.md
   ```

6. **Notas nuevas con su plantilla.** Crea dos notas con `Ctrl+N` e inserta la plantilla de su tipo:
   - `Escala de Bortle` → **Concept**.
   - `Marte` → **Object**.

   Completa cada una con tus palabras y al menos dos enlaces en frases, y borra los comentarios. Ejemplo para Marte:
   ```markdown
   El planeta rojo: a simple vista es un punto naranja que no titila.

   ## Cómo se observa

   Con los [[Binoculares 10x50]] sigue siendo un punto; el disco necesita el [[Telescopio refractor]] y una oposición cercana.
   ```
   Muévelas a `domain/`: clic derecho sobre cada una en **Files** → **Move file to…** → `domain`. Haz lo mismo con **Trípode**.

7. **Fundir properties.** Abre **Nebulosa de Orión** (en `inbox/`): ya tiene el tag `topic/deep-sky`. Pon el cursor al final del texto e inserta **Object**.
   ```bash
   head -9 "starter/inbox/Nebulosa de Orión.md"
   ```
   Algo como (el orden de las properties y la fecha pueden variar):
   ```
   ---
   tags:
     - topic/deep-sky
   type: object
   status: draft
   created: 2026-12-07
   ---
   Mancha difusa bajo el cinturón de Orión. Se ve a simple vista en invierno.
   # Nebulosa de Orión
   ```
   Las properties de la plantilla se añaden a las de la nota y el tag que ya tenía se conserva. El cuerpo, en cambio, se inserta donde estaba el cursor: sube el encabezado `# Nebulosa de Orión` a la primera línea del cuerpo, completa las secciones y mueve la nota a `domain/`.

8. **Comprobación final.**
   ```bash
   vaultcheck notes starter --folder domain
   vaultcheck require-props starter --keys type,status,created --folder domain
   vaultcheck frontmatter starter
   find starter/inbox -name "*.md" | wc -l
   ```
   ```
   8
   todas las notas tienen type, status, created
   frontmatter valido en todas las notas
   0
   ```

## Criterios de éxito

- [ ] `vaultcheck frontmatter` no encuentra errores, ni siquiera en `templates/` (paso 3).
- [ ] `Instrument.md` usa `{{title}}` y `type: instrument` (paso 4).
- [ ] `templates/` tiene `Concept.md`, `Instrument.md` y `Object.md` (paso 5).
- [ ] `domain/` tiene 8 notas con `type`, `status` y `created`, y el inbox está vacío (paso 8).
- [ ] Ninguna nota fuera de `templates/` tiene `{{` (paso 4, repítelo al final).

## Reto extra

Añade `templates` a **Settings → Files and links → Excluded files**. Busca `title` con `Ctrl+Shift+F` (`Cmd+Shift+F` en macOS): ¿aparecen las plantillas? ¿Y en el **Quick switcher**? Decide si en tu vault te conviene que las plantillas salgan en las búsquedas.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 02 — Plantillas y variables](../lab-02-plantillas-y-variables/README.md) | [Lab 04 — Un diario conectado al dominio](../lab-04-diario-conectado/README.md) → |

[↑ Semana 06](../../README.md)
