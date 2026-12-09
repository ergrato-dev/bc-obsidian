# El vault como sistema

Durante diecinueve semanas añadiste piezas a `knowledge-vault`: notas, enlaces, properties, mapas, plantillas, consultas, un tema, git, un sitio, una API y un plugin. Cada pieza se probó sola, en su semana. Esta semana miras el conjunto: qué depende de qué, cómo se rompe cada parte y cómo compruebas que todo sigue en pie.

## Capas

Todo lo que construiste son archivos en una carpeta. Puedes ordenarlos en capas, de la que no depende de nada a la que depende de todas:

![Las capas de knowledge-vault: abajo las notas Markdown con sus properties y enlaces; encima la configuración de .obsidian; encima los plugins (core, de la comunidad y vault-companion); encima git y la sincronización; arriba lo que sale del vault: el sitio de Quartz, la API y los agentes. Cada capa lee la de abajo](../0-assets/01-capas-del-knowledge-vault.svg)

| Capa | Archivos | Semanas |
|---|---|---|
| Contenido | `domain/`, `maps/`, `journal/`, `attachments/` | 01–05 |
| Configuración | `.obsidian/*.json`, `templates/`, snippets | 01, 06, 12 |
| Vistas y plugins | `.canvas`, `.base`, consultas DQL, `scripts/`, `views/`, `.obsidian/plugins/` | 07–11, 16–19 |
| Historia y copia | `.git/`, `.gitignore`, CouchDB | 13 |
| Salida | `publish/`, `.github/workflows/`, `api/`, `AGENTS.md` | 14, 15, 19 |

Una capa lee la de abajo y nunca al revés. Si una nota pierde su `status`, falla la base que filtra por `status`, el panel de Dataview, el bloque `companion-list`, la API que indexa las properties y la página publicada. Un error abajo se multiplica arriba; un error arriba (un snippet roto, por ejemplo) no toca el contenido.

## Cómo se rompe cada capa

Obsidian está hecho para no molestarte mientras escribes, y por eso muchos errores son **silenciosos**: la app sigue abriendo y nada te avisa.

| Se rompe | Qué ves en Obsidian | Qué lo delata |
|---|---|---|
| Un JSON de `.obsidian/` (una coma de más) | Los ajustes vuelven a los de fábrica, sin aviso | `jq empty archivo.json` |
| El frontmatter de una nota | La nota pierde **todas** sus properties, no solo la mal escrita | `vaultcheck frontmatter` |
| Una property con otro nombre (`Status`) | La nota desaparece de los filtros por `status` | `vaultcheck require-props` |
| Un enlace a un encabezado que ya no existe | El enlace abre la nota, pero arriba | `vaultcheck broken-links --strict` |
| Una nota sin enlaces | Nada: solo no aparece en ningún recorrido | `vaultcheck orphans` |
| La ruta de una tarjeta de canvas | Una tarjeta vacía con el nombre del archivo | `jq` sobre los nodos `file` |
| El YAML de un `.base` | Un error en el lugar de la tabla | `vaultcheck yaml` |
| Una `}` olvidada en un snippet | Las reglas que siguen al error no se aplican | `vaultcheck css` |

Fíjate en la columna del medio: la mitad de las filas dicen "nada" o casi nada. Por eso la comprobación no puede depender de que lo notes al abrir la nota.

## Auditar es comprobar todas las capas a la vez

Una **auditoría** es pasar por todas las capas con la herramienta que delata sus errores, sin fiarte de lo que ves en la interfaz. En el [lab 01](../2-practicas/lab-01-depurar-un-vault-completo/README.md) escribes `auditoria.sh`, que hace la tabla de arriba en un solo comando, y la usas con un vault que trae un error en cada capa.

El autograding de esta semana es también una auditoría: comprueba que lo de las semanas 01 a 19 sigue en pie (notas, configuración, sitio, API, plugin) antes de mirar lo nuevo. Es lo que haría una persona que hereda tu vault: no le basta con que la semana 20 funcione si se rompió la 08 por el camino.

## Por qué el orden importa al arreglar

Arregla de abajo arriba. Si el frontmatter de `Saturno.md` está roto, `require-props` dice que le faltan `type`, `status` y `created`, y la base no la muestra; pero las tres cosas son el mismo error. Arreglas el YAML y desaparecen los tres síntomas. Si empiezas por la base, cambias filtros que estaban bien.

La misma regla vale con la configuración: un `app.json` roto puede hacer que las notas nuevas vayan a la raíz en vez de a `inbox/`. Lo que parece un problema de organización es un problema de configuración.

## Lo que viene

- [Mantener el vault vivo](02-mantener-el-vault-vivo.md): la revisión semanal, las tres formas de ver el estado del vault y las copias de seguridad.
- [LLM Wiki](03-llm-wiki.md): una variante del vault en la que un agente de IA escribe y mantiene las páginas.
- [Cerrar una versión y presentar el proyecto](04-cerrar-y-presentar.md): `vault-companion` 1.1.0, el CHANGELOG y el README del repositorio.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Semana 20 — Proyecto integrador](../README.md) | [Teoría — Mantener el vault vivo](02-mantener-el-vault-vivo.md) → |

[↑ Semana 20](../README.md)
