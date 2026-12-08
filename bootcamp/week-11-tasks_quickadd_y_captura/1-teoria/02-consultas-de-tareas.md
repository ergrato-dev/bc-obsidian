# Consultas de tareas

## Un bloque `tasks`

Una consulta es un bloque de código cuyo lenguaje es `tasks`. Cada línea es una condición; Tasks las combina con **y** y dibuja el resultado como una lista de tareas en la que puedes marcar casillas, y el cambio llega al archivo de origen.

````markdown
```tasks
not done
due before 2026-12-20
sort by due
```
````

Tres tipos de línea: **filtros** (qué tareas), **orden** (`sort by`) y **agrupación** (`group by`). Una línea que Tasks no entiende rompe la consulta entera: en la nota aparece el mensaje de error en lugar de la lista, así que prueba cada línea que añadas.

## Filtros que usarás

| Línea | Deja pasar |
|---|---|
| `not done` / `done` | Abiertas / cerradas |
| `has due date` / `no due date` | Con o sin fecha límite |
| `due before 2026-12-20` | Vencen antes de esa fecha (la propia fecha no entra) |
| `due on or before 2026-12-20` | Vencen ese día o antes |
| `due in 14 days` y `due before in 14 days` | Fechas relativas a hoy |
| `done after 7 days ago` | Cerradas en la última semana |
| `is recurring` | Las que llevan `🔁` |
| `priority is above none` | Con prioridad media o más (la baja, `🔽`, queda por debajo de «sin prioridad») |
| `path includes journal` | Escritas en notas cuya ruta contiene `journal` |
| `description includes Saturno` | Cuya descripción contiene ese texto |
| `tags include #topic/deep-sky` | Con ese tag |

Las fechas relativas cambian cada día: sirven para un panel vivo («lo que vence esta semana») y no para un ejercicio que quieres repetir con el mismo resultado. En los labs usarás fechas absolutas.

Una tarea sin fecha límite **no** pasa `due before ...`: falla la condición, no la cumple por defecto. Si quieres «sin fecha o con fecha próxima», escribe `(no due date) OR (due before 2026-12-20)`; la sintaxis completa de combinación está en la documentación de Tasks.

## Orden, agrupación y presentación

````markdown
```tasks
not done
group by filename
sort by due
short mode
limit 20
```
````

- `sort by due`, `sort by priority`, `sort by done reverse`: se pueden encadenar varias líneas `sort by`; la primera manda y las siguientes desempatan.
- `group by filename` reparte las tareas bajo un encabezado por nota; `group by due`, por día; `group by folder`, por carpeta.
- `short mode` recorta la lista: solo los iconos de los campos, sin el texto de la fecha.
- `limit 20` corta tras 20 tareas.
- `hide backlink` oculta el enlace a la nota de origen; `hide tags`, los tags.

`explain` imprime, bajo la consulta, cómo ha entendido Tasks cada línea. Es la herramienta para depurar: añádela, lee y quítala.

## Consultas globales y por nota

Cada bloque `tasks` ve todo el vault, no solo su nota. Para limitarlo a la nota donde está escrito, usa `path includes {{query.file.path}}` o `filename includes {{query.file.filename}}`: Tasks sustituye esas variables por los datos de la nota que contiene la consulta. Así una misma consulta, copiada a todas las plantillas de un tipo, muestra siempre las tareas de su nota.

Los ajustes de Tasks también tienen una **Global query**: líneas que se añaden a cada consulta de tu vault. Úsala para algo que quieras siempre, como ocultar los tags, y no para filtros que cambien el resultado: la consulta que lees en la nota dejaría de ser la que se ejecuta.

## Cuándo una consulta de Tasks y cuándo Dataview

| Pregunta | Herramienta |
|---|---|
| «Mis tareas abiertas, por fecha» | `tasks` |
| «Tareas por nota, con progreso y ratio de hechas» | `dataviewjs` (semana 10) |
| «Notas con tareas abiertas» | DQL, `FROM` + `WHERE` |

`tasks` es la primera opción para listar y marcar tareas, y no necesita JavaScript. Dataview entra cuando la pregunta es sobre las notas, no sobre las tareas.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Tasks: tareas que se pueden consultar](01-tasks.md) | [Teoría — Captura con QuickAdd](03-captura-con-quickadd.md) → |

[↑ Semana 11](../README.md)
