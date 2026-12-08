# Glosario — Semana 09

| Término | Definición en una línea | Ejemplo |
|---|---|---|
| Community plugin | Plugin escrito por otra persona que Obsidian ejecuta con sus mismos permisos | Dataview |
| Restricted mode | Modo por defecto de un vault: ignora todos los community plugins | **Settings → Community plugins → Turn on community plugins** lo apaga |
| `community-plugins.json` | Lista de ids de los community plugins activados en el vault | `["dataview"]` |
| `manifest.json` | Ficha de un plugin: id, nombre, versión y versión mínima de Obsidian | `"version": "0.5.68"` |
| SHA-256 | Huella de un archivo: cambia entera si cambia un solo byte | `sha256sum -c dataview-0.5.68.sha256` |
| DQL | Lenguaje de consultas de Dataview, escrito en bloques `dataview` | `TABLE status FROM "domain"` |
| Página | Cada nota tal como la ve Dataview, con sus campos | La página **Luna** tiene `magnitude` y `file.inlinks` |
| Campo implícito | Dato que Dataview calcula de cada archivo, bajo `file.` | `file.name`, `file.tags`, `file.day` |
| Fuente | Lo que va detrás de `FROM`: carpeta, tag o enlaces | `"journal"`, `#topic/deep-sky`, `[[Luna]]` |
| `rows` | Las páginas de un grupo después de `GROUP BY` | `rows.file.link` |
| Campo inline | Dato escrito en el cuerpo con doble dos puntos | `seeing:: 4`, `[due:: 2026-12-10]` |
| Consulta inline | Código en línea que empieza por `=` y muestra un solo valor | `= this.file.name` |
| `this` | La página donde está la consulta | `FROM [[]]`, `this.magnitude` |
| DataviewJS | Consultas en JavaScript; apagadas hasta la semana 10 | `enableDataviewJs: false` |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Recursos — web](../4-recursos/webgrafia/README.md) | — |

[↑ Semana 09](../README.md)
