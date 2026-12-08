# Captura con QuickAdd

## Capturar es escribir sin decidir dónde

Una idea o una tarea se pierde en el tiempo que tardas en decidir en qué nota va. **QuickAdd** es un community plugin que convierte esa decisión en un comando: escribes el texto, y QuickAdd lo coloca donde hayas configurado, en la nota y la sección correctas. La decisión se toma una vez, al configurar el comando, y no cada vez que capturas.

QuickAdd organiza su trabajo en **choices** (opciones), que se guardan en `.obsidian/plugins/quickadd/data.json`:

| Tipo | Hace | En este bootcamp |
|---|---|---|
| **Template** | Crea una nota nueva desde una plantilla, en una carpeta | Sí |
| **Capture** | Añade texto a una nota, en el sitio que elijas | Sí |
| **Macro** | Ejecuta una secuencia de comandos y scripts | Solo teoría |
| **Multi** | Una carpeta que agrupa otras choices | Sí |

Una choice con **Add to command palette** activado aparece en `Ctrl+P` con su nombre. Las demás solo se ejecutan desde el comando **QuickAdd: Run**, que abre la lista.

## Capturar desde el navegador: Web Clipper

**Obsidian Web Clipper** es la extensión oficial y gratuita de Obsidian para Chrome, Firefox, Safari y Edge. Su botón **Add to Obsidian** guarda la página que estás leyendo como una nota Markdown en tu vault: el artículo limpio, sin menús ni anuncios, con la URL de origen en las properties. Es la C de CODE (*Capture*, semana 05) para lo que lees en la web, igual que QuickAdd lo es para lo que piensas.

Cada plantilla de Web Clipper tiene un campo **Note location**, que por defecto es `Clippings`. Si lo cambias a `inbox`, lo que recortas cae en el mismo sitio que el resto de tus capturas, a la espera de procesarlo. Las imágenes quedan enlazadas a su URL y no se descargan; el comando **Download attachments for current file** las baja al vault. El código es abierto y no envía nada fuera de tu equipo, salvo si activas **Interpreter**, que manda el contenido de la página al proveedor de modelos de lenguaje que configures.

## Una Capture, ajuste a ajuste

Una Capture decide tres cosas: **dónde** escribe, **en qué punto** del archivo y **qué** escribe.

| Ajuste | Qué decide | Valor de ejemplo |
|---|---|---|
| **Capture to** | El archivo de destino; admite variables | `journal/{{DATE:YYYY-MM-DD}}.md` |
| **Create file if it doesn't exist** | Si crea el archivo cuando falta, y con qué plantilla | Activado, con `templates/Daily.md` |
| **Write position** → **After line…** | Justo debajo de un encabezado que indicas | `## Tareas` |
| **Capture format** | La línea exacta que se escribe | `#task {{VALUE}} 📅 {{VDATE:fecha límite,YYYY-MM-DD}}` |
| **Task** | Escribe la línea como `- [ ]` | Activado para las tareas |

![Un comando de QuickAdd escribe en la daily note, en inbox o en domain; Tasks reúne las tareas en maps/Tareas y la revisión semanal las procesa](../0-assets/02-flujo-de-captura.svg)

Sin **Create file if it doesn't exist**, un comando que apunta a la daily de hoy falla la primera vez del día, porque el archivo aún no existe. Con él, QuickAdd lo crea con la plantilla y escribe después.

Si el encabezado de **After line…** no existe en el archivo, la captura no sabe dónde ir: con **Create line if not found** activado lo crea; sin él, falla. Escribe el encabezado exactamente como está en la nota, con sus `##`.

## Variables del formato

El **Capture format** es texto con variables entre llaves dobles:

| Variable | Se sustituye por |
|---|---|
| `{{VALUE}}` | Lo que escribes en el cuadro que se abre al ejecutar |
| `{{DATE:YYYY-MM-DD}}` | La fecha de hoy con ese formato |
| `{{VDATE:fecha límite,YYYY-MM-DD}}` | Una fecha que se pregunta, con etiqueta y formato; admite «tomorrow» o «next monday», en inglés |
| `{{VALUE:alta,media,baja}}` | Una lista para elegir |

Estas variables son de QuickAdd, no de Templater (`<% %>`) ni del plugin Templates (`{{date}}`): son tres sistemas distintos que conviven. Una Template choice que usa una plantilla con comandos de Templater los ejecuta después de crear la nota, si Templater está instalado.

## Qué guarda `data.json`

```json
{ "name": "Nueva tarea", "type": "Capture", "command": true,
  "captureTo": "journal/{{DATE:YYYY-MM-DD}}.md",
  "task": true, "format": { "enabled": true, "format": "#task {{VALUE}} 📅 {{VDATE:fecha límite,YYYY-MM-DD}}" },
  "insertAfter": { "enabled": true, "after": "## Tareas" } }
```

Cada ajuste del formulario es una clave de este JSON. Por eso las choices viajan con el vault y se revisan con `jq`: en el lab 03 comprobarás cada una desde la terminal.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Consultas de tareas](02-consultas-de-tareas.md) | [Teoría — Un flujo de captura que se sostiene](04-flujo-de-captura.md) → |

[↑ Semana 11](../README.md)
