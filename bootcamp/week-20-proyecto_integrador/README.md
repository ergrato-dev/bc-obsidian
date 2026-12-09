# Semana 20 — Proyecto integrador

## Descripción

La última semana no añade una herramienta: junta todas. Auditas el vault capa por capa, aprendes a mantenerlo vivo con una revisión semanal, informes y copias de seguridad, pruebas una variante en la que un agente de IA mantiene una wiki, y cierras `knowledge-vault` y `vault-companion` 1.1.0 listos para que otra persona los entienda, los use y los reconstruya.

## Objetivos de aprendizaje

Al terminar esta semana, podrás:

- Auditar un vault completo, capa por capa, con la herramienta que delata cada error silencioso, y arreglarlo de abajo arriba
- Hacer una revisión semanal con plantillas, búsquedas embebidas, Bases y Note composer
- Generar un informe del vault a partir del MetadataCache con `vaultcheck cache` y `jq`
- Hacer copias completas e incrementales con `git bundle`, restaurarlas y comprobar qué no viajó
- Explicar y montar una LLM Wiki (fuentes, wiki y esquema; ingest, query y lint) y revisar lo que escribe un agente
- Añadir una función a un plugin publicado con lógica pura, tests, mutantes, versión menor y CHANGELOG
- Presentar un repositorio con un README que permite reconstruirlo desde un clon limpio

## Prerrequisitos

- Semanas 01 a 19 completadas (el proyecto parte del vault con `vault-companion` 1.0.0 de la semana 19)
- Obsidian ≥ 1.15.0 en tu equipo
- El laboratorio Docker (desde la semana 14)
- Opcional: un agente de IA de terminal (Claude Code, Codex, Gemini CLI…) para el lab 05

## Contenido

| # | Tipo | Tema | Tiempo |
|---|------|------|--------|
| — | Teoría | [El vault como sistema](1-teoria/01-el-vault-como-sistema.md) | 30 min |
| — | Teoría | [Mantener el vault vivo](1-teoria/02-mantener-el-vault-vivo.md) | 30 min |
| — | Teoría | [LLM Wiki](1-teoria/03-llm-wiki.md) | 30 min |
| — | Teoría | [Cerrar una versión y presentar el proyecto](1-teoria/04-cerrar-y-presentar.md) | 30 min |
| — | Conocimiento | [10 preguntas](rubrica-evaluacion.md#-conocimiento-30) | 30 min |
| 1 | Lab | [Lab 01 — Depurar un vault completo](2-practicas/lab-01-depurar-un-vault-completo/README.md) | 90 min |
| 2 | Lab | [Lab 02 — La revisión semanal](2-practicas/lab-02-revision-semanal/README.md) | 90 min |
| 3 | Lab | [Lab 03 — Un informe del vault con jq](2-practicas/lab-03-informe-del-vault-con-jq/README.md) | 90 min |
| 4 | Lab | [Lab 04 — Copia de seguridad y restauración](2-practicas/lab-04-copia-y-restauracion/README.md) | 90 min |
| 5 | Lab | [Lab 05 — Una LLM Wiki](2-practicas/lab-05-llm-wiki/README.md) | 90 min |
| — | Proyecto | [knowledge-vault y vault-companion completos](3-proyecto/README.md) | 4 h |
| — | Recursos | [ebooks](4-recursos/ebooks-free/README.md) · [videos](4-recursos/videografia/README.md) · [web](4-recursos/webgrafia/README.md) | — |
| — | Glosario | [Términos de la semana](5-glosario/README.md) | — |

**Total: 14 horas**

## Distribución del tiempo

```
[30 min] El vault como sistema
[30 min] Mantener el vault vivo
[30 min] LLM Wiki
[30 min] Cerrar una versión y presentar el proyecto
[30 min] 10 preguntas de Conocimiento
[90 min] Lab 01 — Depurar un vault completo
[90 min] Lab 02 — La revisión semanal
[90 min] Lab 03 — Un informe del vault con jq
[90 min] Lab 04 — Copia de seguridad y restauración
[90 min] Lab 05 — Una LLM Wiki
[4 h]    Proyecto: auditoría, cuatro notas, companion-health, versión 1.1.0 y README del repositorio
```

## Verificación

En el laboratorio (`docker compose run --rm lab`):

```bash
./scripts/verificar-semana.sh 20
```

Primero audita lo de las semanas anteriores: notas, frontmatter, enlaces, `inbox/` vacío, huérfanas, configuración, canvas, bases, snippets, plugins, los dos flujos, el sitio de Quartz (que compile, sin enlaces rotos ni notas privadas) y las pruebas de la API. Después lo nuevo: `summarizeVault` pura, los tests contra los mutantes de las semanas 19 y 20, `companion-health` comparado con el MetadataCache, la nota `Estado del vault`, la versión `1.1.0` con su CHANGELOG, el lint, el `.github/README.md`, un clon limpio del repositorio, las etiquetas y el historial. Cada check que falla dice en qué paso del proyecto se arregla.

Detalle de cada check y de la evaluación: [rubrica-evaluacion.md](rubrica-evaluacion.md).

## 🔗 Navegación

| Anterior | Actual | Siguiente |
|---|---|---|
| [← Semana 19 — Calidad y release de plugins](../week-19-calidad_y_release_de_plugins/README.md) | **Semana 20 — Proyecto integrador** | — |

[← Volver al índice del bootcamp](../README.md)
