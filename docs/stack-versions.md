# Versiones del stack

Versiones fijadas para todo el bootcamp. Cada una tiene **7 días o más** desde su publicación y **no es la última** disponible al fijarla (riesgo de paquetes comprometidos que se publican y se retiran en pocos días). No uses otras sin actualizar este archivo.

| Herramienta | Versión | Dónde | Notas |
|---|---|---|---|
| Obsidian (instalador de escritorio) | **1.15.0** (2026-11-02) | Tu equipo | Mínimo soportado. Obsidian se actualiza solo dentro de la rama 1.15; no instales versiones *Catalyst* (beta) |
| Ubuntu | **24.04 LTS** | Laboratorio Docker, WSL2 | Imagen base `ubuntu:24.04` |
| Docker Engine / Compose | 27+ / v2 | Tu equipo | Docker Desktop u OrbStack en macOS |
| uv | **0.13.9** (2026-11-17) | Laboratorio, tu equipo | Python **siempre** con uv. **Nunca pip** ni `requirements.txt` |
| Python | 3.12 (el de Ubuntu 24.04) | Laboratorio | Lo usa uv; no se descarga otro |
| PyYAML | **6.0.3** (2025-09-25) | `scripts/vaultcheck` | Lee el frontmatter de las notas |
| jq | 1.7 (Ubuntu 24.04) | Laboratorio | Lee `.obsidian/*.json` y `*.canvas` |
| git | 2.43 (Ubuntu 24.04) | Laboratorio, tu equipo | |
| Dataview (community plugin) | **0.5.68** (2025-03-15) | Vault, desde la semana 09 | La última es 0.5.70. Se instala con `scripts/instalar-plugin.sh`, que comprueba los hashes de abajo |
| Templater (community plugin, id `templater-obsidian`) | **2.26.0** (2026-10-11) | Vault, desde la semana 10 | La última es 2.27.0. Mismo script e igual comprobación de hashes |
| Tasks (community plugin, id `obsidian-tasks-plugin`) | **8.6.0** (2026-10-16) | Vault, desde la semana 11 | La última es 8.7.0. Mismo script e igual comprobación de hashes |
| QuickAdd (community plugin, id `quickadd`) | **2.33.3** (2026-11-17) | Vault, desde la semana 11 | La última es 2.34.1. Mismo script e igual comprobación de hashes |
| Self-hosted LiveSync (community plugin, id `obsidian-livesync`) | **1.0.50** (2026-11-12) | Vault, desde la semana 13 | La última es 1.0.54. Mismo script e igual comprobación de hashes |
| Node.js | **24.22.3** (2026-11-10, LTS Krypton) | Laboratorio (semana 14), flujo de GitHub Actions | La última de la rama 24 es 24.23.0. La imagen comprueba el SHA-256 del tarball (x64 y arm64). Quartz pide 22.22 o superior |
| pnpm | **11.28.12** (2026-11-13) | Laboratorio (semana 14), flujo de GitHub Actions | La última es 12.28.0. Binario de la release de GitHub con SHA-256 comprobado. `minimumReleaseAge: 10080` en `~/.config/pnpm/config.yaml` del laboratorio |
| Quartz | **5.3.1** (2026-11-27, commit `5a740b3ae06569c5d67a911fcd58cb1353db8110`) | `scripts/quartz.sh`, semana 14 | La última es 5.5.0. El script comprueba el commit; las dependencias salen de `lab/quartz/pnpm-lock.yaml` (con `pnpm-workspace.yaml`) y se instalan con `--frozen-lockfile` |
| actions/checkout | **v6.1.0** (2026-07-20) | `.github/workflows/publish.yml`, semana 14 | La última es v7.0.1 |
| actions/setup-node | **v7.1.0** (2026-10-08) | Ídem | La última es v7.2.0 |
| pnpm/action-setup | **v6.1.0** (2026-09-05) | Ídem | La última es v6.1.1 |
| actions/upload-pages-artifact | **v4.0.0** (2025-08-14) | Ídem | La última es v5.0.0 |
| actions/deploy-pages | **v5.0.0** (2026-03-25) | Ídem | La última es v5.0.1 |
| CouchDB | **3.5.2** (imagen `couchdb:3.5.2`, 2026-10-06) | Laboratorio, servicio `couchdb` (perfil `sync`), semana 13 | La última es 3.5.3. Se construye desde `lab/couchdb/Dockerfile`, que añade `livesync.ini` |

