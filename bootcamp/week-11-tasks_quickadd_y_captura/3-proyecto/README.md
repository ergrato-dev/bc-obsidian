# Proyecto Semana 11 — Flujo de captura con QuickAdd y tareas con Tasks

⏱ Duración estimada: 4 h

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Declara el uso de IA.** Tu entrega incluye un archivo `USO-IA.md`, también si no usaste IA. Sin él
> no se evalúa. Copia la [plantilla](../../../docs/plantillas/USO-IA.md) y lee la [política de uso de IA](../../../docs/uso-de-ia.md).
<!-- uso-ia:fin -->

## Objetivo

Dar a tu `knowledge-vault` un flujo de captura: tareas reales de tu dominio con fechas, consultables desde una página de `maps/`, y choices de QuickAdd que capturan una idea, una tarea y una nota nueva sin que decidas dónde va cada una.

## Contexto

- Antes de abrir Obsidian, apunta tres cosas de tu dominio:
  1. **Diez tareas** que de verdad tendrías que hacer: cuatro con fecha límite, una que se repite, dos ya hechas. Ejemplos de otros dominios: «Comprar una cuerda nueva» (guitarra), «Preparar la masa madre» cada semana (panadería), «Cambiar el filtro» (acuario).
  2. **Qué capturas más a menudo** y dónde debería caer: una observación del día, una idea que no sabes clasificar, un dato para una nota concreta.
  3. **Qué nota nueva** creas con una plantilla de la semana 10 y quieres crear sin pensar en carpetas.
- Los labs usan astronomía; tu proyecto usa tu dominio. Copiar `Revisar el pronóstico de nubes` o las choices del lab 03 con otro nombre no cuenta para la calidad.
- Las tareas de tu dominio llevan el filtro global que elijas (`#task` es la propuesta). Cambiar de filtro más tarde obliga a reescribir todas.

## Requisitos

| # | Requisito | Lo comprueba |
|---|---|---|
| 1 | Dataview, Templater, Tasks 8.6.0 y QuickAdd 2.33.3 instalados y activados | autograding |
| 2 | Tasks con un tag como **Global task filter** | autograding |
| 3 | Al menos 10 tareas con el filtro global; al menos 4 con fecha límite válida; ninguna con fecha imposible | autograding |
| 4 | Una tarea que se repite y al menos 2 hechas, todas con `✅` | autograding |
| 5 | Una nota de `maps/` con al menos 2 consultas `tasks`, una con `not done` y `group by` | autograding |
| 6 | Una Capture de QuickAdd disponible como comando | autograding |
| 7 | Una Capture que escribe una tarea con el filtro global | autograding |
| 8 | Una Template choice, disponible como comando, cuya plantilla existe | autograding |
| 9 | Al menos 21 notas en `domain/` con `type`, `status` y `created`; sin enlaces rotos | autograding |
| 10 | Las tareas, las consultas y las choices sirven a tu dominio y no copian el ejemplo | instructor |

## Paso a paso

### Paso 0 — Traer tu vault de la semana 10

En la raíz del repositorio:
```bash
cp -a bootcamp/week-10-dataviewjs_y_templater/3-proyecto/starter/Home.md \
      bootcamp/week-10-dataviewjs_y_templater/3-proyecto/starter/domain \
      bootcamp/week-10-dataviewjs_y_templater/3-proyecto/starter/maps \
      bootcamp/week-10-dataviewjs_y_templater/3-proyecto/starter/attachments \
      bootcamp/week-10-dataviewjs_y_templater/3-proyecto/starter/journal \
      bootcamp/week-10-dataviewjs_y_templater/3-proyecto/starter/templates \
      bootcamp/week-10-dataviewjs_y_templater/3-proyecto/starter/scripts \
      bootcamp/week-10-dataviewjs_y_templater/3-proyecto/starter/views \
      bootcamp/week-11-tasks_quickadd_y_captura/3-proyecto/starter/
cp bootcamp/week-10-dataviewjs_y_templater/3-proyecto/starter/.obsidian/*.json \
   bootcamp/week-11-tasks_quickadd_y_captura/3-proyecto/starter/.obsidian/
for p in dataview templater-obsidian; do
  mkdir -p bootcamp/week-11-tasks_quickadd_y_captura/3-proyecto/starter/.obsidian/plugins/$p
  cp bootcamp/week-10-dataviewjs_y_templater/3-proyecto/starter/.obsidian/plugins/$p/data.json \
     bootcamp/week-11-tasks_quickadd_y_captura/3-proyecto/starter/.obsidian/plugins/$p/
done
```
(sin salida)

