# Semana 11 — Tasks, QuickAdd y captura

## Descripción

Tu vault deja de ser un sitio al que se escribe con calma y pasa a ser también uno al que se captura deprisa. Con **Tasks** conviertes las casillas en tareas con fecha, repetición y consultas que las reúnen de todo el vault; con **QuickAdd** conviertes la decisión de «¿dónde pongo esto?» en un comando que ya la tiene tomada. Todo vive en archivos de texto: líneas de tu nota y un `data.json` por plugin.

## Objetivos de aprendizaje

Al terminar esta semana, podrás:

- Instalar Tasks y QuickAdd con versión fijada y explicar qué de cada uno va a git y qué no
- Escribir tareas con campos con emoji, elegir un filtro global y explicar por qué un campo que no está al final no cuenta
- Escribir consultas `tasks` con filtros, orden y agrupación, y predecir su resultado desde la terminal
- Crear choices de QuickAdd de tipo Capture, Template y Multi, leer su `data.json` y usar `{{VALUE}}`, `{{DATE}}` y `{{VDATE}}`
- Diseñar un flujo de captura con revisión semanal y saber qué revisar antes de abrir un vault ajeno

## Prerrequisitos

- Semanas 01 a 10 completadas
- Obsidian ≥ 1.15.0 y el laboratorio Docker (`docker compose build`)
- Conexión a internet para descargar Tasks, QuickAdd, Dataview y Templater desde GitHub

## Contenido

| # | Tipo | Tema | Tiempo |
|---|------|------|--------|
| — | Teoría | [Tasks: tareas que se pueden consultar](1-teoria/01-tasks.md) | 30 min |
| — | Teoría | [Consultas de tareas](1-teoria/02-consultas-de-tareas.md) | 30 min |
| — | Teoría | [Captura con QuickAdd](1-teoria/03-captura-con-quickadd.md) | 30 min |
| — | Teoría | [Un flujo de captura que se sostiene](1-teoria/04-flujo-de-captura.md) | 30 min |
| — | Conocimiento | [10 preguntas](rubrica-evaluacion.md#-conocimiento-30) | 30 min |
| 1 | Lab | [Lab 01 — Instalar Tasks y primeras tareas](2-practicas/lab-01-instalar-tasks/README.md) | 90 min |
| 2 | Lab | [Lab 02 — Consultas de tareas](2-practicas/lab-02-consultas-de-tareas/README.md) | 90 min |
| 3 | Lab | [Lab 03 — QuickAdd: tres choices de captura](2-practicas/lab-03-quickadd/README.md) | 90 min |
| 4 | Lab | [Lab 04 — Depurar tareas y capturas rotas](2-practicas/lab-04-tareas-y-capturas-rotas/README.md) | 90 min |
| 5 | Lab | [Lab 05 — Un flujo de captura completo](2-practicas/lab-05-flujo-de-captura/README.md) | 90 min |
| — | Proyecto | [Flujo de captura con QuickAdd y tareas con Tasks](3-proyecto/README.md) | 4 h |
| — | Recursos | [ebooks](4-recursos/ebooks-free/README.md) · [videos](4-recursos/videografia/README.md) · [web](4-recursos/webgrafia/README.md) | — |
| — | Glosario | [Términos de la semana](5-glosario/README.md) | — |

**Total: 14 horas**

## Distribución del tiempo

```
[30 min] Tasks: tareas que se pueden consultar
[30 min] Consultas de tareas
[30 min] Captura con QuickAdd
[30 min] Un flujo de captura que se sostiene
[30 min] 10 preguntas de Conocimiento
[90 min] Lab 01 — Instalar Tasks y primeras tareas
[90 min] Lab 02 — Consultas de tareas
[90 min] Lab 03 — QuickAdd: tres choices de captura
[90 min] Lab 04 — Depurar tareas y capturas rotas
[90 min] Lab 05 — Un flujo de captura completo
[4 h]    Proyecto: Flujo de captura con QuickAdd y tareas con Tasks
```

## Verificación de completitud

Desde la raíz del repositorio:

```bash
./scripts/verificar-semana.sh 11
```

Detalle de cada check y de la evaluación: [rubrica-evaluacion.md](rubrica-evaluacion.md).

## 🔗 Navegación

| Anterior | Actual | Siguiente |
|---|---|---|
| [← Semana 10 — DataviewJS y Templater](../week-10-dataviewjs_y_templater/README.md) | **Semana 11 — Tasks, QuickAdd y captura** | [Semana 12 — CSS snippets y temas →](../week-12-css_snippets_y_temas/README.md) |

[← Volver al índice del bootcamp](../README.md)
