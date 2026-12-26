# Proyecto Semana 07 — Mapa del dominio en un canvas

⏱ Duración estimada: 4 h

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Declara el uso de IA.** Tu entrega incluye un archivo `USO-IA.md`, también si no usaste IA. Sin él
> no se evalúa. Copia la [plantilla](../../../docs/plantillas/USO-IA.md) y lee la [política de uso de IA](../../../docs/uso-de-ia.md).
<!-- uso-ia:fin -->

## Objetivo

Añadir a tu `knowledge-vault` un canvas en `maps/` que muestre las notas principales de tu dominio en grupos, unidas por conexiones con etiqueta, con título y leyenda, enlazado desde Home y sin una sola referencia rota.

## Contexto

- Elige **una pregunta** que el canvas responda de un vistazo y que tus MOC respondan peor. Ejemplos de otros dominios: qué ingrediente admite cada técnica de cocina; qué ejercicio trabaja cada músculo; qué herramienta resuelve cada paso de un proceso. Las conexiones y su etiqueta responden esa pregunta.
- El canvas coloca lo que las notas ya dicen: si una conexión afirma algo que ninguna nota explica, escribe esa nota o esa frase también (teoría 01).
- Las ideas que solo existan en tarjetas de texto no cuentan como notas (teoría 04). Lo que quieras conservar, conviértelo en nota.

## Requisitos

| # | Requisito | Lo comprueba |
|---|---|---|
| 1 | Al menos un `.canvas` en `maps/`, con JSON válido | autograding |
| 2 | Al menos 8 notas distintas de `domain/` en el canvas, todas con ruta existente | autograding |
| 3 | Al menos 3 tarjetas de texto con contenido (título, leyenda y otra) | autograding |
| 4 | Al menos 8 conexiones, 4 de ellas con etiqueta, todas entre tarjetas que existen | autograding |
| 5 | Al menos 2 grupos con nombre y al menos 2 tarjetas dentro de cada uno | autograding |
| 6 | Al menos 13 notas en `domain/` con `type`, `status` y `created` | autograding |
| 7 | Ningún id repetido en un canvas | autograding |
| 8 | Home enlaza o incrusta el canvas | autograding |
| 9 | Sin enlaces rotos | autograding |
| 10 | Una pregunta clara, etiquetas que se leen como frases, colores con leyenda, layout legible | instructor |

## Paso a paso

### Paso 0 — Traer tu vault de la semana 06

En la raíz del repositorio:
```bash
cp -a bootcamp/week-06-daily_notes_templates_y_workspaces/3-proyecto/starter/Home.md \
      bootcamp/week-06-daily_notes_templates_y_workspaces/3-proyecto/starter/domain \
      bootcamp/week-06-daily_notes_templates_y_workspaces/3-proyecto/starter/maps \
      bootcamp/week-06-daily_notes_templates_y_workspaces/3-proyecto/starter/attachments \
      bootcamp/week-06-daily_notes_templates_y_workspaces/3-proyecto/starter/journal \
      bootcamp/week-06-daily_notes_templates_y_workspaces/3-proyecto/starter/templates \
      bootcamp/week-07-canvas_y_json_canvas/3-proyecto/starter/
cp bootcamp/week-06-daily_notes_templates_y_workspaces/3-proyecto/starter/.obsidian/*.json \
   bootcamp/week-07-canvas_y_json_canvas/3-proyecto/starter/.obsidian/
```
(sin salida)

Abre como vault `bootcamp/week-07-canvas_y_json_canvas/3-proyecto/starter`. Abre la terminal del laboratorio (`docker compose run --rm lab`) y, dentro:
```bash
cd bootcamp/week-07-canvas_y_json_canvas/3-proyecto
```

### Paso 1 — Crear el canvas

1. En **Files**, clic derecho sobre `maps` → **New canvas**.
2. Clic derecho sobre el archivo nuevo → **Rename...** → un nombre que diga qué muestra (por ejemplo, `Cielo y equipo`).
3. Comprueba que **Settings → Core plugins → Canvas** está activado (lab 01).

