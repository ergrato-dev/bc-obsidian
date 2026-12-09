# Semana 19 — Calidad y release de plugins

## Descripción

Tu plugin funciona; esta semana lo preparas para que otras personas lo instalen. Separas la lógica para probarla con `node:test`, compruebas con mutantes que tus tests atrapan errores, pasas el lint de la revisión de plugins de Obsidian, aprendes a versionar con `manifest.json` y `versions.json`, y automatizas comprobaciones y releases con GitHub Actions. `vault-companion` llega a la versión 1.0.0.

## Objetivos de aprendizaje

Al terminar esta semana, podrás:

- Separar la lógica pura de un plugin de su conexión con la API de Obsidian
- Escribir tests con `node:test` y `assert`, leer un fallo y decidir si el error está en el test o en el código
- Medir la calidad de tus tests con mutantes
- Configurar ESLint con `eslint-plugin-obsidianmd`, leer sus hallazgos y desactivar una regla solo donde no aplica
- Versionar un plugin con semver, `manifest.json`, `versions.json`, `pnpm version` y etiquetas de git
- Escribir un flujo de GitHub Actions con un job de comprobación y uno de release, con permisos mínimos y versiones exactas
- Explicar cómo encuentra Obsidian la release que instala y cómo se publica un plugin en el directorio de la comunidad

## Prerrequisitos

- Semanas 01 a 18 completadas (el proyecto parte del vault con `vault-companion`, su editor y su bloque `companion-list` de la semana 18)
- Obsidian ≥ 1.15.0 en tu equipo
- El laboratorio Docker (desde la semana 14)
- Opcional: una cuenta de GitHub y `gh` con sesión iniciada, para ver el flujo y la release en GitHub

## Contenido

| # | Tipo | Tema | Tiempo |
|---|------|------|--------|
| — | Teoría | [Tests y lógica pura](1-teoria/01-tests-y-logica-pura.md) | 30 min |
| — | Teoría | [Lint y las reglas de Obsidian](1-teoria/02-lint-y-reglas-de-obsidian.md) | 30 min |
| — | Teoría | [Versiones, manifest y versions.json](1-teoria/03-versiones-y-manifest.md) | 30 min |
| — | Teoría | [CI, release y publicación](1-teoria/04-ci-y-release.md) | 30 min |
| — | Conocimiento | [10 preguntas](rubrica-evaluacion.md#-conocimiento-30) | 30 min |
| 1 | Lab | [Lab 01 — Tests con node:test](2-practicas/lab-01-tests-con-node-test/README.md) | 90 min |
| 2 | Lab | [Lab 02 — Lint con ESLint y las reglas de Obsidian](2-practicas/lab-02-lint-con-eslint/README.md) | 90 min |
| 3 | Lab | [Lab 03 — Versiones, manifest y versions.json](2-practicas/lab-03-versiones-y-manifest/README.md) | 90 min |
| 4 | Lab | [Lab 04 — CI y release con GitHub Actions](2-practicas/lab-04-ci-y-release/README.md) | 90 min |
| 5 | Lab | [Lab 05 — Depurar una release](2-practicas/lab-05-depurar-una-release/README.md) | 90 min |
| — | Proyecto | [vault-companion: tests, CI y release](3-proyecto/README.md) | 4 h |
| — | Recursos | [ebooks](4-recursos/ebooks-free/README.md) · [videos](4-recursos/videografia/README.md) · [web](4-recursos/webgrafia/README.md) | — |
| — | Glosario | [Términos de la semana](5-glosario/README.md) | — |

**Total: 14 horas**

## Distribución del tiempo

```
[30 min] Tests y lógica pura
[30 min] Lint y las reglas de Obsidian
[30 min] Versiones, manifest y versions.json
[30 min] CI, release y publicación
[30 min] 10 preguntas de Conocimiento
[90 min] Lab 01 — Tests con node:test
[90 min] Lab 02 — Lint con ESLint y las reglas de Obsidian
[90 min] Lab 03 — Versiones, manifest y versions.json
[90 min] Lab 04 — CI y release con GitHub Actions
[90 min] Lab 05 — Depurar una release
[4 h]    Proyecto: logic.ts con tests, lint, versión 1.0.0 y flujo de CI y release
```

## Verificación

En el laboratorio (`docker compose run --rm lab`):

```bash
./scripts/verificar-semana.sh 19
```

Comprueba el proyecto: que el vault y lo construido en las semanas 16 a 18 siguen bien (también tras mover la lógica, con `scripts/plugin-harness.cjs`), las dependencias de calidad, que `logic.ts` exporta sus cinco funciones sin la API de Obsidian, que `pnpm test` pasa con diez tests o más y falla con cada uno de los seis mutantes de `3-proyecto/mutantes/`, que `pnpm lint` no da errores, el manifest, la licencia y las versiones, la estructura y las versiones del flujo `plugin.yml`, la etiqueta `1.0.0` y qué va a git. Cada check que falla dice en qué paso del proyecto se arregla.

Detalle de cada check y de la evaluación: [rubrica-evaluacion.md](rubrica-evaluacion.md).

## 🔗 Navegación

| Anterior | Actual | Siguiente |
|---|---|---|
| [← Semana 18 — Editor, CodeMirror 6 y post processors](../week-18-editor_codemirror_y_postprocessors/README.md) | **Semana 19 — Calidad y release de plugins** | [Semana 20 — Proyecto integrador →](../week-20-proyecto_integrador/README.md) |

[← Volver al índice del bootcamp](../README.md)
