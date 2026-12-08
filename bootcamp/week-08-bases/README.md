# Semana 08 — Bases

## Descripción

Conviertes tus notas en una base de datos sin salir de Markdown: con el core plugin **Bases**, cada nota es una fila y cada property una columna, en vistas de tabla, lista, tarjetas o tablero que filtras, ordenas, agrupas y amplías con fórmulas. La consulta vive en un archivo `.base` en YAML que lees y reparas desde la terminal; los datos siguen en el frontmatter de cada nota.

## Objetivos de aprendizaje

Al terminar esta semana, podrás:

- Crear una base, elegir sus columnas y editar properties de las notas desde la tabla
- Diseñar varias vistas con layouts, filtros globales y de vista, orden, grupos y resúmenes
- Escribir fórmulas con properties de nota, de archivo y de otras fórmulas, operadores y funciones
- Leer, escribir y depurar un `.base`: YAML inválido, properties mal escritas y texto sin comillas
- Integrar bases en el vault: embeber una vista concreta, usar bloques `base` y `this`

## Prerrequisitos

- Semanas 01 a 07 completadas
- Obsidian ≥ 1.15.0 y el laboratorio Docker (`docker compose build`)

## Contenido

| # | Tipo | Tema | Tiempo |
|---|------|------|--------|
| — | Teoría | [Bases: tus notas como tabla](1-teoria/01-bases.md) | 30 min |
| — | Teoría | [Vistas, filtros y orden](1-teoria/02-vistas-filtros-y-orden.md) | 30 min |
| — | Teoría | [Fórmulas y funciones](1-teoria/03-formulas-y-funciones.md) | 30 min |
| — | Teoría | [El archivo .base](1-teoria/04-el-archivo-base.md) | 30 min |
| — | Conocimiento | [10 preguntas](rubrica-evaluacion.md#-conocimiento-30) | 30 min |
| 1 | Lab | [Lab 01 — Tu primera base](2-practicas/lab-01-primera-base/README.md) | 90 min |
| 2 | Lab | [Lab 02 — Vistas, filtros y orden](2-practicas/lab-02-vistas-filtros-y-orden/README.md) | 90 min |
| 3 | Lab | [Lab 03 — Fórmulas y resúmenes](2-practicas/lab-03-formulas-y-resumenes/README.md) | 90 min |
| 4 | Lab | [Lab 04 — Depurar una base rota](2-practicas/lab-04-base-rota/README.md) | 90 min |
| 5 | Lab | [Lab 05 — Bases a mano y embebidas](2-practicas/lab-05-bases-a-mano/README.md) | 90 min |
| — | Proyecto | [Catálogo del dominio en una base](3-proyecto/README.md) | 4 h |
| — | Recursos | [ebooks](4-recursos/ebooks-free/README.md) · [videos](4-recursos/videografia/README.md) · [web](4-recursos/webgrafia/README.md) | — |
| — | Glosario | [Términos de la semana](5-glosario/README.md) | — |

**Total: 14 horas**

## Distribución del tiempo

```
[30 min] Bases: tus notas como tabla
[30 min] Vistas, filtros y orden
[30 min] Fórmulas y funciones
[30 min] El archivo .base
[30 min] 10 preguntas de Conocimiento
[90 min] Lab 01 — Tu primera base
[90 min] Lab 02 — Vistas, filtros y orden
[90 min] Lab 03 — Fórmulas y resúmenes
[90 min] Lab 04 — Depurar una base rota
[90 min] Lab 05 — Bases a mano y embebidas
[4 h]    Proyecto: Catálogo del dominio en una base
```

## Verificación de completitud

Desde la raíz del repositorio:

```bash
./scripts/verificar-semana.sh 08
```

Detalle de cada check y de la evaluación: [rubrica-evaluacion.md](rubrica-evaluacion.md).

## 🔗 Navegación

| Anterior | Actual | Siguiente |
|---|---|---|
| [← Semana 07 — Canvas y JSON Canvas](../week-07-canvas_y_json_canvas/README.md) | **Semana 08 — Bases** | [Semana 09 — Community plugins y Dataview →](../week-09-community_plugins_y_dataview/README.md) |

[← Volver al índice del bootcamp](../README.md)
