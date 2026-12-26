# Proyecto Semana 06 — Diario, plantillas y workspaces

⏱ Duración estimada: 4 h

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Declara el uso de IA.** Tu entrega incluye un archivo `USO-IA.md`, también si no usaste IA. Sin él
> no se evalúa. Copia la [plantilla](../../../docs/plantillas/USO-IA.md) y lee la [política de uso de IA](../../../docs/uso-de-ia.md).
<!-- uso-ia:fin -->

## Objetivo

Añadir a tu `knowledge-vault` un diario en `journal/` enlazado al dominio, una plantilla por cada tipo de nota que usas y dos workspaces para tus tareas habituales, todo configurado en `.obsidian/`.

## Contexto

- El diario registra días; el dominio, ideas (teoría 01). Cada daily note enlaza al menos una nota de `domain/`.
- Las plantillas van en `templates/` con nombre en inglés: `Daily.md` y una por cada valor de `type` que uses en `domain/` (teoría 03).
- Lo ideal es abrir la daily note cada día de la semana. Si haces el proyecto de una sentada, crea los días anteriores a mano, como en el paso 5.

## Requisitos

| # | Requisito | Lo comprueba |
|---|---|---|
| 1 | Daily notes, Templates y Workspaces activados | autograding |
| 2 | Templates usa `templates/`; Daily notes usa `journal/`, `YYYY-MM-DD` y `templates/Daily` | autograding |
| 3 | `templates/Daily.md` y al menos 2 plantillas más, con `type`, `"{{date}}"` y YAML válido | autograding |
| 4 | Al menos 5 daily notes con `type: daily`, `created` y un enlace a `domain/` | autograding |
| 5 | Ninguna variable `{{...}}` fuera de `templates/` | autograding |
| 6 | Al menos 12 notas en `domain/` con `type`, `status` y `created` | autograding |
| 7 | Home con una búsqueda embebida de `journal/` | autograding |
| 8 | Al menos 2 workspaces guardados | autograding |
| 9 | Sin enlaces rotos | autograding |
| 10 | Daily notes con contenido real; plantillas que guían; "Cómo está organizado" al día | instructor |

## Paso a paso

### Paso 0 — Traer tu vault de la semana 05

En la raíz del repositorio:
```bash
cp -a bootcamp/week-05-organizacion_pkm_y_mocs/3-proyecto/starter/Home.md \
      bootcamp/week-05-organizacion_pkm_y_mocs/3-proyecto/starter/domain \
      bootcamp/week-05-organizacion_pkm_y_mocs/3-proyecto/starter/maps \
      bootcamp/week-05-organizacion_pkm_y_mocs/3-proyecto/starter/attachments \
      bootcamp/week-06-daily_notes_templates_y_workspaces/3-proyecto/starter/
cp bootcamp/week-05-organizacion_pkm_y_mocs/3-proyecto/starter/.obsidian/types.json \
   bootcamp/week-06-daily_notes_templates_y_workspaces/3-proyecto/starter/.obsidian/
```
(sin salida)

Abre como vault `bootcamp/week-06-daily_notes_templates_y_workspaces/3-proyecto/starter`. Abre la terminal del laboratorio (`docker compose run --rm lab`) y, dentro:
```bash
cd bootcamp/week-06-daily_notes_templates_y_workspaces/3-proyecto
```

### Paso 1 — Activar los tres plugins

**Settings → Core plugins**: activa **Daily notes**, **Templates** y **Workspaces** (si alguno ya lo estaba, desactívalo y actívalo para que quede escrito en disco).
```bash
jq -c '{"daily-notes", templates, workspaces}' starter/.obsidian/core-plugins.json
```
```
{"daily-notes":true,"templates":true,"workspaces":true}
```

### Paso 2 — Carpeta de plantillas

**Settings → Templates → Template folder location** → `templates`. Deja **Date format** en `YYYY-MM-DD` (lab 02).
```bash
jq .folder starter/.obsidian/templates.json
```
```
"templates"
```

### Paso 3 — Las plantillas

1. Lista los tipos que usas:
   ```bash
   for f in starter/domain/*.md; do vaultcheck prop starter "$(basename "$f" .md)" type; done | sort | uniq -c
   ```
   Algo como:
   ```
         2 "concept"
         2 "instrument"
         4 "object"
         2 "technique"
   ```
2. Crea `templates/Daily.md` como en el lab 04, con `type: daily`, `created: "{{date}}"`, `# {{title}}` y dos o tres secciones pensadas para tu dominio.
3. Crea una plantilla por cada tipo de la lista (mínimo dos), en **Source mode**, con el nombre del tipo en inglés y mayúscula inicial (`Object.md`, `Instrument.md`…). Ejemplo:
   ```markdown
   ---
   type: instrument
   status: draft
   created: "{{date}}"
   tags: []
   ---
   # {{title}}

   %% Qué es y para qué objetos sirve. %%

   ## Ventajas y límites

   %% Qué deja ver y qué no. Enlaza al menos un objeto. %%
   ```
```bash
ls starter/templates
for f in starter/templates/*.md; do grep -q '^type: ' "$f" && grep -qF '{{date' "$f" || echo "incompleta: $f"; done
vaultcheck frontmatter starter
```
Algo como:
```
Concept.md  Daily.md  Instrument.md  Object.md  Technique.md
frontmatter valido en todas las notas
```
(El bucle no imprime nada.)

### Paso 4 — Configurar Daily notes

