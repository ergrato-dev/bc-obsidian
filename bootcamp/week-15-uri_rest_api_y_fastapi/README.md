# Semana 15 — URI, CLI, Local REST API, MCP y FastAPI

## Descripción

Hasta ahora tu vault se usaba desde Obsidian o desde la terminal. Esta semana lo abres a **otros programas**: enlaces `obsidian://`, la Obsidian CLI, el plugin Local REST API con su servidor **MCP** para agentes de IA, y tu propia API. Construyes un índice del vault en **PostgreSQL** y una API con **FastAPI** que lo consulta sin Obsidian y lleva de vuelta a él, y escribes las reglas del vault para agentes en `AGENTS.md`.

## Objetivos de aprendizaje

Al terminar esta semana, podrás:

- Elegir entre archivos, URI, CLI y Local REST API/MCP según lo que necesitas y lo que arriesgas
- Escribir URIs `obsidian://` bien codificadas y usar la Obsidian CLI para leer y escribir en el vault
- Instalar Local REST API with MCP con versión y hash fijados, usarla con `curl` y certificado verificado, y hablar MCP como un agente
- Escribir un `AGENTS.md` con las reglas de tu vault y conocer los riesgos de privacidad de un agente
- Diseñar un esquema PostgreSQL para notas (`jsonb`, `text[]`, `tsvector` en español, índice GIN) y un indexador idempotente
- Servir el índice con FastAPI: filtros, 404, SQL con parámetros, clave para escribir, pruebas contra una base real y dependencias fijadas con uv

## Prerrequisitos

- Semanas 01 a 14 completadas (el proyecto parte del vault versionado de la semana 14)
- Obsidian ≥ 1.15.0, con el **instalador** 1.12 o posterior para la CLI
- El laboratorio Docker, **reconstruido** esta semana (`docker compose build lab`): la imagen trae PostgreSQL 16
- Un editor de código para Python y SQL

## Contenido

| # | Tipo | Tema | Tiempo |
|---|------|------|--------|
| — | Teoría | [Cuatro puertas al vault](1-teoria/01-cuatro-puertas-al-vault.md) | 25 min |
| — | Teoría | [Obsidian URI y Obsidian CLI](1-teoria/02-obsidian-uri-y-cli.md) | 25 min |
| — | Teoría | [Local REST API, MCP y agentes](1-teoria/03-local-rest-api-mcp-y-agentes.md) | 25 min |
| — | Teoría | [Indexar el vault en PostgreSQL](1-teoria/04-indexar-el-vault-en-postgresql.md) | 25 min |
| — | Teoría | [Una API con FastAPI](1-teoria/05-una-api-con-fastapi.md) | 20 min |
| — | Conocimiento | [10 preguntas](rubrica-evaluacion.md#-conocimiento-30) | 30 min |
| 1 | Lab | [Lab 01 — URIs y Obsidian CLI](2-practicas/lab-01-uris-y-cli/README.md) | 90 min |
| 2 | Lab | [Lab 02 — Local REST API y MCP](2-practicas/lab-02-local-rest-api-y-mcp/README.md) | 90 min |
| 3 | Lab | [Lab 03 — PostgreSQL con psql](2-practicas/lab-03-postgresql/README.md) | 90 min |
| 4 | Lab | [Lab 04 — El indexador](2-practicas/lab-04-indexador/README.md) | 90 min |
| 5 | Lab | [Lab 05 — Una API con FastAPI](2-practicas/lab-05-api-con-fastapi/README.md) | 90 min |
| — | Proyecto | [API FastAPI que indexa el vault en PostgreSQL](3-proyecto/README.md) | 4 h |
| — | Recursos | [ebooks](4-recursos/ebooks-free/README.md) · [videos](4-recursos/videografia/README.md) · [web](4-recursos/webgrafia/README.md) | — |
| — | Glosario | [Términos de la semana](5-glosario/README.md) | — |

**Total: 14 horas**

## Distribución del tiempo

```
[25 min] Cuatro puertas al vault
[25 min] Obsidian URI y Obsidian CLI
[25 min] Local REST API, MCP y agentes
[25 min] Indexar el vault en PostgreSQL
[20 min] Una API con FastAPI
[30 min] 10 preguntas de Conocimiento
[90 min] Lab 01 — URIs y Obsidian CLI
[90 min] Lab 02 — Local REST API y MCP
[90 min] Lab 03 — PostgreSQL con psql
[90 min] Lab 04 — El indexador
[90 min] Lab 05 — Una API con FastAPI
[4 h]    Proyecto: API FastAPI que indexa el vault en PostgreSQL
```

## Verificación

En el laboratorio (`docker compose run --rm lab`):

```bash
./scripts/verificar-semana.sh 15
```

Comprueba el proyecto: dependencias y lockfile, esquema, índice comparado con `vaultcheck`, cada ruta de la API, pruebas, `AGENTS.md` y el historial git. Cada check que falla dice en qué paso del proyecto se arregla.

Detalle de cada check y de la evaluación: [rubrica-evaluacion.md](rubrica-evaluacion.md).

## 🔗 Navegación

| Anterior | Actual | Siguiente |
|---|---|---|
| [← Semana 14 — Publicar el vault con Quartz](../week-14-publicar_el_vault_con_quartz/README.md) | **Semana 15 — URI, CLI, Local REST API, MCP y FastAPI** | [Semana 16 — Primer plugin en TypeScript →](../week-16-primer_plugin_typescript/README.md) |

[← Volver al índice del bootcamp](../README.md)
