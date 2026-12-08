# PLANTILLA DE SEMANA — bc-obsidian

> Archivo de referencia. Reglas completas en `CLAUDE.md`.

## README.md de semana

~~~markdown
# Semana NN — Título del Tema

## Descripción

<2-3 oraciones. Qué aprenderás y por qué importa.>

## Objetivos de aprendizaje

Al terminar esta semana, podrás:

- <verbo de acción> <qué>

## Prerrequisitos

- Semanas 01–NN-1 completadas
- Obsidian ≥ 1.15.0 y el laboratorio Docker (`docker compose build`)

## Contenido

| # | Tipo | Tema | Tiempo |
|---|------|------|--------|
| — | Teoría | [01-tema.md](1-teoria/01-tema.md) | 30 min |
| — | Conocimiento | [10 preguntas](rubrica-evaluacion.md#-conocimiento-30) | 30 min |
| 1 | Lab | [lab-01-nombre](2-practicas/lab-01-nombre/README.md) | 90 min |
| — | Proyecto | [Proyecto semanal](3-proyecto/README.md) | 4 h |

**Total: 14 horas**

## Verificación de completitud

```bash
./scripts/verificar-semana.sh NN
```

## 🔗 Navegación

| Anterior | Actual | Siguiente |
|---|---|---|
| [← Semana NN-1 — Tema](../week-NN-1-slug/README.md) | **Semana NN — Tema** | Semana NN+1 — Tema |

[← Volver al índice del bootcamp](../README.md)
~~~

## README.md de lab

~~~markdown
# Lab NN — Título

⏱ Duración estimada: ~90 min

## Objetivo

<Verbo en infinitivo> <qué> <con qué función de Obsidian>.

## Contexto

<Máx. 3 párrafos o 5 bullets. Sin repetir la teoría.>

## Instrucciones

0. <qué vault abrir con **Open folder as vault** y qué terminal>
1. <acción en la interfaz con nombres exactos en inglés>, comprobación en disco y salida literal.

## Criterios de éxito

- [ ] <resultado verificable, producido por un paso>

## Reto extra

<opcional>
~~~

## rubrica-evaluacion.md

Secciones: `## 🧠 Conocimiento (30%)` (10 preguntas × 3 pts), `## 💪 Desempeño (40%)` (5 labs × 8 pts), `## 📦 Producto (30%)` (60 autograding + 40 calidad), `## Bandas`.
