# Semana 14 — Publicar el vault con Quartz

## Descripción

Tu vault vive en tu disco y, con git y LiveSync, en tus dispositivos. Esta semana le das una **cara pública**: lo conviertes en un sitio estático con **Quartz** y decides, nota a nota, qué sale a internet. Aprendes lo más importante de publicar, que es **qué no publicar**, y a comprobar desde la terminal que el sitio hace lo que dice tu configuración.

## Objetivos de aprendizaje

Al terminar esta semana, podrás:

- Instalar Quartz 5.3.1 de forma reproducible (commit comprobado, lockfile y pnpm) y compilar un vault con `quartz.sh`
- Escribir un `quartz.config.yaml` con `extends: default` y cambiar los valores por defecto que exponen a las visitas (estadísticas y fuentes de Google)
- Cerrar las fugas de un vault con tres capas: `ignorePatterns`, `explicit-publish` y `publishAssets: referenced`, y demostrarlo cruzando el índice de búsqueda con tus notas
- Reconocer lo que Quartz no ejecuta (Dataview, Tasks, campos inline) y decidir entre despublicar, reescribir o aceptar
- Comprobar el sitio con `vaultcheck site-links`, el sitemap y el RSS
- Escribir y validar un flujo de GitHub Actions con versiones exactas, permisos mínimos y pnpm

## Prerrequisitos

- Semanas 01 a 13 completadas (el proyecto parte del vault versionado de la semana 13)
- Obsidian ≥ 1.15.0 y el laboratorio Docker, **reconstruido** esta semana (`docker compose build`): la imagen trae Node y pnpm
- Docker con Compose v2 y conexión a internet para clonar Quartz y bajar sus dependencias
- Un editor de código para escribir YAML

## Contenido

| # | Tipo | Tema | Tiempo |
|---|------|------|--------|
| — | Teoría | [Del vault a un sitio estático](1-teoria/01-del-vault-a-un-sitio-estatico.md) | 25 min |
| — | Teoría | [Instalar y configurar Quartz](1-teoria/02-instalar-y-configurar-quartz.md) | 25 min |
| — | Teoría | [Qué se publica y qué no](1-teoria/03-que-se-publica-y-que-no.md) | 25 min |
| — | Teoría | [Lo que Quartz entiende y lo que no](1-teoria/04-lo-que-quartz-entiende-y-lo-que-no.md) | 25 min |
| — | Teoría | [Publicar y mantener](1-teoria/05-publicar-y-mantener.md) | 20 min |
| — | Conocimiento | [10 preguntas](rubrica-evaluacion.md#-conocimiento-30) | 30 min |
| 1 | Lab | [Lab 01 — Tu primera compilación](2-practicas/lab-01-primera-compilacion/README.md) | 90 min |
| 2 | Lab | [Lab 02 — Configurar el sitio](2-practicas/lab-02-configuracion/README.md) | 90 min |
| 3 | Lab | [Lab 03 — Qué se publica y qué no](2-practicas/lab-03-que-se-publica/README.md) | 90 min |
| 4 | Lab | [Lab 04 — Lo que Quartz no entiende](2-practicas/lab-04-lo-que-quartz-no-entiende/README.md) | 90 min |
| 5 | Lab | [Lab 05 — Publicar](2-practicas/lab-05-publicar/README.md) | 90 min |
| — | Proyecto | [Sitio estático del vault publicado con Quartz](3-proyecto/README.md) | 4 h |
| — | Recursos | [ebooks](4-recursos/ebooks-free/README.md) · [videos](4-recursos/videografia/README.md) · [web](4-recursos/webgrafia/README.md) | — |
| — | Glosario | [Términos de la semana](5-glosario/README.md) | — |

**Total: 14 horas**

## Distribución del tiempo

```
[25 min] Del vault a un sitio estático
[25 min] Instalar y configurar Quartz
[25 min] Qué se publica y qué no
[25 min] Lo que Quartz entiende y lo que no
[20 min] Publicar y mantener
[30 min] 10 preguntas de Conocimiento
[90 min] Lab 01 — Tu primera compilación
[90 min] Lab 02 — Configurar el sitio
[90 min] Lab 03 — Qué se publica y qué no
[90 min] Lab 04 — Lo que Quartz no entiende
[90 min] Lab 05 — Publicar
[4 h]    Proyecto: Sitio estático del vault publicado con Quartz
```

## Verificación de completitud

Desde la raíz del repositorio:

```bash
./scripts/verificar-semana.sh 14
```

Detalle de cada check y de la evaluación: [rubrica-evaluacion.md](rubrica-evaluacion.md).

## 🔗 Navegación

| Anterior | Actual | Siguiente |
|---|---|---|
| [← Semana 13 — Git y sync autohospedado](../week-13-git_y_sync_autohospedado/README.md) | **Semana 14 — Publicar el vault con Quartz** | [Semana 15 — URI, CLI, Local REST API, MCP y FastAPI →](../week-15-uri_rest_api_y_fastapi/README.md) |

[← Volver al índice del bootcamp](../README.md)
