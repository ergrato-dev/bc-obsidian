# Semana 09 — Community plugins y Dataview

## Descripción

Sales de los core plugins: activas los community plugins conociendo su riesgo, instalas **Dataview** con versión fijada y hash comprobado, y consultas tus notas con su lenguaje, DQL. Listas, tablas y tareas que se actualizan solas a partir del frontmatter, de campos inline escritos en el cuerpo y de los datos que Dataview sabe de cada archivo.

## Objetivos de aprendizaje

Al terminar esta semana, podrás:

- Explicar qué puede hacer un community plugin, dónde viven sus archivos y cómo se activa en `community-plugins.json`
- Instalar un plugin con una versión fijada y comprobar su SHA-256 antes de usarlo
- Escribir consultas `LIST`, `TABLE` y `TASK` con `FROM`, `WHERE`, `SORT`, `GROUP BY`, `FLATTEN`, `LIMIT` y funciones
- Añadir campos inline, mostrar valores con consultas inline y reutilizar consultas con `this`
- Depurar un panel roto: ajustes del plugin, errores de sintaxis, fallos de lógica y datos mal escritos

## Prerrequisitos

- Semanas 01 a 08 completadas
- Obsidian ≥ 1.15.0 y el laboratorio Docker (`docker compose build`)
- Conexión a internet para descargar Dataview desde GitHub

## Contenido

| # | Tipo | Tema | Tiempo |
|---|------|------|--------|
| — | Teoría | [Community plugins: código de otros en tu vault](1-teoria/01-community-plugins.md) | 30 min |
| — | Teoría | [Dataview y su lenguaje de consultas](1-teoria/02-dataview-y-dql.md) | 30 min |
| — | Teoría | [Fuentes, filtros y grupos](1-teoria/03-fuentes-filtros-y-grupos.md) | 30 min |
| — | Teoría | [Campos inline, consultas inline y this](1-teoria/04-campos-y-consultas-inline.md) | 30 min |
| — | Conocimiento | [10 preguntas](rubrica-evaluacion.md#-conocimiento-30) | 30 min |
| 1 | Lab | [Lab 01 — Instalar Dataview con versión fijada](2-practicas/lab-01-instalar-dataview/README.md) | 90 min |
| 2 | Lab | [Lab 02 — LIST y TABLE](2-practicas/lab-02-list-y-table/README.md) | 90 min |
| 3 | Lab | [Lab 03 — Fuentes, tareas y grupos](2-practicas/lab-03-fuentes-tareas-y-grupos/README.md) | 90 min |
| 4 | Lab | [Lab 04 — Depurar un panel roto](2-practicas/lab-04-panel-roto/README.md) | 90 min |
| 5 | Lab | [Lab 05 — Campos inline, consultas inline y this](2-practicas/lab-05-campos-y-consultas-inline/README.md) | 90 min |
| — | Proyecto | [Dashboards con consultas DQL](3-proyecto/README.md) | 4 h |
| — | Recursos | [ebooks](4-recursos/ebooks-free/README.md) · [videos](4-recursos/videografia/README.md) · [web](4-recursos/webgrafia/README.md) | — |
| — | Glosario | [Términos de la semana](5-glosario/README.md) | — |

**Total: 14 horas**

## Distribución del tiempo

```
[30 min] Community plugins: código de otros en tu vault
[30 min] Dataview y su lenguaje de consultas
[30 min] Fuentes, filtros y grupos
[30 min] Campos inline, consultas inline y this
[30 min] 10 preguntas de Conocimiento
[90 min] Lab 01 — Instalar Dataview con versión fijada
[90 min] Lab 02 — LIST y TABLE
[90 min] Lab 03 — Fuentes, tareas y grupos
[90 min] Lab 04 — Depurar un panel roto
[90 min] Lab 05 — Campos inline, consultas inline y this
[4 h]    Proyecto: Dashboards con consultas DQL
```

## Verificación de completitud

Desde la raíz del repositorio:

```bash
./scripts/verificar-semana.sh 09
```

Detalle de cada check y de la evaluación: [rubrica-evaluacion.md](rubrica-evaluacion.md).

## 🔗 Navegación

| Anterior | Actual | Siguiente |
|---|---|---|
| [← Semana 08 — Bases](../week-08-bases/README.md) | **Semana 09 — Community plugins y Dataview** | [Semana 10 — DataviewJS y Templater →](../week-10-dataviewjs_y_templater/README.md) |

[← Volver al índice del bootcamp](../README.md)
