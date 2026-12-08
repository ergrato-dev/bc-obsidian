# Semana 07 — Canvas y JSON Canvas

## Descripción

Pasas de la lista al espacio: con el core plugin **Canvas** colocas notas, imágenes y páginas web en un lienzo infinito, las agrupas y las unes con conexiones que dicen cómo se relacionan. Cada lienzo es un archivo `.canvas` en **JSON Canvas**, un formato abierto que lees, reparas y generas desde la terminal con `jq`.

## Objetivos de aprendizaje

Al terminar esta semana, podrás:

- Crear un canvas con tarjetas de texto, nota, media y web, y explicar qué guarda el archivo de cada una
- Usar conexiones con etiqueta y dirección, grupos y color para que un mapa se lea solo
- Leer y escribir un `.canvas` siguiendo la especificación JSON Canvas 1.0
- Diagnosticar un canvas roto: JSON inválido, ids repetidos, rutas inexistentes y conexiones huérfanas
- Integrar un canvas en el vault: enlazarlo, incrustarlo y convertir sus ideas en notas

## Prerrequisitos

- Semanas 01 a 06 completadas
- Obsidian ≥ 1.15.0 y el laboratorio Docker (`docker compose build`)

## Contenido

| # | Tipo | Tema | Tiempo |
|---|------|------|--------|
| — | Teoría | [Canvas: un lienzo de tarjetas](1-teoria/01-canvas.md) | 30 min |
| — | Teoría | [Conexiones, grupos y color](1-teoria/02-conexiones-grupos-y-color.md) | 30 min |
| — | Teoría | [El formato JSON Canvas](1-teoria/03-json-canvas.md) | 30 min |
| — | Teoría | [El canvas dentro del vault](1-teoria/04-canvas-en-el-vault.md) | 30 min |
| — | Conocimiento | [10 preguntas](rubrica-evaluacion.md#-conocimiento-30) | 30 min |
| 1 | Lab | [Lab 01 — Tu primer canvas](2-practicas/lab-01-primer-canvas/README.md) | 90 min |
| 2 | Lab | [Lab 02 — Conexiones, grupos y color](2-practicas/lab-02-conexiones-y-grupos/README.md) | 90 min |
| 3 | Lab | [Lab 03 — JSON Canvas a mano](2-practicas/lab-03-json-canvas-a-mano/README.md) | 90 min |
| 4 | Lab | [Lab 04 — Depurar un canvas roto](2-practicas/lab-04-canvas-roto/README.md) | 90 min |
| 5 | Lab | [Lab 05 — El canvas dentro del vault](2-practicas/lab-05-canvas-en-el-vault/README.md) | 90 min |
| — | Proyecto | [Mapa del dominio en un canvas](3-proyecto/README.md) | 4 h |
| — | Recursos | [ebooks](4-recursos/ebooks-free/README.md) · [videos](4-recursos/videografia/README.md) · [web](4-recursos/webgrafia/README.md) | — |
| — | Glosario | [Términos de la semana](5-glosario/README.md) | — |

**Total: 14 horas**

## Distribución del tiempo

```
[30 min] Canvas: un lienzo de tarjetas
[30 min] Conexiones, grupos y color
[30 min] El formato JSON Canvas
[30 min] El canvas dentro del vault
[30 min] 10 preguntas de Conocimiento
[90 min] Lab 01 — Tu primer canvas
[90 min] Lab 02 — Conexiones, grupos y color
[90 min] Lab 03 — JSON Canvas a mano
[90 min] Lab 04 — Depurar un canvas roto
[90 min] Lab 05 — El canvas dentro del vault
[4 h]    Proyecto: Mapa del dominio en un canvas
```

## Verificación de completitud

Desde la raíz del repositorio:

```bash
./scripts/verificar-semana.sh 07
```

Detalle de cada check y de la evaluación: [rubrica-evaluacion.md](rubrica-evaluacion.md).

## 🔗 Navegación

| Anterior | Actual | Siguiente |
|---|---|---|
| [← Semana 06 — Daily notes, templates y workspaces](../week-06-daily_notes_templates_y_workspaces/README.md) | **Semana 07 — Canvas y JSON Canvas** | [Semana 08 — Bases →](../week-08-bases/README.md) |

[← Volver al índice del bootcamp](../README.md)
