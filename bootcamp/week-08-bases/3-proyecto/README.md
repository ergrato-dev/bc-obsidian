# Proyecto Semana 08 — Catálogo del dominio en una base

⏱ Duración estimada: 4 h

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Declara el uso de IA.** Tu entrega incluye un archivo `USO-IA.md`, también si no usaste IA. Sin él
> no se evalúa. Copia la [plantilla](../../../docs/plantillas/USO-IA.md) y lee la [política de uso de IA](../../../docs/uso-de-ia.md).
<!-- uso-ia:fin -->

## Objetivo

Añadir a tu `knowledge-vault` un catálogo de las notas de tu dominio en un archivo `.base`: un filtro global que se queda con `domain/`, al menos tres vistas con preguntas distintas, fórmulas que calculan lo que las properties no dicen, un resumen, y una vista embebida en Home.

## Contexto

- Antes de abrir Obsidian, escribe **tres preguntas** que te haces a menudo sobre tus notas y que una tabla respondería. Ejemplos de otros dominios: qué recetas están sin probar; qué ejercicios trabajan cada grupo muscular; qué herramientas no he usado este mes. Cada pregunta será una vista.
- Una base solo muestra lo que dicen las properties (teoría 01). Si una pregunta necesita un dato que tus notas no tienen, añade esa property a las notas y a su plantilla de `templates/`, no a la base.
- Las fórmulas calculan; no inventan. Una buena fórmula convierte datos que ya tienes en algo que se lee de un vistazo: un estado con icono, un conteo, una fecha relativa.

## Requisitos

| # | Requisito | Lo comprueba |
|---|---|---|
| 1 | Al menos un `.base` en `maps/`, con YAML válido y una lista `views` | autograding |
| 2 | Un filtro global que deja solo las notas de `domain/` | autograding |
| 3 | Al menos 3 vistas con nombres distintos, de al menos 2 layouts | autograding |
| 4 | Al menos una vista con filtro propio, y una que ordene o agrupe | autograding |
| 5 | Al menos 2 fórmulas, mostradas como columnas de una vista | autograding |
| 6 | Al menos un resumen al pie de una columna | autograding |
| 7 | Home embebe o enlaza la base | autograding |
| 8 | Al menos 15 notas en `domain/` con `type`, `status` y `created` | autograding |
| 9 | Sin enlaces rotos | autograding |
| 10 | Cada vista responde una pregunta escrita en su nombre; las fórmulas aportan algo que las properties no dicen | instructor |

## Paso a paso

### Paso 0 — Traer tu vault de la semana 07

En la raíz del repositorio:
```bash
cp -a bootcamp/week-07-canvas_y_json_canvas/3-proyecto/starter/Home.md \
      bootcamp/week-07-canvas_y_json_canvas/3-proyecto/starter/domain \
      bootcamp/week-07-canvas_y_json_canvas/3-proyecto/starter/maps \
      bootcamp/week-07-canvas_y_json_canvas/3-proyecto/starter/attachments \
      bootcamp/week-07-canvas_y_json_canvas/3-proyecto/starter/journal \
      bootcamp/week-07-canvas_y_json_canvas/3-proyecto/starter/templates \
      bootcamp/week-08-bases/3-proyecto/starter/
cp bootcamp/week-07-canvas_y_json_canvas/3-proyecto/starter/.obsidian/*.json \
   bootcamp/week-08-bases/3-proyecto/starter/.obsidian/
```
(sin salida)

Abre como vault `bootcamp/week-08-bases/3-proyecto/starter`. Abre la terminal del laboratorio (`docker compose run --rm lab`) y, dentro:
```bash
cd bootcamp/week-08-bases/3-proyecto
```

### Paso 1 — Crear la base

1. Comprueba que **Settings → Core plugins → Bases** está activado.
2. En **Files**, clic derecho sobre `maps` → **New base**.
3. Clic derecho sobre el archivo nuevo → **Rename...** → un nombre que diga qué es (por ejemplo, `Catálogo del dominio`).

Valida:
```bash
vaultcheck yaml starter/maps/*.base > /dev/null && echo "YAML válido"
```
Salida:
```text
YAML válido
```

### Paso 2 — Filtro global

**Filter** → **All views** → botón de código (`</>`) → `file.inFolder("domain")`. La tabla queda con las notas de `domain/`. Compara el número de filas con:
```bash
vaultcheck notes starter --folder domain
```
Imprime cuántas notas tienes en `domain/` (13 si vienes de la semana 07 sin añadir nada).

Comprueba el filtro en disco:
```bash
vaultcheck yaml starter/maps/*.base | jq -c '.filters'
```
Algo como:
```text
{"and":["file.inFolder(\"domain\")"]}
```

### Paso 3 — Tres vistas, tres preguntas

Para cada pregunta de **Contexto**: clic en el nombre de la vista → **Add view**, con un nombre corto que resuma la pregunta (por ejemplo, `Catálogo`, `Pendientes`, `Instrumentos`). La primera vista que creó Obsidian cuenta: renómbrala (clic derecho sobre su nombre). Comprueba:
```bash
vaultcheck yaml starter/maps/*.base | jq -r '.views[].name'
```
Tus tres nombres, uno por línea, sin repetir.

### Paso 4 — Dos layouts

Elige para cada vista el layout que mejor responde su pregunta (teoría 02): **Table** para comparar, **List** para una lista corta, **Cards** para una galería, **Kanban** para un flujo de estados. Al menos dos vistas tienen que tener layouts distintos. Comprueba:
```bash
vaultcheck yaml starter/maps/*.base | jq -r '.views[] | "\(.type)\t\(.name)"'
```
Algo como:
```text
table	Catálogo
list	Pendientes
cards	Instrumentos
```

