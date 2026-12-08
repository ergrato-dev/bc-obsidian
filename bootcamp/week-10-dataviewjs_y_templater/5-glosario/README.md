# Glosario — Semana 10

| Término | Definición en una línea | Ejemplo |
|---|---|---|
| Templater | Community plugin que ejecuta comandos JavaScript dentro de las plantillas al insertarlas | id `templater-obsidian`, versión 2.26.0 |
| Comando de interpolación | `<% %>`: evalúa una expresión y escribe su resultado en la nota | `# <% tp.file.title %>` |
| Comando de ejecución | `<%* %>`: ejecuta JavaScript sin escribir nada, salvo lo que añadas a `tR` | `<%* const t = await tp.system.prompt("Tema") -%>` |
| `tp` | Objeto de Templater con sus módulos: `file`, `date`, `system`, `user`… | `tp.date.now("YYYY-MM-DD", -1)` |
| Control de espacios | Guion o guion bajo junto a `%>` o `<%` que borra saltos de línea alrededor del comando | `-%>` borra el salto de línea siguiente |
| `suggester` | Lista para elegir que muestra unos textos y devuelve el valor asociado al elegido | "Cielo profundo" → `topic/deep-sky` |
| Folder templates | Reglas carpeta → plantilla que Templater aplica a los archivos nuevos vacíos | `inbox` → `templates/Inbox.md` |
| Función de usuario | Archivo `.js` de la carpeta de scripts que Templater ofrece como `tp.user.nombre` | `tp.user.moon_phase(tp.file.title)` |
| DataviewJS | Bloques `dataviewjs` que consultan el índice de Dataview con JavaScript | `dv.list(dv.pages('"domain"').file.link)` |
| `dv.pages` | Función que devuelve las notas de una fuente como DataArray | `dv.pages("#topic/deep-sky")` |
| DataArray | Lista de Dataview con métodos encadenables y acceso a un campo de todas sus notas | `.where(...).sort(...).limit(5)` |
| Función flecha | Función corta de JavaScript: parámetro, `=>` y lo que devuelve | `p => p.status === "draft"` |
| `dv.current()` | La nota en la que se está ejecutando el bloque o la vista | `dv.current().file.path` |
| `dv.view` | Carga y ejecuta un `.js` de vista con `dv` e `input`, para reutilizarlo en muchas notas | `await dv.view("views/nights", { limit: 5 })` |
| Consulta inline JS | `$= código` dentro de una frase: escribe el valor calculado | `$= dv.pages('"journal"').length` |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Recursos — web](../4-recursos/webgrafia/README.md) | — |

[↑ Semana 10](../README.md)
