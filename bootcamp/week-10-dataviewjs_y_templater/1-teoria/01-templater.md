# Templater: plantillas que ejecutan código

## Lo que no hace el plugin Templates

En la semana 06 usaste el core plugin **Templates**: copia el texto de una plantilla en la nota y sustituye tres variables, `{{title}}`, `{{date}}` y `{{time}}`. Nada más. No puede preguntarte nada, ni calcular la fecha de mañana, ni decidir qué tag poner según el tipo de objeto.

**Templater** es un community plugin que convierte cada plantilla en un pequeño programa. La plantilla sigue siendo una nota Markdown de `templates/`, pero entre `<%` y `%>` puedes escribir **comandos**: expresiones JavaScript que Templater evalúa al insertar la plantilla y cuyo resultado deja en su lugar.

![Una plantilla con comandos <% %> pasa por el motor de Templater, que llama a los módulos tp.file, tp.date, tp.system y tp.user, y escribe en la nota el texto con los resultados](../0-assets/01-de-plantilla-a-nota.svg)

```markdown
---
created: <% tp.date.now("YYYY-MM-DD") %>
---
# <% tp.file.title %>
```

Al insertarla en una nota llamada `Marte` el día 2026-12-08, la nota queda así:

```markdown
---
created: 2026-12-08
---
# Marte
```

Los comandos desaparecen: en la nota solo queda su resultado. Si abres una nota y ves `<% ... %>`, la plantilla se insertó con otro plugin (Templates) o Templater no llegó a ejecutarla.

## El objeto `tp`

Todo lo que Templater sabe hacer cuelga del objeto `tp`, dividido en **módulos**:

| Módulo | Para qué | Ejemplo |
|---|---|---|
| `tp.file` | La nota donde se inserta la plantilla | `tp.file.title`, `tp.file.folder()`, `tp.file.cursor()` |
| `tp.date` | Fechas con formato | `tp.date.now("YYYY-MM-DD", 7)`: dentro de una semana |
| `tp.frontmatter` | Las properties de la nota | `tp.frontmatter.status` |
| `tp.system` | Preguntar a quien crea la nota | `tp.system.prompt("Apertura en mm")` |
| `tp.user` | Tus propias funciones (teoría 04) | `tp.user.moon_phase(tp.file.title)` |
| `tp.config` | Cómo se lanzó la plantilla | `tp.config.run_mode` |

Los formatos de fecha son los de **Moment.js**, los mismos que usa el plugin Daily notes: `YYYY` año, `MM` mes, `DD` día, `dddd` nombre del día. El segundo argumento de `tp.date.now` es un desplazamiento en días: `-1` es ayer, `7` dentro de una semana. Con el tercero y el cuarto la fecha de partida deja de ser hoy: `tp.date.now("YYYY-MM-DD", 1, tp.file.title, "YYYY-MM-DD")` es el día siguiente al del título de la nota.

## Dos tipos de comando

| Sintaxis | Nombre | Qué hace |
|---|---|---|
| `<% expresión %>` | Interpolación | Escribe el resultado de la expresión |
| `<%* código %>` | Ejecución | Ejecuta JavaScript y no escribe nada (salvo que lo pidas con `tR`) |

Con la interpolación basta para casi todo. La ejecución sirve para guardar algo en una variable, decidir con `if` o renombrar la nota (teoría 02).

## Dónde se lanza una plantilla

- `Alt+E` (`Option+E` en macOS), o `Ctrl+P` → **Templater: Open insert template modal**: inserta una plantilla en la nota abierta, donde esté el cursor.
- `Ctrl+P` → **Templater: Create new note from template**: crea una nota nueva con la plantilla.
- **Templater: Replace templates in the active file**: ejecuta los comandos que ya están escritos en la nota abierta. Arregla una nota en la que alguien insertó una plantilla con Templates.
- Automáticamente al crear un archivo, con **Trigger Templater on new file creation** (teoría 02).

Templates y Templater pueden apuntar a la misma carpeta, pero si insertas una plantilla de Templater con Templates, los comandos quedan escritos tal cual. Por eso, al pasar a Templater, apaga el core plugin Templates: un solo camino para insertar plantillas.

## Dónde guarda Templater sus ajustes

Como Dataview, Templater guarda su configuración en `.obsidian/plugins/templater-obsidian/data.json`, que va a git:

```json
{
  "templates_folder": "templates",
  "trigger_on_file_creation_mode": "folder",
  "folder_templates": [{ "folder": "inbox", "template": "templates/Inbox.md" }],
  "user_scripts_folder": "scripts"
}
```

Tres ajustes **no** están ahí: **Trigger Templater on new file creation**, **Enable startup templates** y **Enable user system command functions**. Los tres ejecutan código sin que pulses nada, y Templater los guarda en el almacenamiento local de Obsidian en tu equipo, fuera del vault. Si clonas un vault ajeno, llega su lista de plantillas de carpeta, pero no se ejecutan hasta que tú activas el interruptor en ese equipo.

![Ajustes de Templater: en data.json, dentro del vault y en git, van la carpeta de plantillas, el modo y las reglas de carpeta y la carpeta de scripts; en el almacenamiento local del equipo, fuera del vault, los tres interruptores que ejecutan código sin pedirlo](../0-assets/02-donde-vive-cada-ajuste.svg)

## Riesgo

Un comando de Templater es JavaScript con el mismo acceso que el plugin: puede leer y escribir cualquier nota y, en escritorio, archivos fuera del vault. Inserta solo plantillas que hayas leído. Antes de copiar una plantilla de internet, busca en ella `<%*` y `tp.user`: ahí está el código que hace algo más que escribir texto.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Semana 10 — DataviewJS y Templater](../README.md) | [Teoría — Plantillas que preguntan y deciden](02-plantillas-que-preguntan.md) → |

[↑ Semana 10](../README.md)
