# Semana 16 — Primer plugin en TypeScript

## Descripción

Hasta ahora extendías Obsidian con plugins de otros. Esta semana escribes el tuyo: aprendes el TypeScript justo para leer y escribir un plugin, montas la cadena **pnpm → TypeScript → esbuild** con versiones fijadas y das a tu vault el plugin `vault-companion`, con comandos, un icono y una pestaña de ajustes que se guarda en `data.json`. Todo se comprueba también sin Obsidian, con un harness que ejecuta el plugin en Node.

## Objetivos de aprendizaje

Al terminar esta semana, podrás:

- Explicar qué archivos forman un plugin, cuándo llama Obsidian a `onload` y `onunload` y por qué un plugin tiene los mismos permisos que la app
- Leer y escribir TypeScript básico: tipos, interfaces, funciones, clases con `extends`, módulos y `async`/`await`
- Compilar un plugin con dependencias fijadas, `tsconfig` estricto y esbuild, y explicar por qué `obsidian` es `external`
- Registrar comandos con `callback`, `editorCallback` y `checkCallback`, avisos e iconos en la cinta
- Guardar ajustes con `loadData`/`saveData` y una `PluginSettingTab`, y comprobar en disco qué se escribe
- Depurar un plugin con `jq`, `tsc`, esbuild, el harness y la consola de Obsidian

## Prerrequisitos

- Semanas 01 a 15 completadas (el proyecto parte del vault versionado de la semana 15)
- Obsidian ≥ 1.15.0 en tu equipo
- El laboratorio Docker con Node 24 y pnpm (desde la semana 14)
- Un editor de código (VS Code, por ejemplo): marca los errores de TypeScript mientras escribes

## Contenido

| # | Tipo | Tema | Tiempo |
|---|------|------|--------|
| — | Teoría | [Qué es un plugin de Obsidian](1-teoria/01-que-es-un-plugin.md) | 20 min |
| — | Teoría | [JavaScript y TypeScript mínimos](1-teoria/02-javascript-y-typescript-minimos.md) | 30 min |
| — | Teoría | [Del código al plugin: pnpm, TypeScript y esbuild](1-teoria/03-del-codigo-al-plugin.md) | 25 min |
| — | Teoría | [Comandos, avisos e iconos](1-teoria/04-comandos-y-la-interfaz.md) | 25 min |
| — | Teoría | [Ajustes y datos del plugin](1-teoria/05-ajustes-y-datos.md) | 20 min |
| — | Conocimiento | [10 preguntas](rubrica-evaluacion.md#-conocimiento-30) | 30 min |
| 1 | Lab | [Lab 01 — TypeScript mínimo](2-practicas/lab-01-typescript-minimo/README.md) | 90 min |
| 2 | Lab | [Lab 02 — Tu primer plugin](2-practicas/lab-02-primer-plugin/README.md) | 90 min |
| 3 | Lab | [Lab 03 — Comandos, avisos e iconos](2-practicas/lab-03-comandos/README.md) | 90 min |
| 4 | Lab | [Lab 04 — Ajustes que se guardan](2-practicas/lab-04-ajustes/README.md) | 90 min |
| 5 | Lab | [Lab 05 — Depurar un plugin roto](2-practicas/lab-05-depurar-un-plugin/README.md) | 90 min |
| — | Proyecto | [Plugin vault-companion: comandos y ajustes](3-proyecto/README.md) | 4 h |
| — | Recursos | [ebooks](4-recursos/ebooks-free/README.md) · [videos](4-recursos/videografia/README.md) · [web](4-recursos/webgrafia/README.md) | — |
| — | Glosario | [Términos de la semana](5-glosario/README.md) | — |

**Total: 14 horas**

## Distribución del tiempo

```
[20 min] Qué es un plugin de Obsidian
[30 min] JavaScript y TypeScript mínimos
[25 min] Del código al plugin: pnpm, TypeScript y esbuild
[25 min] Comandos, avisos e iconos
[20 min] Ajustes y datos del plugin
[30 min] 10 preguntas de Conocimiento
[90 min] Lab 01 — TypeScript mínimo
[90 min] Lab 02 — Tu primer plugin
[90 min] Lab 03 — Comandos, avisos e iconos
[90 min] Lab 04 — Ajustes que se guardan
[90 min] Lab 05 — Depurar un plugin roto
[4 h]    Proyecto: plugin vault-companion con comandos y ajustes
```

## Verificación

En el laboratorio (`docker compose run --rm lab`):

```bash
./scripts/verificar-semana.sh 16
```

Comprueba el proyecto: manifest, versiones y lockfile, que el plugin compila en una copia limpia con `strict`, que `obsidian` queda fuera de `main.js`, cada comando y cada ajuste (ejecutados con `scripts/plugin-harness.cjs`), qué va a git y el historial. Cada check que falla dice en qué paso del proyecto se arregla.

Detalle de cada check y de la evaluación: [rubrica-evaluacion.md](rubrica-evaluacion.md).

## 🔗 Navegación

| Anterior | Actual | Siguiente |
|---|---|---|
| [← Semana 15 — URI, CLI, Local REST API, MCP y FastAPI](../week-15-uri_rest_api_y_fastapi/README.md) | **Semana 16 — Primer plugin en TypeScript** | [Semana 17 — Vault API, MetadataCache y vistas →](../week-17-vault_api_metadatacache_y_vistas/README.md) |

[← Volver al índice del bootcamp](../README.md)
