# Glosario — Semana 19

| Término | Definición en una línea | Ejemplo |
|---|---|---|
| Lógica pura | Código que recibe datos y devuelve datos, sin tocar la API de Obsidian, y por eso se prueba en Node | `nextStatus("draft")` devuelve `"review"` |
| `node:test` | Runner de tests que trae Node: `node --test` ejecuta los archivos `*.test.ts` | `test("…", () => { … })` |
| `assert` | Módulo de Node con las comprobaciones de un test; falla lanzando un error con `actual` y `expected` | `assert.equal(countLinks("[[]]"), 0)` |
| Mutante | Copia del código con un error metido a propósito para ver si los tests lo detectan | `folder: domain` que deja pasar `domain-old/` |
| Linter | Programa que revisa el código sin ejecutarlo contra una lista de reglas | `pnpm lint` |
| `eslint-plugin-obsidianmd` | Reglas de ESLint del equipo de Obsidian, las de la revisión de plugins | `obsidianmd/validate-manifest` |
| Versionado semántico | `MAYOR.MENOR.PARCHE`: qué número sube dice si el cambio arregla, añade o rompe | `0.1.1` → `0.2.0` |
| `minAppVersion` | Versión de Obsidian más antigua con la que funciona el plugin | `"minAppVersion": "1.15.0"` |
| `versions.json` | Mapa de versión del plugin a `minAppVersion` que Obsidian consulta si la app es antigua | `{ "1.0.0": "1.15.0" }` |
| Etiqueta anotada | Nombre fijo para un commit, con autor, fecha y mensaje | `git tag -a 1.0.0 -m "vault-companion 1.0.0"` |
| Integración continua (CI) | Comprobaciones automáticas en un clon limpio con cada push | job `check`: install, lint, test, build |
| `needs` | Hace que un job espere a que otro termine bien | `release` con `needs: check` |
| Release de GitHub | Versión publicada de un repositorio, con archivos adjuntos; Obsidian descarga de ella el plugin | `gh release create 1.0.0 main.js manifest.json` |
| BRAT | Plugin de la comunidad que instala y actualiza plugins en pruebas directamente desde GitHub | Probar `vault-companion` antes de enviarlo |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Recursos — web](../4-recursos/webgrafia/README.md) | [Semana 20 — Proyecto integrador](../../week-20-proyecto_integrador/README.md) → |

[↑ Semana 19](../README.md)
