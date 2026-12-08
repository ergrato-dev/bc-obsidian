# Glosario — Semana 03

| Término | Definición en una línea | Ejemplo |
|---|---|---|
| Enlace interno (wikilink) | Referencia a otra nota del vault con dobles corchetes | `[[Luna]]` |
| Texto visible | Lo que se muestra de un enlace, distinto del destino | `[[Luna\|satélite]]` |
| Enlace sin resolver | Enlace a una nota que todavía no existe | `[[Estrella doble]]` antes de crearla |
| Enlace a encabezado | Enlace a una sección concreta de una nota | `[[Luna#Qué buscar]]` |
| Identificador de bloque | Marca `^id` al final de un bloque para enlazarlo | `… visible. ^tycho` |
| Enlace a bloque | Enlace a un solo párrafo, elemento o tabla | `[[Luna#^tycho]]` |
| Alias | Nombre alternativo de una nota, en la property `aliases` | `aliases: [M45]` |
| Frontmatter | Bloque YAML entre `---` al principio de una nota | `---` / `aliases: …` / `---` |
| Backlink | Enlace de otra nota hacia la nota activa | Plan de observación → Luna |
| Outgoing link | Enlace que sale de la nota activa | Luna → Binoculares |
| Unlinked mention | Nombre de una nota escrito sin enlace | "la Luna" sin corchetes |
| Nota huérfana | Nota sin enlaces de entrada ni de salida | `inbox/Idea suelta.md` |
| Isla | Grupo de notas enlazadas entre sí pero no con el resto | Meteoros ↔ Perseidas |
| Grafo local | Grafo de la nota activa y sus vecinas hasta N saltos | **Depth** 2 |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Recursos — web](../4-recursos/webgrafia/README.md) | [Semana 04 — Properties, tags y búsqueda](../../week-04-properties_tags_y_busqueda/README.md) → |

[↑ Semana 03](../README.md)
