# Bases: tus notas como tabla

## Del panel de búsquedas a una tabla

En la semana 04 embebiste búsquedas en Home: `path:domain [status:draft]` devuelve las notas en borrador, pero solo como lista de títulos. Si quieres ver el `type`, la fecha `created` y el estado de cada nota a la vez, ordenarlas por fecha o contarlas, una búsqueda no alcanza. Te hace falta una **tabla**.

**Bases** es el core plugin que convierte tus notas en esa tabla: **cada fila es un archivo y cada columna es una property**. Viene activado en un vault nuevo (**Settings → Core plugins → Bases**).

![Tres notas con su frontmatter a la izquierda y, a la derecha, la tabla que construye una base: una fila por nota y una columna por property; una cuarta nota fuera de domain/ queda fuera por el filtro](../0-assets/01-de-notas-a-tabla.svg)

## Los datos viven en las notas

Una base no guarda datos. Guarda una **consulta**: qué archivos entran, qué columnas se ven y en qué orden. Los valores salen del frontmatter de cada nota, así que:

- Si añades una nota a `domain/`, aparece sola en la base. No hay que "darla de alta".
- Si editas una celda de la tabla, Obsidian escribe el cambio en el frontmatter de esa nota. Cambiar `status` en la base es lo mismo que cambiarlo en **Properties**.
- Si borras la base, tus notas siguen intactas.

Por eso las properties tipadas de la semana 04 importan ahora: una fecha guardada como `date` se ordena como fecha; si fuera texto, `2026-9-1` quedaría detrás de `2026-10-01`. Los tipos viven en `.obsidian/types.json`.

## Crear una base

Cada base es un archivo con extensión `.base`. Se crea de tres maneras:

- Clic derecho sobre una carpeta en **Files** → **New base**. Queda en esa carpeta.
- `Ctrl+P` (`Cmd+P` en macOS) → **Bases: Create new base**. Queda en la carpeta de la nota activa.
- `Ctrl+P` → **Bases: Insert new base**. Crea la base y la embebe en la nota que tienes abierta.

En `knowledge-vault`, las bases viven en `maps/`, junto a los MOC y los canvas: las tres son maneras de recorrer el dominio.

## Lo que ves al abrirla

Una base recién creada muestra **todos los archivos del vault**, notas, imágenes y PDF incluidos, porque aún no tiene filtros. Arriba hay una barra de herramientas:

| Botón | Para qué |
|---|---|
| Nombre de la vista | Crear, cambiar y configurar vistas (teoría 02) |
| **Results** | Cuántos resultados hay; limitar, copiar y exportar a CSV |
| **Sort** | Ordenar por una o varias properties |
| **Group** | Agrupar las filas por una property |
| **Filter** | Quedarte con los archivos que cumplen una condición |
| **Properties** | Elegir columnas y crear fórmulas (teoría 03) |
| **New** | Crear una nota nueva desde la vista |

Clic en el nombre de una columna para ordenar por ella; arrástrala para moverla.

## Embeber una base

Una base se ve en su propia pestaña, pero también dentro de una nota:

- `![[Catálogo.base]]` muestra la primera vista.
- `![[Catálogo.base#Pendientes]]` muestra la vista llamada **Pendientes**.
- Un bloque de código `base` escribe la base entera dentro de la nota, sin archivo aparte (teoría 04).

Así Home puede enseñar lo que falta por terminar sin que copies ni mantengas ninguna lista.

## Base, MOC o canvas

| Pregunta | Herramienta |
|---|---|
| ¿Qué notas hay de cada tipo, y en qué estado? | Base: datos de muchas notas, ordenados y filtrados |
| ¿Por qué leer estas notas y en qué orden? | MOC: frases escritas por ti |
| ¿Cómo se relacionan estas ideas? | Canvas: posición y flechas |

Una base responde con lo que ya dicen las properties. No escribe frases ni explica relaciones: si una columna sale vacía, el problema está en las notas, no en la base.

## Bases y Dataview

Antes de Bases, las tablas de notas se hacían con el community plugin **Dataview**, que verás en la semana 09. Bases es oficial, se edita con clics y guarda la consulta en un archivo propio. Dataview tiene un lenguaje de consultas más potente, pero no permite editar las celdas.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Semana 08 — Bases](../README.md) | [Teoría — Vistas, filtros y orden](02-vistas-filtros-y-orden.md) → |

[↑ Semana 08](../README.md)
