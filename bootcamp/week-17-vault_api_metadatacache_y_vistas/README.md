# Semana 17 — Vault API, MetadataCache y vistas

## Descripción

Tu plugin ya tiene comandos y ajustes; esta semana aprende a **leer el vault**. Recorres y escribes notas con la Vault API, sacas del MetadataCache lo que Obsidian ya sabe de cada una (properties, tags, enlaces y backlinks), reaccionas a los cambios con eventos que no dejan fugas y das a `vault-companion` su primera vista: un panel lateral que acompaña a la nota que estás leyendo.

## Objetivos de aprendizaje

Al terminar esta semana, podrás:

- Recorrer, leer y escribir notas con `TFile`, `cachedRead`, `create` y `process`, y explicar por qué `process` no pisa lo que escribe la persona
- Cambiar frontmatter con `processFrontMatter` y mover notas con `renameFile` sin romper YAML ni enlaces
- Leer `getFileCache`, `getAllTags`, `resolvedLinks` y `unresolvedLinks`, y calcular backlinks
- Suscribirte a eventos de la Vault, el MetadataCache y el workspace con `registerEvent`, `onLayoutReady` y `debounce`
- Registrar un `ItemView`, abrirlo sin duplicarlo y construir su contenido con `createEl`, sin `innerHTML`
- Depurar una vista con el harness, `grep` y la consola de Obsidian

## Prerrequisitos

- Semanas 01 a 16 completadas (el proyecto parte del vault con `vault-companion` de la semana 16)
- Obsidian ≥ 1.15.0 en tu equipo
- El laboratorio Docker (desde la semana 14)
- Un editor de código que marque los errores de TypeScript

## Contenido

| # | Tipo | Tema | Tiempo |
|---|------|------|--------|
| — | Teoría | [La Vault API: archivos como objetos](1-teoria/01-la-vault-api.md) | 30 min |
| — | Teoría | [El MetadataCache](1-teoria/02-el-metadatacache.md) | 30 min |
| — | Teoría | [Reaccionar a cambios: eventos](1-teoria/03-eventos.md) | 30 min |
| — | Teoría | [Vistas: tu propio panel en el workspace](1-teoria/04-vistas.md) | 30 min |
| — | Conocimiento | [10 preguntas](rubrica-evaluacion.md#-conocimiento-30) | 30 min |
| 1 | Lab | [Lab 01 — Recorrer y escribir el vault](2-practicas/lab-01-recorrer-el-vault/README.md) | 90 min |
| 2 | Lab | [Lab 02 — Leer el MetadataCache](2-practicas/lab-02-metadatacache/README.md) | 90 min |
| 3 | Lab | [Lab 03 — Cambiar notas con seguridad y escuchar eventos](2-practicas/lab-03-cambiar-y-escuchar/README.md) | 90 min |
| 4 | Lab | [Lab 04 — Una vista lateral](2-practicas/lab-04-una-vista-lateral/README.md) | 90 min |
| 5 | Lab | [Lab 05 — Depurar una vista rota](2-practicas/lab-05-depurar-una-vista/README.md) | 90 min |
| — | Proyecto | [vault-companion: un panel con datos del MetadataCache](3-proyecto/README.md) | 4 h |
| — | Recursos | [ebooks](4-recursos/ebooks-free/README.md) · [videos](4-recursos/videografia/README.md) · [web](4-recursos/webgrafia/README.md) | — |
| — | Glosario | [Términos de la semana](5-glosario/README.md) | — |

**Total: 14 horas**

## Distribución del tiempo

```
[30 min] La Vault API: archivos como objetos
[30 min] El MetadataCache
[30 min] Reaccionar a cambios: eventos
[30 min] Vistas: tu propio panel en el workspace
[30 min] 10 preguntas de Conocimiento
[90 min] Lab 01 — Recorrer y escribir el vault
[90 min] Lab 02 — Leer el MetadataCache
[90 min] Lab 03 — Cambiar notas con seguridad y escuchar eventos
[90 min] Lab 04 — Una vista lateral
[90 min] Lab 05 — Depurar una vista rota
[4 h]    Proyecto: Note panel y Advance note status en vault-companion
```

## Verificación

En el laboratorio (`docker compose run --rm lab`):

```bash
./scripts/verificar-semana.sh 17
```

Comprueba el proyecto: que el vault y los comandos de la semana 16 siguen bien, que el plugin compila, la vista `vault-companion-panel` con cada sección (ejecutada con `scripts/plugin-harness.cjs` sobre los datos de `vaultcheck cache`), que se redibuja con los eventos, el comando `advance-status`, que no hay `innerHTML` y qué va a git. Cada check que falla dice en qué paso del proyecto se arregla.

Detalle de cada check y de la evaluación: [rubrica-evaluacion.md](rubrica-evaluacion.md).

## 🔗 Navegación

| Anterior | Actual | Siguiente |
|---|---|---|
| [← Semana 16 — Primer plugin en TypeScript](../week-16-primer_plugin_typescript/README.md) | **Semana 17 — Vault API, MetadataCache y vistas** | [Semana 18 — Editor, CodeMirror 6 y post processors →](../week-18-editor_codemirror_y_postprocessors/README.md) |

[← Volver al índice del bootcamp](../README.md)