Mientras no tenga tarjetas, el archivo puede estar vacío. Añade la primera tarjeta del paso 2 y valida:
```bash
for f in starter/maps/*.canvas; do jq . "$f" > /dev/null && echo "válido: $f"; done
```
Algo como:
```
válido: starter/maps/Cielo y equipo.canvas
```

### Paso 2 — Las notas del dominio

Añade al menos 8 notas de `domain/` con clic derecho → **Add note from vault**, o arrastrándolas desde **Files** (lab 01). Elige las que responden tu pregunta, no todas.
```bash
jq -r -s '.[].nodes[]? | select(.type == "file") | .file' starter/maps/*.canvas | grep '^domain/' | sort -u | wc -l
jq -r -s '.[].nodes[]? | select(.type == "file") | .file' starter/maps/*.canvas | while IFS= read -r f; do test -e "starter/$f" || echo "no existe: $f"; done
```
Algo como:
```
13
```
(Un número de 8 o más; el bucle no imprime nada.)

### Paso 3 — Título, leyenda y una tarjeta más

Crea con doble clic al menos tres tarjetas de texto:
1. **Título**: el nombre del mapa y la pregunta que responde, en una frase.
2. **Leyenda**: qué significa cada color y cómo se lee una flecha (lab 02, paso 7).
3. **Otra**: una pregunta abierta, una advertencia o una explicación de un grupo. Si se convierte en una idea propia, la llevarás a nota en el paso 6.

```bash
jq -s '[.[].nodes[]? | select(.type == "text")] | length' starter/maps/*.canvas
```
Algo como:
```
3
```

### Paso 4 — Conexiones con etiqueta

Une al menos 8 pares de tarjetas (lab 02, paso 3) y etiqueta al menos 4 con una relación de dos a cinco palabras que se lea como frase. Usa **Line direction** cuando la relación no vaya en un solo sentido.
```bash
jq -c -s '{conexiones: ([.[].edges[]?] | length), con_etiqueta: ([.[].edges[]? | select((.label // "") != "")] | length)}' starter/maps/*.canvas
for f in starter/maps/*.canvas; do jq -r '(.nodes | map({(.id): ((.file // .label // "texto") | sub("^domain/"; "") | sub("\\.md$"; ""))}) | add) as $n | .edges[] | "\($n[.fromNode]) -> \($n[.toNode]): \(.label // "")"' "$f"; done
```
Algo como:
```
{"conexiones":11,"con_etiqueta":8}
Binoculares 10x50 -> Luna: cráteres grandes
Binoculares 10x50 -> Pléyades: el cúmulo entero
Telescopio refractor -> Júpiter: bandas de nubes
…
```
Lee la lista: cada línea con etiqueta debería ser una afirmación que alguna de tus notas sostiene.

### Paso 5 — Grupos y color

1. Agrupa las tarjetas en al menos 2 grupos con nombre (lab 02, paso 8). Los grupos suelen coincidir con las secciones de tus MOC o con los valores de `type`.
2. Colorea por un criterio y escríbelo en la leyenda.

```bash
for f in starter/maps/*.canvas; do jq -r '. as $c | .nodes[] | select(.type == "group") | . as $g | "\(.label): \([$c.nodes[] | select(.type != "group" and .x >= $g.x and .y >= $g.y and .x + .width <= $g.x + $g.width and .y + .height <= $g.y + $g.height) | (.file // "texto") | sub("^domain/"; "") | sub("\\.md$"; "")] | join(", "))"' "$f"; done
```
Algo como:
```
Instrumentos: Binoculares 10x50, Telescopio refractor, Filtro lunar
Objetos: Luna, Pléyades, Júpiter, Saturno, Marte
Preparar la noche: Plan de una noche, Carta celeste, Contaminación lumínica, Escala de Bortle, Adaptación a la oscuridad
```
Cada grupo debe listar al menos 2 tarjetas. Si uno sale vacío o incompleto, alguna tarjeta asoma por su borde: agranda el grupo.

### Paso 6 — Una nota nueva desde el canvas

