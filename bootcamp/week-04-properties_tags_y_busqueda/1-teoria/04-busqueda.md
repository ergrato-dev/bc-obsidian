# Búsqueda

## El buscador

El core plugin **Search** busca en todo el vault: `Ctrl+Shift+F` (`Cmd+Shift+F`) o la pestaña **Search** de la barra izquierda. Desde Obsidian 1.15 ignora las tildes (`cafe` encuentra `café`) y ordena por relevancia si eliges **Relevance** en el orden de resultados.

Sin operadores, busca **todas las palabras** en cualquier parte de la nota (nombre o contenido), en cualquier orden.

## Combinar términos

| Escribes | Encuentra |
|---|---|
| `luna binoculares` | Notas con las dos palabras (Y) |
| `luna OR saturno` | Notas con cualquiera de las dos |
| `"cuarto creciente"` | La frase exacta |
| `-ciudad` | Excluye notas con esa palabra |
| `luna (binoculares OR telescopio)` | Paréntesis para agrupar |
| `/\d{2,} mm/` | Expresión regular entre `/` |

## Operadores de alcance

Un operador limita **dónde** se busca. Va seguido de `:` y del término (con paréntesis si son varias palabras):

| Operador | Busca en | Ejemplo |
|---|---|---|
| `file:` | El nombre del archivo | `file:luna` |
| `path:` | La ruta (carpetas) | `path:domain` |
| `content:` | Solo el contenido | `content:Tycho` |
| `tag:` | Tags (incluye los hijos) | `tag:#topic/planets` |
| `line:( )` | Todos los términos en **la misma línea** | `line:(luna binoculares)` |
| `block:( )` | En el mismo bloque | `block:(cráter rayos)` |
| `section:( )` | En la misma sección (entre encabezados) | `section:(qué buscar mares)` |
| `task:` / `task-todo:` / `task-done:` | Solo en tareas / pendientes / hechas | `task-todo:fotografiar` |
| `match-case:` / `ignore-case:` | Distinguir mayúsculas o no | `match-case:M45` |

## Buscar por properties

| Escribes | Encuentra |
|---|---|
| `[status]` | Notas que **tienen** la property `status` |
| `[status:draft]` | Notas con `status` igual a `draft` |
| `[status:draft OR review]` | Con cualquiera de los dos valores |
| `-[status:done]` | Las que no están terminadas |
| `path:domain -[status]` | Notas de `domain/` a las que les falta `status` |

Para comparar números o fechas ("rating mayor que 3", "creadas este mes") el buscador se queda corto: lo harás con fórmulas en Bases (semana 08).

## Búsquedas guardadas en la nota

Un bloque de código con lenguaje `query` muestra **resultados en vivo** dentro de una nota:

~~~markdown
```query
path:domain [status:draft]
```
~~~

En Reading view y Live Preview aparece la lista de notas que cumplen la búsqueda, y se actualiza sola al cambiar las notas. Es la base de un panel de control (*dashboard*) en `Home`. En la semana 08 (Bases) y la 09 (Dataview) verás formas más potentes de hacer lo mismo con tablas.

## Opciones de resultados

Junto al campo de búsqueda: **Match case**, **Explain search term** (traduce tu búsqueda a palabras: útil para depurar una búsqueda que no da lo esperado), **Collapse results**, **Show more context** y el orden. **Copy search results** copia la lista como enlaces.

## Ideas clave

- Espacio = Y; `OR`, `-`, comillas y paréntesis para el resto.
- `path:`, `tag:`, `line:()`, `[property:valor]` acotan dónde y qué se busca.
- Un bloque `query` guarda una búsqueda viva dentro de una nota.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Tags](03-tags.md) | [Índice de labs](../2-practicas/README.md) → |

[↑ Semana 04](../README.md)