| Local REST API with MCP (community plugin, id `obsidian-local-rest-api`) | **5.5.2** (2026-10-17) | Labs de la semana 15 | La última es 5.6.0. Mismo script e igual comprobación de hashes. Pide Obsidian 1.13.1 o superior y solo funciona en escritorio |
| obsidian (paquete de tipos de la API) | **1.14.4** (2026-10-08) | `devDependencies` del plugin, semana 16 | La última es 1.16.0 (menos de 7 días). Solo trae `obsidian.d.ts`: el código lo pone la app. Trae `moment` y pide `@codemirror/state` 6.7.6 y `@codemirror/view` 6.43.13 |
| @codemirror/state | **6.7.6** (2026-09-22) | `devDependencies` del plugin, semana 18 | Es la última publicada: excepción a la regla, porque `obsidian` 1.14.4 la declara como peer dependency exacta y ya estaba en el lockfile desde la semana 16. Solo tipos: en ejecución, Obsidian pone su copia |
| @codemirror/view | **6.43.13** (2026-09-22) | Ídem | La última es 6.44.2. Misma versión exacta que pide `obsidian` 1.14.4 |
| TypeScript | **5.9.3** (2025-09-30) | Ídem, y lab 01 de la semana 16 | La última es 7.0.2. No se usa la 6.x: con `esModuleInterop` siempre activo, `moment()` de `obsidian.d.ts` deja de ser invocable (`TS2349`) |
| ESLint | **10.15.0** (2026-11-13) | `devDependencies` del plugin, semana 19 | La última es 10.16.0. `pnpm` avisa de peers sin cumplir: tres paquetes que trae `eslint-plugin-obsidianmd` aún no declaran ESLint 10; el lint funciona (lo documenta el propio plugin). La 9.39.5 está marcada como obsoleta |
| eslint-plugin-obsidianmd | **0.5.1** (2026-11-06) | Ídem | La última es 0.6.0. Reglas de la revisión de plugins de Obsidian; su configuración `recommended` incluye ESLint y typescript-eslint |
| typescript-eslint | **8.73.0** (2026-11-16) | Ídem | La última es 8.75.0 |
| @types/node | **24.19.2** (2026-10-09) | Ídem (tipos de `node:test` y `node:assert`) | Rama 24, la de Node del laboratorio; la última de esa rama es 24.19.4 y la última en general, 26.6.11 |
| esbuild | **0.28.1** (2026-06-11) | Ídem | La última es 0.28.2. Su script de instalación se ignora con `allowBuilds: esbuild: false` en `pnpm-workspace.yaml` |
| PostgreSQL | 16 (Ubuntu 24.04, paquete `postgresql-16`) | Laboratorio: `scripts/postgres.sh` y servicio `db` (perfil `api`), semana 15 | Como jq y git, sigue las actualizaciones de seguridad de Ubuntu 24.04 |
| FastAPI | **0.165.0** | `api/pyproject.toml` del proyecto, semana 15 | La última es 0.165.2 |
| uvicorn | **0.55.0** | Ídem | La última es 0.56.0 |
| psycopg[binary] | **3.3.9** | Ídem | La última es 3.3.10 |
| PyYAML | **6.0.3** | Ídem (y `vaultcheck`) | |
| pytest | **9.1.1** | Ídem, grupo `dev` | La última es 9.2.0 |
| httpx | **0.28.1** | Ídem, grupo `dev` (lo usa `TestClient`) | La última es 0.29.0 |

En `api/pyproject.toml`, `[tool.uv] exclude-newer = "2026-12-01T00:00:00Z"` impide que uv elija para las dependencias indirectas versiones publicadas después de esa fecha; `uv.lock` las fija con su hash.

Las dependencias del plugin (`.obsidian/plugins/vault-companion/package.json`, semana 16) se instalan con pnpm y su lockfile; el laboratorio aplica `minimumReleaseAge`.

## Hashes de los community plugins

`scripts/instalar-plugin.sh` descarga estos archivos de la release de GitHub y no instala nada si un SHA-256 no coincide.

