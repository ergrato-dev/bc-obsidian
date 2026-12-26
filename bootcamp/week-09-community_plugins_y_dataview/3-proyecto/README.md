# Proyecto Semana 09 — Dashboards con consultas DQL

⏱ Duración estimada: 4 h

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Declara el uso de IA.** Tu entrega incluye un archivo `USO-IA.md`, también si no usaste IA. Sin él
> no se evalúa. Copia la [plantilla](../../../docs/plantillas/USO-IA.md) y lee la [política de uso de IA](../../../docs/uso-de-ia.md).
<!-- uso-ia:fin -->

## Objetivo

Instalar Dataview con versión fijada en tu `knowledge-vault` y construir un panel en `maps/` que responda con consultas DQL tres preguntas sobre tu dominio: una tabla filtrada y ordenada, un resumen agrupado y las tareas pendientes de tu diario. Sumar campos inline donde un dato pertenece a un párrafo, una consulta inline y una consulta en Home.

## Contexto

- Antes de abrir Obsidian, escribe **tres preguntas** sobre tu dominio que una consulta respondería y que tu base de la semana 08 no responde bien. Ejemplos de otros dominios: qué tareas de mis días de práctica siguen abiertas; cuántas notas tengo de cada técnica; qué ejercicios enlazan a una lesión concreta. Cada pregunta será una sección del panel.
- Dataview solo ve lo que dicen tus notas (teoría 02). Si una pregunta necesita un dato que no tienes, añádelo: en el frontmatter si describe la nota entera, como campo inline si pertenece a un párrafo o a una tarea (teoría 04).
- El panel no guarda datos ni enlaces reales. Las notas tienen que seguir enlazadas desde los MOC: el panel es otra manera de recorrerlas, no un sustituto.

## Requisitos

| # | Requisito | Lo comprueba |
|---|---|---|
| 1 | Dataview 0.5.68 instalado, activado y con DataviewJS apagado | autograding |
| 2 | Una nota de `maps/` con al menos 3 consultas `dataview` | autograding |
| 3 | Consultas `LIST`, `TABLE` y `TASK`; al menos un `WHERE` y un `SORT` | autograding |
| 4 | Una consulta `FROM #tag` y una con `GROUP BY` | autograding |
| 5 | Al menos 3 tareas en el vault | autograding |
| 6 | Campos inline en al menos 3 notas de `domain/` | autograding |
| 7 | Al menos una consulta inline | autograding |
| 8 | Una consulta `dataview` en Home | autograding |
| 9 | Al menos 17 notas en `domain/` con `type`, `status` y `created`; sin enlaces rotos | autograding |
| 10 | Cada sección del panel responde una pregunta escrita en su encabezado; los campos inline tienen sentido donde están | instructor |

## Paso a paso

### Paso 0 — Traer tu vault de la semana 08

En la raíz del repositorio:
```bash
cp -a bootcamp/week-08-bases/3-proyecto/starter/Home.md \
      bootcamp/week-08-bases/3-proyecto/starter/domain \
      bootcamp/week-08-bases/3-proyecto/starter/maps \
      bootcamp/week-08-bases/3-proyecto/starter/attachments \
      bootcamp/week-08-bases/3-proyecto/starter/journal \
      bootcamp/week-08-bases/3-proyecto/starter/templates \
      bootcamp/week-09-community_plugins_y_dataview/3-proyecto/starter/
cp bootcamp/week-08-bases/3-proyecto/starter/.obsidian/*.json \
   bootcamp/week-09-community_plugins_y_dataview/3-proyecto/starter/.obsidian/
```
(sin salida)

Abre la terminal del laboratorio (`docker compose run --rm lab`) y, dentro:
```bash
cd bootcamp/week-09-community_plugins_y_dataview/3-proyecto
```

### Paso 1 — Instalar Dataview

