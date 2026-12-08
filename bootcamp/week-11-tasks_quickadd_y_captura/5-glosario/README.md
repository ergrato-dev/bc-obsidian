# Glosario — Semana 11

| Término | Definición en una línea | Ejemplo |
|---|---|---|
| Tasks | Community plugin que lee las casillas con campos y las consulta desde todo el vault | id `obsidian-tasks-plugin`, versión 8.6.0 |
| Global task filter | Texto que una línea debe contener para contar como tarea de Tasks | `#task`; clave `globalFilter` de `data.json` |
| Campo de tarea | Dato de una tarea, escrito como emoji más valor al final de la línea | `📅 2026-12-09` |
| Fecha límite | Campo `📅`: el día en que la tarea vence | `📅 2026-12-20` |
| Fecha programada | Campo `⏳`: el día en que piensas hacerla, no el que vence | `⏳ 2026-12-10` |
| Fecha de cierre | Campo `✅` que Tasks escribe al marcar la tarea como hecha | `✅ 2026-12-08` |
| Tarea repetida | Tarea con `🔁`: al marcarla, Tasks crea la siguiente | `🔁 every week` |
| Bloque `tasks` | Bloque de código cuyas líneas son filtros, orden y agrupación de tareas | `not done` y `group by filename` |
| `explain` | Línea de una consulta que muestra cómo la entendió Tasks | Se añade al final y se quita al terminar |
| QuickAdd | Community plugin que ejecuta *choices*: crear notas, añadir texto, correr scripts | id `quickadd`, versión 2.33.3 |
| Choice | Cada opción de QuickAdd, de tipo Template, Capture, Macro o Multi | Se guarda en `choices` de `data.json` |
| Capture | Choice que añade una línea a una nota, en la posición que indicas | `journal/{{DATE:YYYY-MM-DD}}.md`, **After line…** `## Tareas` |
| Variable de formato | Texto entre llaves dobles que QuickAdd sustituye al ejecutar | `{{VALUE}}`, `{{VDATE:fecha límite,YYYY-MM-DD}}` |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Recursos — web](../4-recursos/webgrafia/README.md) | [Semana 12 — CSS snippets y temas](../../week-12-css_snippets_y_temas/README.md) → |

[↑ Semana 11](../README.md)
