# Proyecto hilo conductor: `knowledge-vault`

A lo largo del bootcamp construyes **un vault de Obsidian sobre un dominio de conocimiento** que te asigna el instructor en la semana 01 (por ejemplo, un oficio, una ciencia o un periodo histórico). Dos personas de la misma cohorte no comparten dominio: el vault es tuyo y no se puede copiar.

Los ejemplos del bootcamp usan **astronomía observacional** como dominio: ese no se asigna.

## Cómo crece

Cada semana el proyecto vive en `bootcamp/week-NN-*/3-proyecto/starter/`, que es un vault que abres con Obsidian. El starter trae la estructura y los TODO de la semana; tus notas del dominio van en la carpeta `domain/` del vault y se copian de la semana anterior en el **Paso 0** de cada proyecto:

```bash
cp -a bootcamp/week-01-*/3-proyecto/starter/domain/. bootcamp/week-02-*/3-proyecto/starter/domain/
```

Desde la semana 16 se suma el plugin `vault-companion`, que se desarrolla dentro del vault, en `.obsidian/plugins/vault-companion/` (código, lockfile y `main.js` compilado en la misma carpeta). Va en una carpeta con punto porque Obsidian indexa todo lo demás, también `node_modules/` aunque esté en **Excluded files**.

| Semana | Incremento |
|---|---|
| 01 | Esqueleto de `knowledge-vault` con su configuración en `.obsidian/` |
| 02 | Primeras notas del dominio con todo el formato de Obsidian |
| 03 | Red de enlaces sin rotos, con enlaces a encabezados y bloques |
| 04 | Properties tipadas en todas las notas, tags jerárquicos y búsquedas embebidas |
| 05 | Vault reorganizado: estructura PKM justificada, MOCs e inbox vacío |
| 06 | Daily notes con plantilla, plantillas por tipo de nota y workspaces |
| 07 | Mapa del dominio en un `.canvas` |
| 08 | Catálogo del dominio en un `.base` con vistas, filtros y fórmulas |
| 09 | Dashboards con consultas DQL |
| 10 | Plantillas Templater y vistas DataviewJS |
| 11 | Flujo de captura con QuickAdd y tareas con Tasks |
| 12 | Tema propio del vault con CSS snippets |
| 13 | Vault versionado con Git y sincronizado con CouchDB propio |
| 14 | Sitio estático del vault publicado con Quartz |
| 15 | API FastAPI que indexa el vault en PostgreSQL |
| 16 | Plugin `vault-companion`: comandos y settings tab |
| 17 | `vault-companion`: vista lateral con datos del MetadataCache |
| 18 | `vault-companion`: extensión del editor y bloque de código propio |
| 19 | `vault-companion`: tests, CI y release |
| 20 | `knowledge-vault` + `vault-companion` completos |

## Estructura final

```
knowledge-vault/
├── .obsidian/            # configuración versionada (sin workspace.json)
├── Home.md               # punto de entrada del vault
├── inbox/                # captura rápida, se vacía cada semana
├── domain/               # tus notas del dominio
├── maps/                 # MOCs (semana 05) y canvas (semana 07)
├── journal/              # daily notes (semana 06)
├── templates/            # plantillas (semanas 06 y 10)
├── scripts/              # funciones JavaScript de Templater (semana 10)
├── views/                # vistas reutilizables de DataviewJS (semana 10)
├── attachments/          # imágenes y PDF
├── publish/              # configuración y lockfile de Quartz (semana 14)
├── .github/workflows/    # flujos de publicación (semana 14) y del plugin (semana 19)
├── .github/README.md     # portada del repositorio: qué es y cómo reconstruirlo (semana 20)
├── AGENTS.md             # reglas del vault para agentes de IA (semana 15)
├── api/                  # indexador en PostgreSQL y API FastAPI (semana 15); excluida en Obsidian y Quartz
└── .obsidian/plugins/vault-companion/   # plugin propio (semanas 16-20): src/, tests, lockfile, CHANGELOG
```

Los nombres de carpetas, properties y archivos técnicos del vault están en inglés; el contenido de las notas, en español.
