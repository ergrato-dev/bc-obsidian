# Glosario — Semana 07

| Término | Definición en una línea | Ejemplo |
|---|---|---|
| Canvas | Core plugin que coloca tarjetas en un lienzo infinito | `maps/Cielo y equipo.canvas` |
| `.canvas` | Archivo de un lienzo, en JSON | `{"nodes": [...], "edges": [...]}` |
| JSON Canvas | Formato abierto de los `.canvas`, con especificación 1.0 | jsoncanvas.org |
| Node | Elemento del lienzo: tarjeta o grupo | `{"id": "luna", "type": "file", ...}` |
| Tarjeta de texto | Nodo `text` cuyo Markdown vive dentro del `.canvas` | Título, leyenda, pregunta abierta |
| Tarjeta de nota | Nodo `file` que muestra una nota del vault por su ruta | `"file": "domain/Luna.md"` |
| `subpath` | Parte de una nota que muestra una tarjeta | `"#Fases"` |
| Edge | Conexión entre dos nodos | `"fromNode": "refractor", "toNode": "jupiter"` |
| Etiqueta | Texto de una conexión que dice cómo se relacionan sus extremos | `"label": "bandas de nubes"` |
| Line direction | Flechas de una conexión: ninguna, una o dos | `"toEnd": "none"` |
| Grupo | Nodo `group` con nombre que enmarca las tarjetas que caen en su área | `"label": "Instrumentos"` |
| Color preset | Número del `"1"` al `"6"` cuyo tono pone el tema | `"color": "5"` (cian) |
| Convert to file | Acción que convierte una tarjeta de texto en nota | Clic derecho → **Convert to file...** |
| Embed de canvas | Lienzo mostrado dentro de una nota | `![[Cielo y equipo.canvas]]` |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Recursos — web](../4-recursos/webgrafia/README.md) | [Semana 08 — Bases](../../week-08-bases/README.md) → |

[↑ Semana 07](../README.md)
