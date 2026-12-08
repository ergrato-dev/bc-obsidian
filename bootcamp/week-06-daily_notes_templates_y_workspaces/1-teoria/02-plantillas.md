# Plantillas y variables

## El core plugin Templates

Una **plantilla** es una nota normal guardada en una carpeta especial. El core plugin **Templates** copia su contenido en la nota activa con el comando **Templates: Insert template**. La carpeta se elige en **Settings → Templates → Template folder location** y se guarda en `.obsidian/templates.json`:

~~~json
{
  "folder": "templates",
  "dateFormat": "YYYY-MM-DD",
  "timeFormat": "HH:mm"
}
~~~

Insertar es copiar: la plantilla y la nota quedan independientes. Si mañana mejoras la plantilla, las notas creadas antes no cambian.

## Las tres variables

![Una plantilla con las variables title, date y time pasa por Insert template y sale como una nota con el título, la fecha y la hora del momento de insertar](../0-assets/02-de-plantilla-a-nota.svg)

| Variable | Se sustituye por | Ejemplo |
|---|---|---|
| `{{title}}` | El título de la nota activa | `Marte` |
| `{{date}}` | La fecha de hoy, en el formato por defecto | `2026-12-07` |
| `{{time}}` | La hora actual, en el formato por defecto | `21:40` |

No hay más. Cualquier otra cosa entre llaves, como `{{titulo}}` o `{{autor}}`, se copia tal cual. Las variables con lógica (preguntar un valor, calcular fechas, leer otras notas) llegan en la semana 10 con el plugin de la comunidad Templater.

Las variables se sustituyen **una vez, al insertar**. `{{date}}` es el día en que insertas la plantilla, no el día del que habla la nota. Si insertas la plantilla de daily note en la nota de hace una semana, su `created` tendrá la fecha de hoy.

## Formatos

`{{date}}` y `{{time}}` aceptan un formato propio tras dos puntos:

~~~markdown
Empecé a las {{time:HH:mm}} del {{date:DD/MM/YYYY}}, semana {{date:WW}} del año.
~~~

Los tokens son los de **Moment.js**:

| Token | Significa | Ejemplo |
|---|---|---|
| `YYYY` | Año | `2026` |
| `MM` / `DD` | Mes y día, con cero | `12` / `07` |
| `WW` | Semana del año (ISO) | `50` |
| `dddd` | Día de la semana (en el idioma de la interfaz) | `Monday` |
| `HH:mm` | Hora y minutos, 24 h | `21:40` |

Los formatos por defecto (**Date format** y **Time format** en los ajustes de Templates) afectan a toda variable sin formato propio. Déjalos en `YYYY-MM-DD` y `HH:mm`: una property de tipo **Date** solo entiende `YYYY-MM-DD`, y si cambias el formato por defecto, todo `created: "{{date}}"` se rompe. Para mostrar una fecha a tu gusto, pon el formato en la variable del cuerpo.

## Las comillas en el frontmatter

El frontmatter es YAML, y en YAML las llaves `{ }` abren un diccionario. Esta línea no es texto:

~~~yaml
created: {{date}}
~~~

Para YAML es un diccionario dentro de otro, y el frontmatter entero deja de ser válido: Obsidian no muestra las properties y `vaultcheck frontmatter` lo marca como error. Con comillas es un texto normal, que Templates sustituye al insertar:

~~~yaml
created: "{{date}}"
~~~

Escribe y edita las plantillas en **Source mode**. En Live Preview, el panel de properties interpreta el YAML y puede reescribir las variables que no llevan comillas.

## Insertar

1. Coloca el cursor donde quieres el contenido.
2. `Ctrl+P` → **Templates: Insert template** → elige la plantilla.

El cuerpo se inserta en el cursor. Las properties de la plantilla, en cambio, van siempre al frontmatter de la nota: se añaden a las que ya tenía y se funden con ellas (teoría 03). Para no abrir la paleta cada vez, asigna un atajo en **Settings → Hotkeys**; se guarda en `.obsidian/hotkeys.json`.

Además de las plantillas, **Templates: Insert current date** e **Insert current time** escriben solo la fecha o la hora en el cursor.

## Ideas clave

- Insertar una plantilla copia su texto y sustituye `{{title}}`, `{{date}}` y `{{time}}` en ese momento.
- Los formatos van en la variable; los formatos por defecto se quedan en `YYYY-MM-DD` y `HH:mm`.
- En el frontmatter, toda variable va entre comillas, y las plantillas se editan en Source mode.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Notas diarias: un registro con fecha](01-notas-diarias.md) | [Teoría — Plantillas por tipo de nota](03-plantillas-por-tipo.md) → |

[↑ Semana 06](../README.md)
