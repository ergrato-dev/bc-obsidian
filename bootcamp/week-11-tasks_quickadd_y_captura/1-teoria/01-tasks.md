# Tasks: tareas que se pueden consultar

## Una casilla no es una tarea

En la semana 02 aprendiste la lista de tareas de Markdown: `- [ ] Comprar pilas`. Obsidian la dibuja como una casilla, pero no sabe nada más de ella. No tiene fecha, no se repite y no puedes pedirle «todo lo que vence esta semana» sin escribir una consulta de Dataview a mano (semana 09).

**Tasks** es un community plugin que añade tres cosas a esas líneas sin cambiar el archivo: **campos** (fecha límite, prioridad, repetición), **comandos** para editarlos y **consultas** que reúnen las tareas de todo el vault. La tarea sigue siendo una línea de texto en tu nota: si desinstalas el plugin, no pierdes nada.

![Una línea de tarea con la casilla, el filtro global #task, la descripción con un enlace y, al final, la prioridad, la fecha límite y la fecha de cierre; los campos solo cuentan al final de la línea](../0-assets/01-anatomia-de-una-tarea.svg)

## Los campos, con emoji

Tasks guarda cada campo como un emoji seguido del valor:

| Campo | Se escribe | Para qué |
|---|---|---|
| Fecha límite | `📅 2026-12-09` | Cuándo vence |
| Programada | `⏳ 2026-12-09` | Cuándo piensas hacerla |
| De inicio | `🛫 2026-12-09` | No tiene sentido antes de esa fecha |
| Prioridad | `⏫` alta, `🔼` media, `🔽` baja | Orden |
| Repetición | `🔁 every week` | Al marcarla, nace la siguiente |
| De cierre | `✅ 2026-12-08` | La escribe Tasks al marcarla |

No tienes que memorizar los emoji: el comando **Tasks: Create or edit task** (`Ctrl+P`) abre un formulario y escribe la línea por ti.

**Los campos solo cuentan al final de la línea.** `- [ ] #task Ver Saturno 📅 2026-12-09 con los binoculares` es una tarea sin fecha: Tasks lee lo que hay detrás del emoji como parte de la descripción. Es el fallo más frecuente, y no da error: la tarea simplemente no aparece en las consultas por fecha.

## El filtro global

Cada lista de pasos con casillas, como «Correas ajustadas» o «Tapas en la bolsa», es una lista de comprobación, no una tarea. Si Tasks las tratara todas como tareas, tus consultas se llenarían de ellas. Por eso existe el **Global task filter**: un texto, normalmente un tag, que una línea debe contener para contar como tarea. Con `#task`:

```markdown
- [ ] #task Engrasar el enfocador 📅 2026-12-20
- [ ] Correas ajustadas
```

La primera es tarea; la segunda sigue siendo una casilla de Obsidian, sin consultas ni campos. Elegir el filtro es decidir qué cuenta como tarea en tu vault. Si lo cambias después, las líneas que ya tienen el filtro viejo dejan de contar.

## Marcar como hecha

Al marcar una tarea con un clic en la casilla (en Reading view o en Live Preview) o con el comando **Tasks: Toggle task done**, Tasks cambia `[ ]` por `[x]` y añade `✅` con la fecha de hoy, si el ajuste **Set done date on every completed task** está activado. Si la tarea tiene `🔁`, Tasks escribe además una línea nueva con la siguiente fecha. Todo eso es texto: puedes verlo con `cat` o `grep`.

Una tarea cancelada lleva `[-]` y `❌` con su fecha. Una tarea «hecha» sin `✅` es un síntoma: se marcó con otra herramienta, o con un editor de texto, y Tasks no pudo anotar el día.

## Qué va a git y qué no

El código de Tasks se reinstala con `scripts/instalar-plugin.sh obsidian-tasks-plugin VAULT`, que comprueba el hash de la versión fijada (8.6.0). En git van sus ajustes, `.obsidian/plugins/obsidian-tasks-plugin/data.json`, y tus notas con las tareas. El filtro global está en `globalFilter`; el interruptor de la fecha de cierre, en `setDoneDate`.

## Tasks y las TASK de Dataview

Dataview también lista tareas (`TASK` en DQL, semana 09) y lee los campos en corchetes, `[due:: 2026-12-12]`. Tasks, con su formato por defecto, lee solo los emoji. Una línea puede usar un formato u otro, pero cada plugin ve únicamente el suyo. En este bootcamp las tareas usan Tasks, y las consultas sobre ellas van en bloques `tasks`.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Semana 11 — Tasks, QuickAdd y captura](../README.md) | [Teoría — Consultas de tareas](02-consultas-de-tareas.md) → |

[↑ Semana 11](../README.md)
