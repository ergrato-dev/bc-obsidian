# CLAUDE.md — bc-obsidian

Instrucciones de proyecto para Claude Code. Este archivo se carga automáticamente en cada sesión.

---

## Identidad del proyecto

- **Nombre:** bc-obsidian
- **Tipo:** Bootcamp técnico orientado a la práctica
- **Duración:** 20 semanas × 14 horas = 280 horas (Zero to Advanced: de abrir Obsidian por primera vez a publicar un plugin propio)
- **Herramienta central:** Obsidian **≥ 1.15.0** en el equipo del estudiante. Interfaz de Obsidian **en inglés** (los nombres de menús y ajustes se citan tal cual)
- **Laboratorio:** Docker `ubuntu:24.04` (`compose.yaml` + `lab/Dockerfile`) con jq, git, uv, Node, pnpm y `vaultcheck`; ahí corre el autograding (y Quartz 5.3.1 desde la semana 14, con `scripts/quartz.sh`)
- **Repositorio de referencia de estructura:** ergrato-dev/bc-tmux

## Audiencia objetivo

Personas que nunca usaron Obsidian ni Markdown. Saben usar un computador y una terminal básica (`cd`, `ls`). No asumas Markdown, YAML, Git, JavaScript ni CSS: cada uno se enseña cuando aparece.

## Filosofía de contenido

- **Labs primero:** se aprende haciendo dentro de un vault real.
- **Errores intencionados:** algunos labs traen un vault roto (frontmatter inválido, enlaces rotos, JSON de `.obsidian` dañado) para depurarlo.
- **Progresión real:** cada semana suma una pieza a `knowledge-vault` (ver `docs/proyecto-hilo-conductor.md`).
- **Local-first:** todo lo que hace Obsidian se explica también como archivos en disco y se verifica desde la terminal.
- **Funciones de pago** (Sync, Publish): solo en teoría; los labs usan alternativas libres (Git, Self-hosted LiveSync + CouchDB, Quartz).

## Distribución de tiempo por semana (14 h)

| Sección | Tiempo | Descripción |
|---------|--------|-------------|
| 1-teoria | 2 h | 3–5 archivos, ≤ 800 palabras de prosa c/u |
| Conocimiento | 30 min | 10 preguntas de la rúbrica, respondidas por escrito |
| 2-practicas | 7 h 30 min | 5 labs de ~90 min |
| 3-proyecto | 4 h | Incremento de `knowledge-vault` |

## Estructura de carpetas por semana

```
week-NN-nombre_del_tema/
├── README.md                  # Descripción, objetivos, contenido, navegación
├── rubrica-evaluacion.md      # Conocimiento 30 / Desempeño 40 / Producto 30
├── checks.json                # Autograding (docs/autograding.md)
├── 0-assets/NN-nombre.svg     # Diagramas, enlazados desde 1-teoria
├── 1-teoria/NN-tema.md
├── 2-practicas/
│   ├── README.md              # Índice de labs con duración
│   └── lab-NN-nombre/
│       ├── README.md          # Enunciado paso a paso
│       └── starter/           # Vault del lab (si lo necesita). Sin solucion/
├── 3-proyecto/
│   ├── README.md              # Paso a paso del incremento
│   └── starter/               # Vault del proyecto con TODOs; lo corrige el autograding
├── 4-recursos/{ebooks-free,videografia,webgrafia}/README.md
└── 5-glosario/README.md
```

## Soluciones: nunca en este repo

- Labs: no hay carpetas `solucion/`; el lab es guiado y sus criterios de éxito bastan.
- Proyecto: la solución del instructor va a `ergrato-dev/bc-instructor`, en `bc-obsidian/week-NN-slug/3-proyecto/solucion/`. Se valida copiándola temporalmente (ver `docs/autograding.md`) y se borra de aquí. Commit en bc-instructor solo de su carpeta: `git add bc-obsidian && git commit -m "..." -- bc-obsidian`.
- Dominios: los asigna el instructor; el catálogo vive en `ergrato-dev/bc-dominios` (`catalogos/bc-obsidian.md`). Ningún archivo de este repo lista dominios.

## Convenciones de naming

| Elemento | Convención | Ejemplo |
|----------|-----------|---------|
| Carpeta de semana | `week-NN-nombre_con_guion_bajo` | `week-03-enlaces_internos_y_backlinks` |
| Carpeta de lab | `lab-NN-nombre-con-guion` | `lab-02-callouts-y-embeds` |
| Carpetas del vault | inglés, minúsculas | `inbox/`, `domain/`, `maps/`, `attachments/` |
| Properties | inglés, snake_case | `type`, `status`, `created`, `source_url` |
| Tags | inglés, kebab-case, jerárquicos | `#type/concept`, `#status/draft` |
| Notas de ejemplo | Título en español, como lo escribe una persona | `Telescopio refractor.md` |
| Scripts y código | inglés | `scripts/vaultcheck`, `main.ts` |

## Estándares de idioma