1. Escribe en una tarjeta de texto una idea nueva de tu dominio, con al menos un `[[enlace]]` a una nota que ya esté en el canvas.
2. Clic derecho → **Convert to file...** → nombre → **Save** (lab 05).
3. Abre la nota, `Ctrl+P` (`Cmd+P` en macOS) → **Templates: Insert template** → la plantilla de su tipo (semana 06). Completa las secciones y borra los comentarios `%% %%`.
4. Si no quedó en `domain/`, clic derecho → **Move file to...** → `domain`.
5. Añádela con una frase al MOC que le corresponda.

```bash
vaultcheck notes starter --folder domain
vaultcheck require-props starter --keys type,status,created --folder domain
```
```
13
todas las notas tienen type, status, created
```
(Un número de 13 o más.)

### Paso 7 — Revisar el canvas desde la terminal

Los diagnósticos del lab 04, para todos tus canvas:
```bash
for f in starter/maps/*.canvas; do jq -r '[.nodes[]?.id, .edges[]?.id] | group_by(.) | map(select(length > 1) | .[0]) | .[]' "$f"; done
for f in starter/maps/*.canvas; do jq -r '[.nodes[]?.id] as $ids | .edges[]? | . as $e | select((any($ids[]; . == $e.fromNode) and any($ids[]; . == $e.toNode)) | not) | .id' "$f"; done
jq -r -s '.[].nodes[]? | select(.type == "file") | .file' starter/maps/*.canvas | while IFS= read -r f; do test -e "starter/$f" || echo "no existe: $f"; done
```
(sin salida)

El primero lista ids repetidos; el segundo, conexiones a tarjetas que no existen; el tercero, rutas que no existen. Si alguno imprime algo, repáralo como en el lab 04, con el canvas cerrado en Obsidian.

### Paso 8 — Home al día

1. En la sección de mapas de **Home**, enlaza el canvas con una frase e incrústalo debajo:
   ```markdown
   - [[Cielo y equipo.canvas]]: las mismas notas en un lienzo, con qué instrumento se ve cada objeto.

   ![[Cielo y equipo.canvas]]
   ```
   Usa el nombre de tu canvas, con la extensión `.canvas`.
2. Amplía **Cómo está organizado**: qué hace el canvas que no hacen tus MOC, y por qué vive en `maps/`.

```bash
vaultcheck links starter Home | grep canvas
```
Algo como:
```
maps/Cielo y equipo.canvas
maps/Cielo y equipo.canvas
```

### Paso 9 — Sin enlaces rotos

```bash
vaultcheck broken-links starter --strict
```
```
sin enlaces rotos
```

### Paso 10 — Verificar

Sal del laboratorio (`exit`) y, en la raíz del repositorio:
```bash
./scripts/verificar-semana.sh 07
```
Tras las líneas `Container ... Created` de Docker:
```
Semana 07 — Canvas y JSON Canvas

  ✅ Home.md viene de la semana 06, sin marcadores TODO
  ✅ maps/ tiene al menos un archivo .canvas
  ✅ Cada .canvas de maps/ es JSON válido con nodes y edges como listas
  ✅ El canvas muestra al menos 8 notas distintas de domain/
  ✅ Cada tarjeta de archivo apunta a un archivo que existe en el vault
  ✅ Hay al menos 3 tarjetas de texto con contenido
  ✅ Hay al menos 8 conexiones y 4 de ellas llevan etiqueta
  ✅ Cada conexión une dos tarjetas distintas que existen en su canvas
  ✅ Hay al menos 2 grupos con nombre y al menos 2 tarjetas dentro de cada uno
  ✅ domain/ tiene al menos 13 notas con type, status y created
  ✅ Ningún id se repite dentro de un mismo canvas
  ✅ Home enlaza o incrusta un canvas de maps/
  ✅ Ningún enlace roto

13/13 comprobaciones superadas.
```

## Entrega

Haz commit de `3-proyecto/starter/` en tu fork y comparte el enlace con el instructor. El `.canvas` va en el commit como cualquier nota: es texto.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 05 — El canvas dentro del vault](../2-practicas/lab-05-canvas-en-el-vault/README.md) | [Rúbrica de evaluación](../rubrica-evaluacion.md) → |

[↑ Semana 07](../README.md)
