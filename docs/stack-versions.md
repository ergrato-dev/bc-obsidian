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

Herramientas que entran en semanas posteriores (se fijan al escribir esas semanas, con la misma regla): Node.js y **pnpm** (nunca npm) para Quartz y el desarrollo de plugins; CouchDB para Self-hosted LiveSync; **PostgreSQL** (nunca MySQL) y FastAPI con uv para la integración de la semana 15.

## Comprobar la fecha de una versión

```bash
# Obsidian
gh api repos/obsidianmd/obsidian-releases/releases --jq '.[] | "\(.tag_name) \(.published_at)"' | head
# uv
gh api repos/astral-sh/uv/releases --jq '.[] | "\(.tag_name) \(.published_at)"' | head
# Paquetes de PyPI
curl -s https://pypi.org/pypi/pyyaml/json | jq -r '.releases | to_entries[] | "\(.key) \(.value[0].upload_time)"' | tail
```
