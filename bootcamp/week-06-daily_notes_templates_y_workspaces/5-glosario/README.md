# Glosario — Semana 06

| Término | Definición en una línea | Ejemplo |
|---|---|---|
| Core plugin | Plugin que viene con Obsidian y se activa en **Settings → Core plugins** | Daily notes, Templates |
| Daily note | Nota de un día, con la fecha como nombre | `journal/2026-12-07.md` |
| `journal/` | Carpeta del vault donde viven las daily notes | `journal/2026-12-01.md` |
| Date format | Patrón de Moment.js que da nombre a las daily notes o formatea `{{date}}` | `YYYY-MM-DD` |
| Moment.js | Librería de fechas cuyos tokens usa Obsidian | `DD/MM/YYYY`, `WW` |
| Plantilla | Nota de `templates/` cuyo texto se copia en la nota activa | `templates/Object.md` |
| Variable de plantilla | Marcador que Templates sustituye al insertar | `{{title}}`, `{{date}}`, `{{time}}` |
| Insert template | Comando que copia una plantilla en el cursor y funde sus properties | `Ctrl+P` → **Templates: Insert template** |
| Source mode | Modo de edición que muestra el Markdown y el YAML tal cual | Editar plantillas sin que se reescriban |
| Plantilla por tipo | Una plantilla para cada valor de `type`, con sus properties y secciones | `Instrument.md` → `type: instrument` |
| Workspace | Distribución de la ventana guardada con nombre | **Escritura**, **Revisión** |
| `workspace.json` | Estado actual de la ventana; se ignora en Git | `lastOpenFiles` |
| `workspaces.json` | Layouts guardados; se versiona | `{"workspaces": {"Escritura": …}}` |
| Hotkey | Atajo de teclado asignado a un comando, guardado en `hotkeys.json` | `Alt+T` → Insert template |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Recursos — web](../4-recursos/webgrafia/README.md) | [Semana 07 — Canvas y JSON Canvas](../../week-07-canvas_y_json_canvas/README.md) → |

[↑ Semana 06](../README.md)