Abre la terminal del laboratorio (`docker compose run --rm lab`) y, dentro:
```bash
cd bootcamp/week-11-tasks_quickadd_y_captura/3-proyecto
```

### Paso 1 — Instalar los cuatro plugins

```bash
for p in dataview templater-obsidian obsidian-tasks-plugin quickadd; do ../../../scripts/instalar-plugin.sh $p starter | tail -1; done
jq -c . starter/.obsidian/community-plugins.json
```
Salida:
```text
Instalado en starter/.obsidian/plugins/dataview
Instalado en starter/.obsidian/plugins/templater-obsidian
Instalado en starter/.obsidian/plugins/obsidian-tasks-plugin
Instalado en starter/.obsidian/plugins/quickadd
["dataview","templater-obsidian","obsidian-tasks-plugin","quickadd"]
```

Abre como vault `bootcamp/week-11-tasks_quickadd_y_captura/3-proyecto/starter` y confía en los plugins. Antes de abrir, mira qué traería cada `data.json` ajeno, si lo hubiera (lab 05, paso 9).

### Paso 2 — El filtro global

**Settings → Tasks → Global task filter**: `#task` (o el tag que elijas). Comprueba:
```bash
jq -c '{globalFilter, setDoneDate}' starter/.obsidian/plugins/obsidian-tasks-plugin/data.json
```
Salida:
```text
{"globalFilter":"#task","setDoneDate":true}
```

### Paso 3 — Diez tareas de tu dominio

Escribe las tareas que apuntaste, cada una **en la nota a la que pertenece**: las de una noche o sesión, en su daily; las de una cosa concreta, en la nota de esa cosa, bajo un encabezado `## Tareas`. Cada tarea lleva `#task`, una descripción que se entienda sola y, al final, sus campos (lab 01).

Puedes crear la tarea con **Tasks: Create or edit task** en lugar de escribir los emoji. Deja alguna casilla de lista de comprobación sin `#task`, como en el lab 02, paso 11.

Comprueba:
```bash
vaultcheck tasks starter --filter '#task' | jq -s '{total: length, con_fecha: map(select(.due)) | length, invalidas: map(select(.invalid)) | length}'
```
Algo como:
```text
{
  "total": 10,
  "con_fecha": 4,
  "invalidas": 0
}
```
Necesitas `total` de 10 o más, `con_fecha` de 4 o más e `invalidas` en 0.

### Paso 4 — Una tarea que se repite y dos hechas

1. Pon `🔁 every week` (o `every month`, el periodo que tenga sentido) a una tarea con fecha límite, y márcala: Tasks crea la siguiente.
2. Marca dos más con **Tasks: Toggle task done** o con un clic: no escribas `✅` a mano (lab 01, paso 8).

Comprueba:
```bash
vaultcheck tasks starter --filter '#task' | jq -s '{repetidas: map(select(.recurrence)) | length, hechas: map(select(.status == "x")) | length, hechas_sin_fecha: map(select(.status == "x" and (.done | not))) | length}'
```
Algo como:
```text
{
  "repetidas": 2,
  "hechas": 3,
  "hechas_sin_fecha": 0
}
```
`repetidas` de 1 o más (la repetida marcada cuenta dos veces: la hecha y la nueva), `hechas` de 2 o más y `hechas_sin_fecha` en 0.

### Paso 5 — Las consultas

Crea `maps/Tareas.md` (o usa el panel de la semana 09) con al menos dos consultas `tasks` que respondan preguntas de tu dominio. Una es **`not done` + `group by`** (lab 02, paso 7). La otra, por fecha, hecho o prioridad. Antes de cada bloque, escribe como pregunta lo que responde, y predice cuántas tareas debería mostrar con `vaultcheck tasks` y `jq` (lab 02).

Enlaza la página desde **Home**. Comprueba:
```bash
vaultcheck blocks starter --lang tasks --folder maps | jq -s 'length'
```
Salida: un número de 2 o más.

### Paso 6 — Una Capture de QuickAdd

En **Settings → QuickAdd**, crea una **Capture** para lo que capturas más a menudo (lo que apuntaste en el contexto, 2): decide **Capture to**, el encabezado de **After line…** o **Bottom of file**, y el **Capture format**. Activa **Add to command palette** y ejecútala.

