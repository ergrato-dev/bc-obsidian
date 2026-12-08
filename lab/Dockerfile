# Laboratorio de referencia de bc-obsidian: mismo stack para todos los
# estudiantes, para el autograding y para CI. Obsidian corre en tu equipo;
# aqui viven las herramientas que leen y validan el vault.
FROM ubuntu:24.04

ENV DEBIAN_FRONTEND=noninteractive \
    LANG=C.UTF-8 \
    LC_ALL=C.UTF-8 \
    BC_OBSIDIAN_LAB=1 \
    UV_PYTHON_DOWNLOADS=never \
    UV_PROJECT_ENVIRONMENT=/opt/vaultcheck

RUN apt-get update \
 && apt-get install -y --no-install-recommends \
      bash jq git tree ca-certificates curl less python3 \
 && rm -rf /var/lib/apt/lists/*

# Python solo con uv. Version fijada en docs/stack-versions.md.
COPY --from=ghcr.io/astral-sh/uv:0.13.9 /uv /uvx /usr/local/bin/

# ubuntu:24.04 ya trae el usuario "ubuntu" con UID 1000: se renombra para que
# los archivos creados en el volumen sean del estudiante en el host.
RUN usermod -l alumno -d /home/alumno -m ubuntu && groupmod -n alumno ubuntu

# Entorno del checker instalado en la imagen: el autograding no descarga nada
# al correr y no deja un .venv dentro del repositorio montado.
COPY scripts/vaultcheck/pyproject.toml scripts/vaultcheck/uv.lock /opt/src/vaultcheck/
RUN uv sync --frozen --no-install-project --project /opt/src/vaultcheck \
 && chown -R alumno:alumno /opt/vaultcheck

# vaultcheck como comando del laboratorio: los labs lo usan igual que el autograding.
RUN printf '#!/usr/bin/env bash\nexec uv run --quiet --frozen --project /bc-obsidian/scripts/vaultcheck python /bc-obsidian/scripts/vaultcheck/vaultcheck.py "$@"\n' > /usr/local/bin/vaultcheck \
 && chmod +x /usr/local/bin/vaultcheck

USER alumno
WORKDIR /bc-obsidian

CMD ["bash", "-l"]
