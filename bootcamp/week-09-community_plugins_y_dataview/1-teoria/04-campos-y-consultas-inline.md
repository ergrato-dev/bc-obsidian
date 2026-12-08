# Campos inline, consultas inline y `this`

## Datos en medio del texto

El frontmatter describe la nota entera. A veces un dato pertenece a un párrafo o a una tarea: la calidad del cielo de una noche concreta, la fecha límite de una tarea. Dataview lee también **campos inline**, escritos en el cuerpo con **doble dos puntos**:

~~~markdown
seeing:: 4
Noche fría, con [temperatura:: -3] grados a medianoche.
- [ ] Dibujar las lunas de Júpiter [due:: 2026-12-10]
~~~

| Forma | Dónde | Se ve en Reading view |
|---|---|---|
| `clave:: valor` | Sola en su línea | Clave y valor |
| `[clave:: valor]` | Dentro de una frase o una tarea | Clave y valor |
| `(clave:: valor)` | Dentro de una frase | Solo el valor |

El valor llega hasta el final de la línea (o hasta el corchete). Dataview reconoce el tipo solo: `4` es número; `2026-12-10`, fecha; `[[Luna]]`, enlace. Un campo inline en una tarea pertenece a esa tarea (`due` en una consulta `TASK`), y Dataview además lo copia a la nota.

Con **un solo** `:` no hay campo: `seeing: 4` en el cuerpo es una frase.

### Nombres de campo

Usa los mismos criterios que en las properties: inglés, minúsculas, `snake_case`. Una clave con espacios o mayúsculas (`Seeing Noche`) se consulta por su versión simplificada, en minúsculas y con guiones (`seeing-noche`): fácil de equivocar.

### ¿Frontmatter o inline?

| Usa | Cuando el dato… |
|---|---|
| Frontmatter | Describe la nota entera y quieres verlo en **Properties**, en Bases y en la búsqueda `[status:draft]` |
| Campo inline | Pertenece a un párrafo o a una tarea, o hay varios en la nota |

Bases y la búsqueda de Obsidian **no leen campos inline**: solo Dataview los ve. Lo que tenga que servir fuera de Dataview, en el frontmatter.

## Consultas inline

Una consulta inline es código en línea que empieza por `=` y muestra **un solo valor** en mitad del texto:

~~~markdown
Esta nota se llama `= this.file.name` y la enlazan `= length(this.file.inlinks)` notas.
Hoy es `= date(today)`. La Luna tiene magnitud `= [[Luna]].magnitude`.
~~~

Admite cualquier expresión (campos, funciones, aritmética), pero no comandos: nada de `FROM`, `WHERE` ni `TABLE`. El `=` es el prefijo por defecto; se cambia en **Settings → Dataview**, en el ajuste del prefijo de las consultas inline.

## `this`: la nota donde está la consulta

`this` es la página que contiene la consulta. Sirve para escribir una consulta una vez y reutilizarla en cualquier nota:

~~~markdown
```dataview
LIST
FROM [[]]
WHERE file.folder = "journal"
```
~~~

Pegada en **Luna**, lista las noches del diario que enlazan a la Luna; pegada en **Júpiter**, las de Júpiter. `FROM [[]]` es lo mismo que `WHERE contains(file.outlinks, this.file.link)`: notas con un enlace de salida hacia esta. Las notas que **esta** enlaza son `FROM outgoing([[]])`.

## Ajustes en `data.json`

**Settings → Dataview** guarda lo que cambias en `.obsidian/plugins/dataview/data.json`. Los que importan esta semana:

| Ajuste | Clave en `data.json` | Por defecto |
|---|---|---|
| Consultas inline | `enableInlineDataview` | `true` |
| Consultas JavaScript | `enableDataviewJs` | `false` |
| Prefijo de consulta inline | `inlineQueryPrefix` | `"="` |
| Formato de fecha | `defaultDateFormat` | `"MMMM dd, yyyy"` |
| Aviso de resultado vacío | `warnOnEmptyResult` | `true` |

**DataviewJS** ejecuta JavaScript escrito en tus notas: el mismo riesgo que un plugin, ahora en cada nota que pegues de otro sitio. Se queda apagado hasta la semana 10.

## Dataview o Bases

| Pregunta | Mejor con |
|---|---|
| Catálogo que editas desde la tabla | Bases |
| Tareas de muchas notas, marcables | Dataview (`TASK`) |
| Datos en el cuerpo de la nota | Dataview (campos inline) |
| Un valor dentro de una frase | Dataview (consulta inline) |
| Que funcione en un vault en Restricted mode, sin community plugins | Bases |

Las dos leen tus notas y no guardan datos propios: si borras el panel, tus notas siguen igual. Elige por la pregunta, no por costumbre.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Fuentes, filtros y grupos](03-fuentes-filtros-y-grupos.md) | [Índice de labs](../2-practicas/README.md) → |

[↑ Semana 09](../README.md)
