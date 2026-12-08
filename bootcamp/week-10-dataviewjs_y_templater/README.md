# Semana 10 — DataviewJS y Templater

## Descripción

Tus plantillas dejan de ser texto fijo: con **Templater** preguntan lo que no pueden adivinar, calculan fechas y valores con funciones propias y se aplican solas a cada nota nueva de una carpeta. Tus consultas pasan de DQL a JavaScript cuando la pregunta lo pide: con **DataviewJS** calculas entre notas, decides qué mostrar y reutilizas una misma vista en muchas notas. Todo ese código es tuyo, vive en el vault y va a git.

## Objetivos de aprendizaje

Al terminar esta semana, podrás:

- Instalar Templater con versión fijada, configurarlo y explicar qué ajustes viajan con el vault y cuáles se quedan en tu equipo
- Escribir plantillas con `tp.file`, `tp.date` y `tp.system`, comandos de ejecución `<%* %>` y control de saltos de línea
- Aplicar plantillas automáticamente con **Folder templates** y en las daily notes
- Escribir consultas DataviewJS con `dv.pages`, `where`, `sort`, `map`, `groupBy` y `dv.current()`, y decidir cuándo DQL basta
- Sacar código a funciones de `tp.user` y vistas de `dv.view`, y revisar qué puede hacer un `.js` antes de usarlo

## Prerrequisitos

- Semanas 01 a 09 completadas
- Obsidian ≥ 1.15.0 y el laboratorio Docker (`docker compose build`)
- Conexión a internet para descargar Dataview y Templater desde GitHub

## Contenido

| # | Tipo | Tema | Tiempo |
|---|------|------|--------|
| — | Teoría | [Templater: plantillas que ejecutan código](1-teoria/01-templater.md) | 30 min |
| — | Teoría | [Plantillas que preguntan y deciden](1-teoria/02-plantillas-que-preguntan.md) | 30 min |
| — | Teoría | [DataviewJS: consultas en JavaScript](1-teoria/03-dataviewjs.md) | 30 min |
| — | Teoría | [Scripts de usuario y vistas reutilizables](1-teoria/04-scripts-y-vistas.md) | 30 min |
| — | Conocimiento | [10 preguntas](rubrica-evaluacion.md#-conocimiento-30) | 30 min |
| 1 | Lab | [Lab 01 — Instalar Templater y primeras plantillas](2-practicas/lab-01-instalar-templater/README.md) | 90 min |
| 2 | Lab | [Lab 02 — Plantillas que preguntan y plantillas de carpeta](2-practicas/lab-02-preguntas-y-plantillas-de-carpeta/README.md) | 90 min |
| 3 | Lab | [Lab 03 — DataviewJS](2-practicas/lab-03-dataviewjs/README.md) | 90 min |
| 4 | Lab | [Lab 04 — Depurar plantillas y vistas rotas](2-practicas/lab-04-plantillas-y-vistas-rotas/README.md) | 90 min |
| 5 | Lab | [Lab 05 — Scripts de usuario y vistas reutilizables](2-practicas/lab-05-scripts-y-vistas/README.md) | 90 min |
| — | Proyecto | [Plantillas Templater y vistas DataviewJS](3-proyecto/README.md) | 4 h |
| — | Recursos | [ebooks](4-recursos/ebooks-free/README.md) · [videos](4-recursos/videografia/README.md) · [web](4-recursos/webgrafia/README.md) | — |
| — | Glosario | [Términos de la semana](5-glosario/README.md) | — |

**Total: 14 horas**

## Distribución del tiempo

```
[30 min] Templater: plantillas que ejecutan código
[30 min] Plantillas que preguntan y deciden
[30 min] DataviewJS: consultas en JavaScript
[30 min] Scripts de usuario y vistas reutilizables
[30 min] 10 preguntas de Conocimiento
[90 min] Lab 01 — Instalar Templater y primeras plantillas
[90 min] Lab 02 — Plantillas que preguntan y plantillas de carpeta
[90 min] Lab 03 — DataviewJS
[90 min] Lab 04 — Depurar plantillas y vistas rotas
[90 min] Lab 05 — Scripts de usuario y vistas reutilizables
[4 h]    Proyecto: Plantillas Templater y vistas DataviewJS
```

## Verificación de completitud

Desde la raíz del repositorio:

```bash
./scripts/verificar-semana.sh 10
```

Detalle de cada check y de la evaluación: [rubrica-evaluacion.md](rubrica-evaluacion.md).

## 🔗 Navegación

| Anterior | Actual | Siguiente |
|---|---|---|
| [← Semana 09 — Community plugins y Dataview](../week-09-community_plugins_y_dataview/README.md) | **Semana 10 — DataviewJS y Templater** | [Semana 11 — Tasks, QuickAdd y captura →](../week-11-tasks_quickadd_y_captura/README.md) |

[← Volver al índice del bootcamp](../README.md)
