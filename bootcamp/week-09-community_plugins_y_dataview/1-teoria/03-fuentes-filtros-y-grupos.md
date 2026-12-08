# Fuentes, filtros y grupos

## Una consulta es un tubo

![FROM elige 7 notas de las 12 del vault, WHERE deja 5, SORT las ordena, GROUP BY las reparte en 2 grupos y TABLE dibuja el resultado](../0-assets/03-tubo-de-una-consulta.svg)

Cada comando recibe las páginas que deja el anterior y entrega las suyas al siguiente. Por eso el orden importa: un `LIMIT 3` antes de `SORT` corta tres páginas cualesquiera y después las ordena; detrás de `SORT`, se queda con las tres primeras.

## `FROM`: de dónde salen las páginas

| Fuente | Escritura | Devuelve |
|---|---|---|
| Carpeta | `FROM "domain"` | Las notas de `domain/` y sus subcarpetas. Siempre entre comillas, sin `/` final |
| Tag | `FROM #topic/solar-system` | Las notas con ese tag o uno hijo. Sin comillas |
| Enlaces de entrada | `FROM [[Luna]]` | Las notas que enlazan a **Luna** |
| Enlaces de salida | `FROM outgoing([[Mapa del cielo]])` | Las notas a las que enlaza el MOC |

Se combinan con `and`, `or` y paréntesis, y se niegan con `-`: `FROM "domain" and -#topic/instruments`. `FROM [[]]`, con el enlace vacío, son las notas que enlazan a la nota donde está la consulta.

Sin `FROM`, la consulta recorre el vault entero, plantillas y daily notes incluidas.

## `WHERE`: quedarse con las que cumplen

`WHERE` evalúa una condición en cada página y deja pasar las que dan verdadero:

~~~markdown
WHERE status = "draft"
WHERE magnitude < 1
WHERE type = "object" and status != "done"
WHERE contains(file.tags, "#topic/deep-sky")
WHERE created >= date(today) - dur(30 days)
~~~

Reglas que evitan la mayoría de errores:

- **El texto, entre comillas.** `status = draft` compara `status` con un campo llamado `draft`, que no existe: no pasa ninguna nota.
- **Las fechas, con `date()`.** `date(today)`, `date(2026-11-01)`. Un `"2026-11-01"` entre comillas es texto, no fecha.
- **Un campo que no existe vale `null`.** No da error: la condición falla en silencio, o la celda sale con un guion. Si una columna está vacía, revisa primero cómo se llama el campo en tus notas.

## `SORT` y `LIMIT`

`SORT created DESC` ordena de más nueva a más antigua; `ASC` (por defecto) al revés. Varios criterios van separados por comas: `SORT type ASC, file.name ASC`. `LIMIT 5` se queda con las cinco primeras.

## `GROUP BY`: una fila por grupo

`GROUP BY type` junta las páginas con el mismo `type`. Después de agruparlas, cada resultado ya no es una nota sino un grupo con dos campos:

- `key`: el valor común (`instrument`, `object`).
- `rows`: las páginas del grupo. Sus campos se piden con `rows.`: `rows.file.link`, `rows.status`.

~~~markdown
```dataview
TABLE rows.file.link AS "Notas", length(rows) AS "Cuántas"
FROM "domain"
GROUP BY type
```
~~~

La primera columna pasa a llamarse **Group** y muestra `key`. Pedir `status` en vez de `rows.status` después de agrupar da una columna vacía: el grupo no tiene `status`, lo tienen sus filas.

## `FLATTEN`: una fila por valor de una lista

`FLATTEN file.tags AS tag` repite cada nota una vez por tag. Junto con `GROUP BY tag`, cuenta cuántas notas tiene cada tag.

## Funciones útiles

| Función | Para qué | Ejemplo |
|---|---|---|
| `length(x)` | Elementos de una lista | `length(file.inlinks)` |
| `contains(lista, x)` | ¿Está x en la lista o en el texto? | `contains(file.tags, "#topic/deep-sky")` |
| `default(x, y)` | y si x es `null` | `default(magnitude, "—")` |
| `choice(c, a, b)` | a si se cumple c; si no, b | `choice(status = "done", "✅", "✏️")` |
| `dateformat(f, "…")` | Fecha como texto | `dateformat(created, "yyyy-MM")` |
| `date(today)`, `dur(…)` | Hoy y una duración | `date(today) - dur(7 days)` |

Todas sirven en columnas, `WHERE`, `SORT` y `GROUP BY`.

## Tareas

`TASK` no devuelve notas, sino las **tareas** de las notas: cada línea `- [ ]` o `- [x]`. Sus campos propios son `completed`, `text` y los campos inline que lleve entre corchetes (`[due:: 2026-12-10]`).

~~~markdown
```dataview
TASK
FROM "journal"
WHERE !completed
GROUP BY file.link
```
~~~

Devuelve las tareas pendientes del diario, agrupadas por día. Una tarea solo se reconoce con el formato exacto: guion, espacio, corchetes con un espacio o una `x` dentro y otro espacio. `-[ ]` y `- []` son texto.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Dataview y su lenguaje de consultas](02-dataview-y-dql.md) | [Teoría — Campos inline, consultas inline y `this`](04-campos-y-consultas-inline.md) → |

[↑ Semana 09](../README.md)