- **Prosa, enunciados, comentarios:** español, siempre **tuteo** (tú, tienes, puedes, haz). **Nunca voseo** (vos, tenés, podés, hacé, mirá).
- **Nomenclatura técnica en inglés**: properties, carpetas del vault, código, nombres de menús y ajustes de Obsidian (la interfaz se usa en inglés).
- **Comentarios solo donde hagan falta:** qué hace, para qué y qué impacto tiene (qué se rompe sin esa línea). Nunca repiten el código ni otro comentario.
- Python siempre con **uv** (nunca pip), Node siempre con **pnpm** (nunca npm), base de datos siempre **PostgreSQL** (nunca MySQL), contenedores sobre **Ubuntu 24.04**.

## Estándar paso a paso: no asumir nada

1. **Paso 0**: qué abrir (Obsidian, terminal en la raíz del repo) y qué vault (**Open folder as vault** → carpeta exacta).
2. **Clics exactos en la interfaz** con los nombres en inglés y en negrita: **Settings → Files and links → Default location for new notes**. Atajos con ambas plataformas: `Ctrl+P` (`Cmd+P` en macOS).
3. **Todo cambio hecho en la interfaz se comprueba en disco** desde el laboratorio (`cat`, `jq`, `vaultcheck`) con el comando exacto y su salida real. Sin salida: `(sin salida)`. Si varía: "algo como" + qué cambia.
4. **Texto a escribir en una nota**: bloque `markdown` completo, listo para copiar.
5. **Un subpaso por TODO** del starter: qué hacer, ejemplo mínimo, comprobación y salida.
6. **Todo criterio de éxito sale de un paso** que lo produce.
7. **Proyectos**: `## Paso a paso` que termina con `./scripts/verificar-semana.sh NN` y su salida.

## Estructura del README.md de semana

1. Título y número de semana
2. Descripción (2-3 oraciones)
3. Objetivos de aprendizaje
4. Prerrequisitos
5. Contenido (tabla con tiempos)
6. Distribución del tiempo
7. Verificación (`./scripts/verificar-semana.sh NN`)
8. `## 🔗 Navegación` (anterior / actual / siguiente + volver al índice)

El resto de documentos de la semana llevan al pie la tabla `| Anterior | Siguiente |` que escribe `./scripts/generar-navegacion.sh NN`.

## Rúbrica

Tres evidencias, **mínimo 70 % en cada una**:
- 🧠 Conocimiento 30 %: 10 preguntas que piden explicar el porqué
- 💪 Desempeño 40 %: los 5 labs, con criterios de éxito verificables
- 📦 Producto 30 %: 60 pts de autograding + 40 pts de calidad (notas propias del dominio, estructura coherente, sin relleno)

Bandas: Sobresaliente 90–100, Notable 80–89, Aprobado 70–79.

## Plan de 20 semanas

Índice con estado: `bootcamp/README.md` (✅ = publicada, con enlace en número y título).

| Semana | Carpeta | Tema | Proyecto semanal (`knowledge-vault`) |
|--------|---------|------|-----------------|
| **Fundamentos** ||||
| 01 | `week-01-vault_interfaz_y_configuracion` | Vault, interfaz y configuración | Esqueleto de `knowledge-vault` con su configuración en `.obsidian/` |
| 02 | `week-02-obsidian_flavored_markdown` | Obsidian Flavored Markdown | Primeras notas del dominio con todo el formato de Obsidian |
| 03 | `week-03-enlaces_internos_y_backlinks` | Enlaces internos y backlinks | Red de enlaces sin rotos, con enlaces a encabezados y bloques |
| 04 | `week-04-properties_tags_y_busqueda` | Properties, tags y búsqueda | Properties tipadas en todas las notas, tags jerárquicos y búsquedas embebidas |
| 05 | `week-05-organizacion_pkm_y_mocs` | Organización PKM y MOCs | Vault reorganizado: estructura PKM justificada, MOCs e inbox vacío |
| **Core plugins** ||||
| 06 | `week-06-daily_notes_templates_y_workspaces` | Daily notes, templates y workspaces | Daily notes con plantilla, plantillas por tipo de nota y workspaces |
| 07 | `week-07-canvas_y_json_canvas` | Canvas y JSON Canvas | Mapa del dominio en un `.canvas` |
| 08 | `week-08-bases` | Bases | Catálogo del dominio en un `.base` con vistas, filtros y fórmulas |
| **Comunidad** ||||
| 09 | `week-09-community_plugins_y_dataview` | Community plugins y Dataview | Dashboards con consultas DQL |
| 10 | `week-10-dataviewjs_y_templater` | DataviewJS y Templater | Plantillas Templater y vistas DataviewJS |
| 11 | `week-11-tasks_quickadd_y_captura` | Tasks, QuickAdd y captura | Flujo de captura con QuickAdd y tareas con Tasks |
| 12 | `week-12-css_snippets_y_temas` | CSS snippets y temas | Tema propio del vault con CSS snippets |
| **Sync y publicación** ||||
| 13 | `week-13-git_y_sync_autohospedado` | Git y sync autohospedado | Vault versionado con Git y sincronizado con CouchDB propio |
| 14 | `week-14-publicar_el_vault_con_quartz` | Publicar el vault con Quartz | Sitio estático del vault publicado con Quartz |
| **Integraciones** ||||
| 15 | `week-15-uri_rest_api_y_fastapi` | URI, CLI, Local REST API, MCP y FastAPI | API FastAPI que indexa el vault en PostgreSQL |
| **Desarrollo de plugins** ||||
| 16 | `week-16-primer_plugin_typescript` | Primer plugin en TypeScript | Plugin `vault-companion`: comandos y settings tab |
| 17 | `week-17-vault_api_metadatacache_y_vistas` | Vault API, MetadataCache y vistas | `vault-companion`: vista lateral con datos del MetadataCache |
| 18 | `week-18-editor_codemirror_y_postprocessors` | Editor, CodeMirror 6 y post processors | `vault-companion`: extensión del editor y bloque de código propio |
| 19 | `week-19-calidad_y_release_de_plugins` | Calidad y release de plugins | `vault-companion`: tests, CI y release |
| **Cierre** ||||
| 20 | `week-20-proyecto_integrador` | Proyecto integrador | `knowledge-vault` + `vault-companion` completos |

