# Glosario — Semana 08

| Término | Definición en una línea | Ejemplo |
|---|---|---|
| Base | Core plugin que muestra archivos como filas y sus properties como columnas | `maps/Catálogo.base` |
| `.base` | Archivo YAML que guarda la consulta de una base: filtros, fórmulas y vistas, no los datos | `vaultcheck yaml maps/Catálogo.base` |
| Vista (view) | Una manera de mostrar los archivos de una base, con su layout, filtros, columnas y orden | `Pendientes`, en lista |
| Layout | Forma visual de una vista | **Table**, **Cards**, **List**, **Kanban**, **Map** |
| Filtro global | Condición de **All views**: vale para todas las vistas de la base | `file.inFolder("domain")` |
| Filtro de vista | Condición de **This view**: se une con un "y" al filtro global | `status != "done"` |
| Property de archivo | Dato que Obsidian sabe de cualquier archivo, con frontmatter o sin él | `file.name`, `file.mtime`, `file.links` |
| Fórmula | Columna calculada en cada fila a partir de otras properties; vive solo en la base | `aperture_mm * 2` |
| Función | Operación con nombre que se usa en fórmulas y filtros | `if()`, `today()`, `created.format("YYYY-MM")` |
| Duración | Texto que se suma o se resta a una fecha | `today() - "30d"` |
| Resumen (summary) | Cálculo sobre todos los valores de una columna, al pie de la tabla | **Average** de `magnitude` |
| `groupBy` | Reparte las filas de una vista en secciones según el valor de una property | `property: type` |
| `this` | El archivo desde el que se mira la base: la nota que la embebe, o la propia base | `this.file.hasLink(file)` |
| Bloque `base` | Base escrita dentro de una nota, en un bloque de código, sin archivo propio | `` ```base `` en un MOC |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Recursos — web](../4-recursos/webgrafia/README.md) | [Semana 09 — Community plugins y Dataview](../../week-09-community_plugins_y_dataview/README.md) → |

[↑ Semana 08](../README.md)