```bash
../../../scripts/instalar-plugin.sh dataview starter
```
Salida:
```text
Descargando dataview 0.5.68 de github.com/blacksmithgu/obsidian-dataview
main.js: OK
manifest.json: OK
styles.css: OK
Instalado en starter/.obsidian/plugins/dataview
```
Abre como vault `bootcamp/week-09-community_plugins_y_dataview/3-proyecto/starter`. Si Obsidian pregunta si confías en el autor del vault, elige confiar y activar los plugins; si no, **Settings → Community plugins → Turn on community plugins** y comprueba que **Dataview** está activado. Deja **Enable JavaScript queries** apagado en **Settings → Dataview**. Comprueba:
```bash
jq -c '{id, version}' starter/.obsidian/plugins/dataview/manifest.json
jq -c . starter/.obsidian/community-plugins.json
```
Salida:
```text
{"id":"dataview","version":"0.5.68"}
["dataview"]
```
Si cambiaste algún ajuste de Dataview, comprueba también que DataviewJS sigue apagado:
```bash
jq '.enableDataviewJs' starter/.obsidian/plugins/dataview/data.json
```
Salida:
```text
false
```

### Paso 2 — El panel

En `maps/`, crea una nota con un nombre que diga qué es (por ejemplo, `Panel del dominio`). Escribe una frase que diga para qué sirve y un encabezado `##` por cada una de tus tres preguntas, escrito como pregunta. Debajo de cada encabezado irá su consulta (pasos 3 y 4). Al terminar, comprueba cuántas consultas tiene cada nota:
```bash
vaultcheck blocks starter --lang dataview | jq -r '.file' | sort | uniq -c
```
Algo como:
```text
      1 Home.md
      4 maps/Panel del dominio.md
```
El panel necesita 3 o más.

### Paso 3 — LIST, TABLE y TASK; WHERE y SORT

Reparte los tres tipos de consulta entre tus preguntas (teoría 02):

- `TABLE` para comparar notas por varias properties, con un `WHERE` que deje solo las que importan y un `SORT` que ponga arriba lo urgente. Por ejemplo: `TABLE status, created FROM "domain" WHERE status != "done" SORT created ASC`.
- `TASK` para lo pendiente del diario: `TASK FROM "journal" WHERE !completed GROUP BY file.link`.
- `LIST` para una lista corta: por ejemplo, las últimas noches del diario con `SORT file.day DESC LIMIT 5`.

Comprueba el tipo de cada consulta y si filtra u ordena:
```bash
vaultcheck blocks starter --lang dataview | jq -r '.code | [(split("\n")[0] | split(" ")[0]), (test("\\bWHERE\\b"; "i") | if . then "WHERE" else "-" end), (test("\\bSORT\\b"; "i") | if . then "SORT" else "-" end)] | @tsv'
```
Algo como:
```text
TASK	WHERE	SORT
TABLE	WHERE	SORT
TABLE	-	-
TASK	WHERE	-
LIST	-	SORT
```
Tienen que aparecer `LIST`, `TABLE` y `TASK`, y al menos una vez `WHERE` y `SORT`.

### Paso 4 — Un tag como fuente y un GROUP BY

1. Una de las consultas usa como fuente uno de tus tags de tema (semana 04): `FROM #topic/...`, sin comillas. Combínalo si hace falta: `FROM #topic/a or #topic/b`.
2. Otra agrupa: `TABLE rows.file.link AS "Notas", length(rows) AS "Cuántas" FROM "domain" GROUP BY type` responde "¿cuántas notas tengo de cada tipo?". Recuerda `rows.` para los campos de las notas del grupo (teoría 03).

Comprueba:
```bash
vaultcheck blocks starter --lang dataview | jq -r '.code | select(test("FROM[^\\n]*#|GROUP BY"; "i")) | split("\n") | map(select(test("^(FROM|GROUP BY)"; "i"))) | join(" / ")'
```
Algo como:
```text
FROM #topic/solar-system or #topic/deep-sky
FROM "domain" / GROUP BY type
FROM "journal" / GROUP BY file.link
```

### Paso 5 — Tareas en el diario

Para que la consulta `TASK` muestre algo, tu diario necesita tareas:

1. Añade a `templates/Daily.md` una sección `## Tareas` con un comentario `%% ... %%` que diga qué va ahí. Las daily notes nuevas ya la traerán.
2. En al menos dos daily notes existentes, escribe tareas reales de tu práctica, con el formato exacto `- [ ] ` (y `- [x] ` las hechas). Al menos 3 en total.

