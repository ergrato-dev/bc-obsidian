# Glosario — Semana 04

| Término | Definición en una línea | Ejemplo |
|---|---|---|
| Property | Dato con nombre de una nota, en su frontmatter | `status: draft` |
| Frontmatter | Bloque YAML entre `---` en la primera línea de la nota | `---` / `type: concept` / `---` |
| YAML | Formato de texto para datos con nombre, listas y valores | `tags:` / `  - topic/planets` |
| Tipo de property | Cómo interpreta Obsidian el valor: Text, List, Number, Checkbox, Date… | `created` → Date |
| types.json | Archivo de `.obsidian/` con el tipo de cada property del vault | `"created": "date"` |
| Valor cerrado | Property que solo admite unos valores acordados | `draft`, `review`, `done` |
| Tag | Etiqueta que agrupa notas, en el texto o en `tags` | `#topic/planets` |
| Tag anidado | Tag con `/` que forma una jerarquía | `tag:#topic` incluye `topic/planets` |
| All properties | Vista con todas las properties del vault, su tipo y su uso | Rename `estado` → `status` |
| Operador de búsqueda | Prefijo que limita dónde busca Obsidian | `path:`, `file:`, `tag:`, `line:()` |
| Búsqueda por property | Encuentra notas por el nombre o valor de una property | `[status:draft]`, `-[status]` |
| Bloque query | Bloque de código que muestra resultados de búsqueda en vivo | `` ```query `` |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Recursos — web](../4-recursos/webgrafia/README.md) | [Semana 05 — Organización PKM y MOCs](../../week-05-organizacion_pkm_y_mocs/README.md) → |

[↑ Semana 04](../README.md)
