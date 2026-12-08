# Semana 06 — Daily notes, templates y workspaces

## Descripción

Empiezas la fase de core plugins con tres que cambian cómo trabajas cada día: **Daily notes** para llevar un diario enlazado al dominio, **Templates** para que cada tipo de nota nazca con las mismas properties, y **Workspaces** para cambiar de distribución de ventana con un comando. Todo queda en archivos de `.obsidian/` que compruebas desde la terminal.

## Objetivos de aprendizaje

Al terminar esta semana, podrás:

- Configurar Daily notes en `journal/` con el formato `YYYY-MM-DD` y una plantilla
- Distinguir una daily note (registro con fecha) de una nota del dominio (idea que se mejora)
- Escribir plantillas con `{{title}}`, `{{date}}` y `{{time}}`, con formatos y sin romper el YAML
- Diseñar una plantilla por tipo de nota y convertir capturas insertándolas
- Guardar y cargar workspaces, y explicar qué archivo de `.obsidian/` se versiona y cuál no

## Prerrequisitos

- Semanas 01 a 05 completadas
- Obsidian ≥ 1.15.0 y el laboratorio Docker (`docker compose build`)

## Contenido

| # | Tipo | Tema | Tiempo |
|---|------|------|--------|
| — | Teoría | [Notas diarias](1-teoria/01-notas-diarias.md) | 30 min |
| — | Teoría | [Plantillas y variables](1-teoria/02-plantillas.md) | 30 min |
| — | Teoría | [Plantillas por tipo de nota](1-teoria/03-plantillas-por-tipo.md) | 30 min |
| — | Teoría | [Workspaces](1-teoria/04-workspaces.md) | 30 min |
| — | Conocimiento | [10 preguntas](rubrica-evaluacion.md#-conocimiento-30) | 30 min |
| 1 | Lab | [Lab 01 — Notas diarias](2-practicas/lab-01-notas-diarias/README.md) | 90 min |
| 2 | Lab | [Lab 02 — Plantillas y variables](2-practicas/lab-02-plantillas-y-variables/README.md) | 90 min |
| 3 | Lab | [Lab 03 — Plantillas por tipo de nota](2-practicas/lab-03-plantillas-por-tipo/README.md) | 90 min |
| 4 | Lab | [Lab 04 — Un diario conectado al dominio](2-practicas/lab-04-diario-conectado/README.md) | 90 min |
| 5 | Lab | [Lab 05 — Workspaces](2-practicas/lab-05-workspaces/README.md) | 90 min |
| — | Proyecto | [Diario, plantillas y workspaces](3-proyecto/README.md) | 4 h |
| — | Recursos | [ebooks](4-recursos/ebooks-free/README.md) · [videos](4-recursos/videografia/README.md) · [web](4-recursos/webgrafia/README.md) | — |
| — | Glosario | [Términos de la semana](5-glosario/README.md) | — |

**Total: 14 horas**

## Distribución del tiempo

```
[30 min] Notas diarias
[30 min] Plantillas y variables
[30 min] Plantillas por tipo de nota
[30 min] Workspaces
[30 min] 10 preguntas de Conocimiento
[90 min] Lab 01 — Notas diarias
[90 min] Lab 02 — Plantillas y variables
[90 min] Lab 03 — Plantillas por tipo de nota
[90 min] Lab 04 — Un diario conectado al dominio
[90 min] Lab 05 — Workspaces
[4 h]    Proyecto: Diario, plantillas y workspaces
```

## Verificación de completitud

Desde la raíz del repositorio:

```bash
./scripts/verificar-semana.sh 06
```

Detalle de cada check y de la evaluación: [rubrica-evaluacion.md](rubrica-evaluacion.md).

## 🔗 Navegación

| Anterior | Actual | Siguiente |
|---|---|---|
| [← Semana 05 — Organización PKM y MOCs](../week-05-organizacion_pkm_y_mocs/README.md) | **Semana 06 — Daily notes, templates y workspaces** | [Semana 07 — Canvas y JSON Canvas →](../week-07-canvas_y_json_canvas/README.md) |

[← Volver al índice del bootcamp](../README.md)