Versiones: `docs/stack-versions.md`. Nunca `latest`; toda versión con 7 días o más y anterior a la última.

## Contenido esperado por sección

### 0-assets/
SVG escrito a mano, `NN-nombre-descriptivo.svg` en orden de lectura. **Sin cupo: los que pida el contenido, ni uno más ni uno menos.** Un diagrama entra cuando muestra algo que el texto no puede (jerarquía, flujo, red de enlaces, capas); sobra si es una lista con cajas.

- Enlazado desde el archivo de `1-teoria/` del concepto, con `../0-assets/NN-nombre.svg` y texto alternativo descriptivo.
- `viewBox` obligatorio, sin `width`/`height` en la raíz; `role="img"` y `<title>` como primer hijo.
- `<rect>` de fondo `#0d1117`. Sin degradados, sin `foreignObject`, sin fuentes externas. Texto ≥ 12 px.
- Prosa: `font-family="Inter, system-ui, -apple-system, sans-serif"`. Código: `ui-monospace, SFMono-Regular, Menlo, monospace`.

| Rol | Hex |
|-----|-----|
| Lienzo | `#0d1117` |
| Superficie | `#161b22` |
| Borde | `#30363d` |
| Texto principal | `#f0f6fc` |
| Texto secundario | `#8b949e` |
| Acento Obsidian (elemento principal) | `#a882ff` |
| Azul (flujo, enlaces) | `#58a6ff` |
| Verde (correcto) | `#3fb950` |
| Naranja (teclas, acciones) | `#f78166` |
| Amarillo (aviso) | `#e3b341` |
| Rojo (error) | `#f85149` |

### 4-recursos/
- `ebooks-free/`: `| Título | Formato | Descripción | Enlace |`, mínimo 2.
- `videografia/`: `| Título | Canal | Duración | Enlace |`, mínimo 3.
- `webgrafia/`: `| Recurso | Descripción |`, 3–5, priorizando help.obsidian.md, docs.obsidian.md y jsoncanvas.org.

Solo enlaces comprobados al escribir la semana.

### 5-glosario/
`| Término | Definición en una línea | Ejemplo |`, entre 8 y 15 términos de esa semana.

## Comandos durante el desarrollo

```bash
./scripts/verificar-enlaces.sh          # estructura, enlaces, SVG, JSON de starters
./scripts/generar-navegacion.sh NN      # tabla anterior/siguiente al pie de cada documento
./scripts/verificar-semana.sh NN        # autograding (en el laboratorio)
(cd scripts/vaultcheck && uv run python -m unittest)   # prueba del checker
```

## Cierre de cada semana

1. `checks.json` escrito antes que el contenido; falla con `starter/` y pasa con la solución.
2. `./scripts/generar-navegacion.sh NN` y `./scripts/verificar-enlaces.sh` sin errores.
3. Sin voseo: `grep -rnwE 'vos|tenés|podés|hacé|querés|sabés|usá|mirá|probá|escribí' bootcamp` vacío.
4. Sin `npm install`, `pip install` ni `mysql` en el contenido.
5. Enlace y ✅ en `bootcamp/README.md`; commit + push aquí y en bc-instructor.

<!-- uso-ia:inicio -->
## Uso de IA e integridad académica

- Toda semana nueva lleva el aviso de uso de IA en el proyecto y en la rúbrica, antes del primer `##`.
  Copia el bloque `uso-ia` de una semana existente y ajusta los enlaces.
- La norma está en `docs/uso-de-ia.md`. No la contradigas en enunciados ni rúbricas.
<!-- uso-ia:fin -->