Comprueba:
```bash
grep -rhE --include='*.md' '^\s*[-*+] \[.\] ' starter | wc -l
```
Un número de 3 o más. Marca una desde el panel y comprueba con `grep` que cambió en su daily note.

### Paso 6 — Campos inline

Busca en al menos 3 notas de `domain/` un dato que pertenezca a un párrafo concreto y conviértelo en campo inline (teoría 04): `[best_month:: enero]` en la frase que habla de cuándo observar, `(difficulty:: 2)` en la que dice qué cuesta, `[due:: 2026-12-20]` en una tarea. Nombres en inglés y `snake_case`. Comprueba:
```bash
vaultcheck fields starter --folder domain
```
Algo como:
```text
domain/Júpiter.md	best_month
domain/Nebulosa de Orión.md	best_month
domain/Pléyades.md	best_month
domain/Saturno.md	best_month
```
Al menos 3 notas distintas. Usa uno de esos campos en una columna del panel.

### Paso 7 — Una consulta inline

En un MOC o en una nota de `domain/`, añade una frase con una consulta inline que dé un dato útil al leer. Por ejemplo, en un MOC:
```markdown
Este mapa recorre `= length(this.file.outlinks)` notas.
```
Comprueba:
```bash
grep -rlE --include='*.md' '`=[^`]+`' starter
```
Imprime las notas con consultas inline: al menos una.

### Paso 8 — Home

1. En **## Mapas**, añade una línea que enlace el panel y diga qué responde.
2. Añade a Home una consulta `dataview` con lo que quieres ver al abrir el vault, por ejemplo las tareas pendientes o las últimas noches del diario. Puede sustituir a la búsqueda embebida `query` de **## Diario**.
3. En **## Cómo está organizado**, una o dos frases: qué hace Dataview en tu vault, qué versión usas y por qué su código no va en git.

Comprueba:
```bash
vaultcheck blocks starter --lang dataview | jq -r 'select(.file == "Home.md") | .code'
```
Tu consulta de Home.

### Paso 9 — Dos notas más

Crea al menos 2 notas nuevas en `domain/` con la plantilla de su tipo (`Ctrl+P` → **Templates: Insert template**), con contenido propio y enlazadas desde un MOC. Mira el panel: aparecen solas. Comprueba:
```bash
vaultcheck notes starter --folder domain
vaultcheck require-props starter --folder domain --keys type,status,created
```
La primera línea debe ser 17 o más; la segunda, que todas tienen las tres properties.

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
./scripts/verificar-semana.sh 09
```
Tras las líneas `Container ... Created` de Docker:
```
Semana 09 — Community plugins y Dataview

  ✅ Home.md viene de la semana 08, sin marcadores TODO
  ✅ Dataview instalado en .obsidian/plugins/dataview/ con la versión fijada 0.5.68
  ✅ Dataview está activado en community-plugins.json
  ✅ DataviewJS sigue desactivado (se activa en la semana 10)
  ✅ Una nota de maps/ tiene al menos 3 consultas dataview
  ✅ Hay consultas LIST, TABLE y TASK
  ✅ Una consulta filtra con WHERE y otra ordena con SORT
  ✅ Una consulta usa un tag como fuente (FROM #...)
  ✅ Una consulta agrupa con GROUP BY
  ✅ El vault tiene al menos 3 tareas (- [ ] o - [x]) para la consulta TASK
  ✅ Al menos 3 notas de domain/ tienen campos inline (clave:: valor)
  ✅ Alguna nota usa una consulta inline (`= ...`)
  ✅ Home tiene al menos una consulta dataview
  ✅ domain/ tiene al menos 17 notas con type, status y created
  ✅ Ningún enlace interno roto, tampoco a encabezados ni bloques

15/15 comprobaciones superadas.
```

## Entrega

Haz commit de `3-proyecto/starter/` en tu fork y comparte el enlace con el instructor. El `.gitignore` del starter deja fuera `main.js` y `styles.css` de Dataview: en el commit van `manifest.json`, `data.json` y `community-plugins.json`. Quien clone tu vault reinstala el código con el Paso 1.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 05 — Campos inline, consultas inline y `this`](../2-practicas/lab-05-campos-y-consultas-inline/README.md) | [Rúbrica de evaluación](../rubrica-evaluacion.md) → |

[↑ Semana 09](../README.md)
