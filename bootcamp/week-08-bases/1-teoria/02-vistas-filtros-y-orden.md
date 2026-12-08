# Vistas, filtros y orden

## Una base, varias vistas

Una base puede mostrar los mismos archivos de varias maneras. Cada manera es una **vista**: tiene nombre, layout, columnas, filtros y orden propios. Por ejemplo, la base **Catálogo** puede tener una vista **Todo** con todas las notas en tabla y otra **Pendientes** solo con los borradores.

Para añadir una vista: clic en el nombre de la vista arriba a la izquierda → **Add view**, o `Ctrl+P` → **Bases: Add view**. La primera vista de la lista es la que se abre por defecto y la que muestra un `![[Catálogo.base]]`. Para cambiar el orden, arrastra las vistas por su icono.

Para configurar una vista, clic en su nombre → la flecha a su derecha, o clic derecho sobre el nombre.

## Layouts

| Layout | Muestra | Úsalo para |
|---|---|---|
| **Table** | Filas y columnas | Comparar properties, editar celdas, resúmenes |
| **Cards** | Una cuadrícula de tarjetas, con imagen opcional | Galerías: libros con portada, lugares con foto |
| **List** | Una lista con viñetas o números | Listas cortas dentro de una nota |
| **Kanban** | Tarjetas en columnas según una property | Flujos de estado: `draft` → `review` → `done` |
| **Map** | Chinchetas en un mapa | Notas con coordenadas; necesita el plugin Maps |

En **Cards**, la opción **Image property** elige qué property da la imagen de cada tarjeta: un enlace a un adjunto (`"[[foto.png]]"`), una URL o un color en hexadecimal.

## Filtros

Una base sin filtros muestra todos los archivos del vault. El menú **Filter** tiene dos secciones:

- **All views**: el filtro vale para todas las vistas. Úsalo para el conjunto base, por ejemplo "solo notas de `domain/`".
- **This view**: el filtro solo vale para la vista activa, por ejemplo "solo `status` distinto de `done`".

Cuando Obsidian calcula una vista, une las dos secciones con un "y": un archivo aparece si cumple los filtros globales **y** los de la vista.

![Todos los archivos del vault pasan por el filtro global y quedan las notas de domain/; después cada vista aplica su propio filtro: Todo las muestra todas, Pendientes deja solo las que no están terminadas y Instrumentos solo las de tipo instrument](../0-assets/02-filtros-global-y-de-vista.svg)

Cada filtro tiene tres partes: **property**, **operador** (depende del tipo: `is`, `contains`, `is before`…) y **valor**. Los filtros se combinan en grupos:

| En la interfaz | En el archivo | Pasa si… |
|---|---|---|
| **All the following are true** | `and` | se cumplen todas |
| **Any of the following are true** | `or` | se cumple al menos una |
| **None of the following are true** | `not` | no se cumple ninguna |

Un grupo puede contener otro grupo, como los paréntesis en una expresión. El botón de código (`</>`) del menú **Filter** abre el **editor avanzado**, que muestra el filtro escrito (teoría 03) y acepta funciones que los menús no ofrecen.

## Ordenar y agrupar

- **Sort** → **Add sort**: elige una property y el sentido. Puedes añadir varios órdenes; el primero manda y los siguientes desempatan. Arrástralos para cambiar la prioridad.
- **Group** → **Group by**: reparte las filas en secciones según el valor de una property, por ejemplo una sección por cada `type`. Solo se agrupa por una property a la vez.

El sentido depende del tipo: texto de la A a la Z, números de menor a mayor, fechas de antigua a nueva. Por eso `created` debe ser `date` en `types.json`.

## Resúmenes

En **Table**, clic derecho sobre la cabecera de una columna → **Summarize…** añade una fila de resumen al pie:

| Tipo de columna | Resúmenes |
|---|---|
| Cualquiera | **Empty**, **Filled**, **Unique** |
| Número | **Sum**, **Average**, **Median**, **Min**, **Max**, **Range**, **Stddev** |
| Fecha | **Earliest**, **Latest**, **Range** |
| Checkbox | **Checked**, **Unchecked** |

Los resúmenes son de la vista: la misma columna puede sumar en una vista y contar valores únicos en otra. Si la vista está agrupada, cada grupo muestra el suyo.

## Limitar y exportar

El botón **Results** muestra cuántos archivos hay en la vista. Desde ahí puedes:

- Limitar el número de resultados, por ejemplo a los 10 primeros.
- **Copy to clipboard**: copia la tabla para pegarla en una nota o en una hoja de cálculo.
- **Export CSV**: guarda la vista como archivo `.csv`.

Exportar copia los datos en ese momento. La base sigue siendo la fuente viva: el CSV no se actualiza si cambias una nota.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Bases: tus notas como tabla](01-bases.md) | [Teoría — Fórmulas y funciones](03-formulas-y-funciones.md) → |

[↑ Semana 08](../README.md)
