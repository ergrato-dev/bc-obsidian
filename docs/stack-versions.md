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

Herramientas que entran en semanas posteriores (se fijan al escribir esas semanas, con la misma regla): Node.js y **pnpm** (nunca npm) para Quartz y el desarrollo de plugins; CouchDB para Self-hosted LiveSync; **PostgreSQL** (nunca MySQL) y FastAPI con uv para la integración de la semana 15.

## Hashes de los community plugins

`scripts/instalar-plugin.sh` descarga estos archivos de la release de GitHub y no instala nada si un SHA-256 no coincide.

| Plugin | Archivo | SHA-256 |
|---|---|---|
| dataview 0.5.68 | `main.js` | `794e9eaede73920bb8d54b0eda4f5de2182d698cc638774500f24f14bcd4da0b` |
| dataview 0.5.68 | `manifest.json` | `9235db47112da81b85591c79ecb9ae2574e5e72207056e976472f90616286185` |
| dataview 0.5.68 | `styles.css` | `3306dd9032e00f989ba7233a37fd255bc4d3f4340cee661762e952f3f6aa1de9` |

Para fijar otra versión: descarga sus tres archivos, calcula los hashes con `sha256sum` y actualiza esta tabla y el script a la vez.

## Comprobar la fecha de una versión

```bash
# Obsidian
gh api repos/obsidianmd/obsidian-releases/releases --jq '.[] | "\(.tag_name) \(.published_at)"' | head
# uv
gh api repos/astral-sh/uv/releases --jq '.[] | "\(.tag_name) \(.published_at)"' | head
# Community plugins de Obsidian
gh api repos/blacksmithgu/obsidian-dataview/releases --jq '.[] | "\(.tag_name) \(.published_at)"' | head
# Paquetes de PyPI
curl -s https://pypi.org/pypi/pyyaml/json | jq -r '.releases | to_entries[] | "\(.key) \(.value[0].upload_time)"' | tail
```