Comprueba:
```bash
jq -c '.choices[] | {name, type, command}' starter/.obsidian/plugins/quickadd/data.json
```
Algo como:
```text
{"name":"Anotar en el cuaderno","type":"Capture","command":true}
```

### Paso 7 — Una Capture de tareas

Una segunda Capture con **Task** activado y un formato que empiece por tu filtro global: `#task {{VALUE}} 📅 {{VDATE:fecha límite,YYYY-MM-DD}}`. Ejecútala una vez y comprueba que la tarea sale en tus consultas.
```bash
g=$(jq -r .globalFilter starter/.obsidian/plugins/obsidian-tasks-plugin/data.json)
jq -c --arg g "$g" '.choices[] | select(.type == "Capture" and .task == true) | {name, empieza_por_filtro: (.format.format | startswith($g))}' starter/.obsidian/plugins/quickadd/data.json
```
Algo como:
```text
{"name":"Nueva tarea","empieza_por_filtro":true}
```

### Paso 8 — Una Template choice

Una **Template** con la plantilla de la semana 10 del tipo de nota que más creas, la carpeta de su tipo y **Add to command palette** activado. Comprueba que la plantilla existe:
```bash
jq -r '.choices[] | select(.type == "Template") | .templatePath' starter/.obsidian/plugins/quickadd/data.json | while IFS= read -r t; do ls "starter/$t"; done
```
Algo como:
```text
starter/templates/Object.md
```

### Paso 9 — Dos notas más, con tu Template choice

Crea con ella al menos 2 notas nuevas en `domain/`, con contenido propio, enlazadas desde un MOC. En **## Cómo está organizado** de Home, un párrafo nuevo: qué es una tarea en tu vault y qué filtro la define, qué consultas hay en `maps/`, qué captura cada choice y dónde cae, y qué haces en la revisión semanal.

Comprueba:
```bash
vaultcheck notes starter --folder domain
vaultcheck require-props starter --folder domain --keys type,status,created
```
La primera línea debe ser 21 o más; la segunda, que todas tienen las tres properties.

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
./scripts/verificar-semana.sh 11
```
Tras las líneas `Container ... Created` de Docker:
```
Semana 11 — Tasks, QuickAdd y captura
  ✅ Home.md viene de la semana 10, sin marcadores TODO
  ✅ Dataview 0.5.68 y Templater 2.26.0 siguen instalados
  ✅ Tasks instalado en .obsidian/plugins/obsidian-tasks-plugin/ con la versión fijada 8.6.0
  ✅ QuickAdd instalado en .obsidian/plugins/quickadd/ con la versión fijada 2.33.3
  ✅ Los cuatro plugins están activados en community-plugins.json
  ✅ Tasks tiene un tag como filtro global (Global task filter)
  ✅ Hay al menos 10 tareas con el filtro global
  ✅ Al menos 4 tareas tienen fecha límite (📅) que Tasks reconoce
  ✅ Ninguna tarea tiene una fecha imposible
  ✅ Al menos una tarea se repite (🔁)
  ✅ Al menos 2 tareas hechas, todas con fecha de cierre (✅)
  ✅ Una nota de maps/ tiene al menos 2 consultas tasks
  ✅ Una consulta tasks muestra las pendientes (not done) agrupadas (group by)
  ✅ QuickAdd tiene una captura (Capture) disponible como comando
  ✅ Una captura escribe una tarea con el filtro global de Tasks
  ✅ QuickAdd crea notas desde una plantilla que existe (Template), disponible como comando
  ✅ domain/ tiene al menos 21 notas con type, status y created
  ✅ Ningún enlace interno roto, tampoco a encabezados ni bloques
18/18 comprobaciones superadas.
```

## Entrega

Haz commit de `3-proyecto/starter/` en tu fork y comparte el enlace con el instructor. En el commit van `templates/`, `scripts/`, `views/`, las notas y los `data.json` de los cuatro plugins; el `main.js` de cada plugin no. Quien clone tu vault reinstala los plugins con el Paso 1 y activa **Trigger Templater on new file creation** en su equipo: ese interruptor no viaja con el vault. Las choices de QuickAdd y el filtro global de Tasks sí viajan, porque están en sus `data.json`.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 05 — Un flujo de captura completo](../2-practicas/lab-05-flujo-de-captura/README.md) | [Rúbrica de evaluación](../rubrica-evaluacion.md) → |

[↑ Semana 11](../README.md)
