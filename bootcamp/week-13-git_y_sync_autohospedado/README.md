# Semana 13 — Git y sync autohospedado

## Descripción

Hasta ahora tu vault vive en un solo disco. Esta semana lo proteges y lo llevas contigo: con **git** le das historia y una copia que puedes restaurar, y con **Self-hosted LiveSync** sobre tu propio **CouchDB** lo sincronizas entre dispositivos sin pagar ni entregar tus notas a nadie. Aprendes también lo más difícil de ambas cosas, que es qué hacer cuando dos dispositivos cambian lo mismo y dónde **no** poner una contraseña.

## Objetivos de aprendizaje

Al terminar esta semana, podrás:

- Convertir un vault en un repositorio git, escribir su `.gitignore` y explicar qué va y qué no, con la contraseña de un plugin como caso límite
- Trabajar con ramas, fusiones, etiquetas y deshacer (`restore`, `revert`) sin perder notas
- Montar un remoto, simular dos dispositivos con dos clones y resolver un conflicto sin dejar marcas ni duplicados en el frontmatter
- Levantar CouchDB en Docker, usar su API con `curl` y leer revisiones y conflictos
- Conectar dos vaults con Self-hosted LiveSync con cifrado de extremo a extremo y diagnosticar un fallo de CORS
- Elegir y combinar git y sincronización continua sin que se pisen, y comprobar que una copia se puede restaurar

## Prerrequisitos

- Semanas 01 a 12 completadas
- Obsidian ≥ 1.15.0 y el laboratorio Docker (`docker compose build`)
- Docker con Compose v2 (el servidor CouchDB corre en un contenedor) y conexión a internet para bajar su imagen y el plugin
- Un editor de código para escribir `.gitignore` y resolver conflictos

## Contenido

| # | Tipo | Tema | Tiempo |
|---|------|------|--------|
| — | Teoría | [Git para un vault](1-teoria/01-git-para-un-vault.md) | 30 min |
| — | Teoría | [Ramas, remotos y conflictos](1-teoria/02-ramas-remotos-y-conflictos.md) | 30 min |
| — | Teoría | [Sync autohospedado con CouchDB](1-teoria/03-sync-autohospedado-con-couchdb.md) | 30 min |
| — | Teoría | [Elegir una estrategia de sincronización](1-teoria/04-elegir-una-estrategia.md) | 30 min |
| — | Conocimiento | [10 preguntas](rubrica-evaluacion.md#-conocimiento-30) | 30 min |
| 1 | Lab | [Lab 01 — Tu primer repositorio](2-practicas/lab-01-primer-repositorio/README.md) | 90 min |
| 2 | Lab | [Lab 02 — Ramas, fusiones y deshacer](2-practicas/lab-02-ramas-y-merge/README.md) | 90 min |
| 3 | Lab | [Lab 03 — Remoto, dos dispositivos y un conflicto](2-practicas/lab-03-remoto-y-conflictos/README.md) | 90 min |
| 4 | Lab | [Lab 04 — Tu propio CouchDB](2-practicas/lab-04-couchdb-en-docker/README.md) | 90 min |
| 5 | Lab | [Lab 05 — LiveSync entre dos vaults](2-practicas/lab-05-livesync-entre-dos-vaults/README.md) | 90 min |
| — | Proyecto | [Vault versionado con Git y sincronizado con CouchDB](3-proyecto/README.md) | 4 h |
| — | Recursos | [ebooks](4-recursos/ebooks-free/README.md) · [videos](4-recursos/videografia/README.md) · [web](4-recursos/webgrafia/README.md) | — |
| — | Glosario | [Términos de la semana](5-glosario/README.md) | — |

**Total: 14 horas**

## Distribución del tiempo

```
[30 min] Git para un vault
[30 min] Ramas, remotos y conflictos
[30 min] Sync autohospedado con CouchDB
[30 min] Elegir una estrategia de sincronización
[30 min] 10 preguntas de Conocimiento
[90 min] Lab 01 — Tu primer repositorio
[90 min] Lab 02 — Ramas, fusiones y deshacer
[90 min] Lab 03 — Remoto, dos dispositivos y un conflicto
[90 min] Lab 04 — Tu propio CouchDB
[90 min] Lab 05 — LiveSync entre dos vaults
[4 h]    Proyecto: Vault versionado con Git y sincronizado con CouchDB
```

## Verificación de completitud

Desde la raíz del repositorio:

```bash
./scripts/verificar-semana.sh 13
```

Detalle de cada check y de la evaluación: [rubrica-evaluacion.md](rubrica-evaluacion.md).

## 🔗 Navegación

| Anterior | Actual | Siguiente |
|---|---|---|
| [← Semana 12 — CSS snippets y temas](../week-12-css_snippets_y_temas/README.md) | **Semana 13 — Git y sync autohospedado** | Semana 14 — Publicar el vault con Quartz |

[← Volver al índice del bootcamp](../README.md)