| Plugin | Archivo | SHA-256 |
|---|---|---|
| dataview 0.5.68 | `main.js` | `794e9eaede73920bb8d54b0eda4f5de2182d698cc638774500f24f14bcd4da0b` |
| dataview 0.5.68 | `manifest.json` | `9235db47112da81b85591c79ecb9ae2574e5e72207056e976472f90616286185` |
| dataview 0.5.68 | `styles.css` | `3306dd9032e00f989ba7233a37fd255bc4d3f4340cee661762e952f3f6aa1de9` |
| templater-obsidian 2.26.0 | `main.js` | `0acd45cfdb3a7337e2bef511699bc1f819dc64645ad3480df33579d42d2dcbaa` |
| templater-obsidian 2.26.0 | `manifest.json` | `91c9fa8510082fffa0b3d022aac4986e3b392295b1126e847ead7ed7289169b8` |
| templater-obsidian 2.26.0 | `styles.css` | `67a6dd2d1d6dedca1287c334ca884ec4196433f71ca47388a0bd3eac14cf8b5f` |
| obsidian-tasks-plugin 8.6.0 | `main.js` | `500f8106d05ddb483bbfec135cac7948022bf6ba7386d1851b28f4d087866e8f` |
| obsidian-tasks-plugin 8.6.0 | `manifest.json` | `2efc88df9e973247360d486b420791c266c8824516919303b948d0192e159127` |
| obsidian-tasks-plugin 8.6.0 | `styles.css` | `d70d8ebd41fc23bfd5d59873b1a93ed9554b154546a3e637bd4e042e62d1cf23` |
| quickadd 2.33.3 | `main.js` | `4bd82a3b4c1016383e322c2a0f7d012956125101cb74ac71db22802bb43c2567` |
| quickadd 2.33.3 | `manifest.json` | `c045df3bf9601eef8a8f84335f65cd5c424cecee61ac3b3819f994a9a3aece6c` |
| quickadd 2.33.3 | `styles.css` | `349a2972e2e274fbe6293a4479200114c5057a148c8f3edf3716d437ff89d39e` |
| obsidian-livesync 1.0.50 | `main.js` | `f1e22262d10adf2bfee42edba5853afc427ae4f393115e17d58f909413b22d27` |
| obsidian-livesync 1.0.50 | `manifest.json` | `00010e7ccf600208b0089b565c4808abc718a99895b3172c2058d22af447ac2e` |
| obsidian-livesync 1.0.50 | `styles.css` | `b6af9d214c08f00583eb3fe35a291bed19a88c9ce4ef9e778c2df0afb3f3ab7d` |
| obsidian-local-rest-api 5.5.2 | `main.js` | `90494b6444c5fede5d12f97346aab839265b5c7a09520fe87b4efc22360b6cd8` |
| obsidian-local-rest-api 5.5.2 | `manifest.json` | `2ce46dfa1ee9b6150dd8dd0dbcc68636ee15d5433f9a3fa24e9b6cc8446ebe25` |
| obsidian-local-rest-api 5.5.2 | `styles.css` | `19956deaf4d14142381f81fdf92cae8241fd0aa08a1a3a5464b0d007bae1924d` |

## Quartz: lockfile y commit

Quartz no se instala por hashes de archivos sino por **commit** y **lockfile**: `scripts/quartz.sh` y el flujo de GitHub Actions comprueban que la etiqueta `v5.3.1` apunta al commit de la tabla de arriba y copian `lab/quartz/pnpm-lock.yaml` y `pnpm-workspace.yaml` antes de `pnpm install --frozen-lockfile`. Para cambiar de versión: comprueba su fecha, genera el lockfile con `pnpm install` (con `minimumReleaseAge` activo), copia el resultado a `lab/quartz/` y actualiza `quartz.sh`, el flujo del proyecto y esta tabla a la vez.

Para fijar otra versión de un community plugin: descarga sus tres archivos, calcula los hashes con `sha256sum` y actualiza esta tabla y el script a la vez.

## Comprobar la fecha de una versión

```bash
# Obsidian
gh api repos/obsidianmd/obsidian-releases/releases --jq '.[] | "\(.tag_name) \(.published_at)"' | head
# uv
gh api repos/astral-sh/uv/releases --jq '.[] | "\(.tag_name) \(.published_at)"' | head
# Community plugins de Obsidian
gh api repos/SilentVoid13/Templater/releases --jq '.[] | "\(.tag_name) \(.published_at)"' | head
gh api repos/blacksmithgu/obsidian-dataview/releases --jq '.[] | "\(.tag_name) \(.published_at)"' | head
gh api repos/obsidian-tasks-group/obsidian-tasks/releases --jq '.[] | "\(.tag_name) \(.published_at)"' | head
gh api repos/chhoumann/quickadd/releases --jq '.[] | "\(.tag_name) \(.published_at)"' | head
gh api repos/vrtmrz/obsidian-livesync/releases --jq '.[] | "\(.tag_name) \(.published_at)"' | head
# Imagen de CouchDB (Docker Hub)
curl -s 'https://hub.docker.com/v2/repositories/library/couchdb/tags?page_size=20&ordering=last_updated' | jq -r '.results[] | "\(.name) \(.last_updated)"'
# Paquetes de PyPI
curl -s https://pypi.org/pypi/pyyaml/json | jq -r '.releases | to_entries[] | "\(.key) \(.value[0].upload_time)"' | tail
```