### Paso 5 — Filtro de vista, orden y grupo

1. En una vista con una pregunta más estrecha (por ejemplo, `Pendientes`): **Filter** → **This view** → la condición, por ejemplo `status != "done"`. Texto siempre entre comillas (teoría 03).
2. En otra vista: **Sort** → **Add sort**, o **Group** → **Group by** (por ejemplo, agrupar el catálogo por `type`).

Comprueba:
```bash
vaultcheck yaml starter/maps/*.base | jq -c '.views[] | {name, filters, sort, groupBy}'
```
Algo como:
```text
{"name":"Catálogo","filters":null,"sort":[{"property":"file.name","direction":"ASC"}],"groupBy":{"property":"type","direction":"ASC"}}
{"name":"Pendientes","filters":{"and":["status != \"done\""]},"sort":null,"groupBy":null}
{"name":"Instrumentos","filters":{"and":["type == \"instrument\""]},"sort":null,"groupBy":null}
```

### Paso 6 — Dos fórmulas como columnas

**Properties** → **Add formula**, dos veces como mínimo. Ideas que sirven en cualquier dominio:

| Fórmula | Expresión |
|---|---|
| Estado con icono | `if(status == "done", "✅", "✏️")` |
| Enlaces salientes | `file.links.length` |
| Hace cuánto se creó | `created.relative()` |
| Mes de creación | `created.format("YYYY-MM")` |

Marca cada fórmula en **Properties** de una vista para que se vea como columna. Comprueba que cada columna `formula.…` existe en `formulas`:
```bash
vaultcheck yaml starter/maps/*.base | jq -r '(.formulas | keys | map("formula." + .)) as $f | [.views[].order[] | select(IN($f[]))] | unique[]'
```
Al menos dos líneas, por ejemplo `formula.enlaces` y `formula.estado`. Si una columna sale vacía en Obsidian, revisa la expresión con el lab 04.

### Paso 7 — Un resumen

En una vista **Table**: clic derecho sobre la cabecera de una columna → **Summarize…** → el resumen que tenga sentido (**Sum** de enlaces, **Earliest** de `created`, **Unique** de `type`…). Comprueba:
```bash
vaultcheck yaml starter/maps/*.base | jq -c '.views[] | select(.summaries) | {name, summaries}'
```
Algo como:
```text
{"name":"Catálogo","summaries":{"formula.enlaces":"Sum"}}
```

### Paso 8 — La base en Home

En Home, en **## Mapas**, añade una línea que enlace la base y diga para qué sirve. Después, embebe la vista que más vas a mirar, por ejemplo en el **## Panel** de la semana 04 (puede sustituir a las búsquedas embebidas):
```markdown
![[Catálogo del dominio.base#Pendientes]]
```
Usa el nombre de tu base y de tu vista. Añade a **## Cómo está organizado** una o dos frases: qué responde la base y por qué no guarda datos propios. Comprueba:
```bash
vaultcheck links starter Home | grep '\.base'
```
Algo como:
```text
maps/Catálogo del dominio.base
```

### Paso 9 — Dos notas más

Crea al menos 2 notas nuevas en `domain/` con la plantilla de su tipo (`Ctrl+P` → **Templates: Insert template**, semana 06), con contenido propio y enlazadas desde un MOC. Mira la base: aparecen solas, con sus valores. Comprueba:
```bash
vaultcheck notes starter --folder domain
vaultcheck require-props starter --folder domain --keys type,status,created
```
La primera línea debe ser 15 o más; la segunda, que todas tienen las tres properties.

### Paso 10 — Verificar

```bash
vaultcheck broken-links starter --strict
```
Salida:
```text
sin enlaces rotos
```
Sal del laboratorio (`exit`) y, en la raíz del repositorio:
```bash
./scripts/verificar-semana.sh 08
```
Tras las líneas `Container ... Created` de Docker:
```
Semana 08 — Bases

  ✅ Home.md viene de la semana 07, sin marcadores TODO
  ✅ maps/ tiene al menos un archivo .base
  ✅ Cada .base de maps/ es YAML válido y tiene una lista views
  ✅ Un .base tiene un filtro global que se queda con las notas de domain/
  ✅ Un .base tiene al menos 3 vistas, cada una con nombre distinto
  ✅ Las vistas usan al menos 2 layouts distintos (table, cards, list...)
  ✅ Al menos una vista tiene un filtro propio
  ✅ Al menos una vista ordena (sort) o agrupa (groupBy)
  ✅ Un .base define al menos 2 fórmulas
  ✅ Al menos 2 fórmulas definidas se muestran como columna de alguna vista
  ✅ Al menos una vista tiene un resumen (summaries) en una columna
  ✅ Home embebe o enlaza un .base de maps/
  ✅ domain/ tiene al menos 15 notas con type, status y created
  ✅ Ningún enlace interno roto, tampoco a encabezados ni bloques

14/14 comprobaciones superadas.
```

## Entrega

Haz commit de `3-proyecto/starter/` en tu fork y comparte el enlace con el instructor. El `.base` va en el commit como cualquier nota: es texto.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 05 — Bases a mano y embebidas](../2-practicas/lab-05-bases-a-mano/README.md) | [Rúbrica de evaluación](../rubrica-evaluacion.md) → |

[↑ Semana 08](../README.md)