**Settings → Daily notes**: **Date format** `YYYY-MM-DD`, **New file location** `journal`, **Template file location** `templates/Daily`.
```bash
jq -c '{folder, format, template}' starter/.obsidian/daily-notes.json
```
```
{"folder":"journal","format":"YYYY-MM-DD","template":"templates/Daily"}
```
Si dejaste **Date format** vacío (vale `YYYY-MM-DD` por defecto), `format` sale `null` o `""`: también es correcto.

### Paso 5 — Cinco días de diario

1. Hoy: `Ctrl+P` (`Cmd+P` en macOS) → **Daily notes: Open today's daily note**. Escribe lo que hiciste o aprendiste hoy sobre tu dominio, con al menos un enlace a una nota de `domain/` dentro de una frase, y borra los comentarios `%% %%`.
2. Cada día de la semana, repite. Si haces el proyecto de una vez, crea los días anteriores a mano: clic derecho en `journal` → **New note** → nombre `YYYY-MM-DD` de ese día, y escribe en Source mode el frontmatter con **su** fecha (no insertes la plantilla: `{{date}}` pondría la de hoy):
   ```markdown
   ---
   type: daily
   created: 2026-12-03
   ---
   # 2026-12-03
   ```
3. Si una nota antigua del dominio menciona algo que ya está en el diario, usa **Unlinked mentions** para enlazarla (lab 04).

```bash
ls starter/journal | grep -cE '^[0-9]{4}-[0-9]{2}-[0-9]{2}\.md$'
vaultcheck require-props starter --keys type,created --folder journal
grep -Lx 'type: daily' starter/journal/*.md
for f in starter/journal/*.md; do vaultcheck links starter "$(basename "$f" .md)" | grep -q '^domain/' || echo "sin enlace: $f"; done
grep -rlF '{{' --include=*.md starter | grep -v '^starter/templates/'
```
Algo como:
```
5
todas las notas tienen type, created
```
(Un número de 5 o más; los tres últimos comandos no imprimen nada.)

### Paso 6 — Dos notas nuevas con plantilla

Crea dos notas del dominio con `Ctrl+N` + **Templates: Insert template** (lab 03): ideas que salieron en tu diario son buenas candidatas. Complétalas con tags y dos enlaces en frases, borra los comentarios, muévelas a `domain/` y añádelas a su MOC con una frase.
```bash
vaultcheck notes starter --folder domain
vaultcheck require-props starter --keys type,status,created --folder domain
```
```
12
todas las notas tienen type, status, created
```
(Un número de 12 o más.)

### Paso 7 — Home al día

1. Añade a **Home** una sección con el diario:
   ~~~markdown
   ## Diario

   ```query
   path:journal
   ```
   ~~~
2. Amplía **Cómo está organizado** con `journal/` (por qué el diario vive aparte del dominio) y `templates/` (para qué sirve una plantilla por tipo). Si tu Home tiene esa sección dos veces, déjala en una.

```bash
awk '/^```query/{q=1;next} /^```/{q=0} q' starter/Home.md | grep path:journal
grep -c '^## Cómo está organizado' starter/Home.md
```
```
path:journal
1
```

### Paso 8 — Dos workspaces

Diseña dos distribuciones para tareas distintas de tu vault (por ejemplo, **Escritura** con la daily note sola y **Revisión** con Home, un MOC y los backlinks) y guárdalas con `Ctrl+P` → **Manage workspace layouts** (lab 05).
```bash
jq -r '.workspaces | keys[]' starter/.obsidian/workspaces.json
```
Algo como:
```
Escritura
Revisión
```

### Paso 9 — Sin enlaces rotos

```bash
vaultcheck broken-links starter --strict
```
```
sin enlaces rotos
```
`vaultcheck orphans starter` listará tus plantillas: es normal, nadie enlaza un molde (teoría 03).

### Paso 10 — Verificar

Sal del laboratorio (`exit`) y, en la raíz del repositorio:
```bash
./scripts/verificar-semana.sh 06
```
Tras las líneas `Container ... Created` de Docker:
```
Semana 06 — Daily notes, templates y workspaces

  ✅ Home.md viene de la semana 05, sin marcadores TODO
  ✅ Daily notes, Templates y Workspaces están activados
  ✅ Templates usa la carpeta templates
  ✅ templates/ tiene Daily.md y al menos otras 2 plantillas
  ✅ Cada plantilla tiene la property type y rellena la fecha con {{date}}
  ✅ Todo frontmatter es YAML válido, también el de las plantillas
  ✅ Daily notes crea YYYY-MM-DD en journal/ con la plantilla templates/Daily
  ✅ journal/ tiene al menos 5 daily notes con nombre YYYY-MM-DD
  ✅ Cada daily note tiene type: daily y created
  ✅ Cada daily note enlaza al menos una nota de domain/
  ✅ Ninguna nota fuera de templates/ conserva variables {{...}} sin rellenar
  ✅ domain/ tiene al menos 12 notas con type, status y created
  ✅ Home tiene una búsqueda embebida de journal/
  ✅ Hay al menos 2 workspaces guardados
  ✅ Ningún enlace roto

15/15 comprobaciones superadas.
```

## Entrega

Haz commit de `3-proyecto/starter/` en tu fork y comparte el enlace con el instructor. `workspace.json` no entra en el commit (está en `.gitignore`); `workspaces.json` sí.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 05 — Workspaces](../2-practicas/lab-05-workspaces/README.md) | [Rúbrica de evaluación](../rubrica-evaluacion.md) → |

[↑ Semana 06](../README.md)
