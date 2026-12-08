# Laboratorio de referencia de bc-obsidian: mismo stack para todos los
# estudiantes, para el autograding y para CI. Obsidian corre en tu equipo;
# aqui viven las herramientas que leen y validan el vault.
FROM ubuntu:24.04

ENV DEBIAN_FRONTEND=noninteractive \
    LANG=C.UTF-8 \
    LC_ALL=C.UTF-8 \
    BC_OBSIDIAN_LAB=1 \
    UV_PYTHON_DOWNLOADS=never \
    UV_LINK_MODE=copy \
    PATH=/usr/lib/postgresql/16/bin:$PATH

# PostgreSQL 16 de Ubuntu 24.04 (semana 15): servidor del servicio "db" y bases
# de usar y tirar del autograding (scripts/postgres.sh). Sin el cluster que
# crea el paquete por defecto: los datos van donde dice el script.
RUN mkdir -p /etc/postgresql-common \
 && echo 'create_main_cluster = false' > /etc/postgresql-common/createcluster.conf \
 && apt-get update \
 && apt-get install -y --no-install-recommends \
      bash jq git tree ca-certificates curl less python3 xz-utils libatomic1 postgresql-16 \
 && rm -rf /var/lib/apt/lists/*

# Python solo con uv. Version fijada en docs/stack-versions.md.
COPY --from=ghcr.io/astral-sh/uv:0.13.9 /uv /uvx /usr/local/bin/

# Node y pnpm (semana 14, Quartz): versiones fijadas en docs/stack-versions.md,
# con SHA-256 por arquitectura. Sin ellos la imagen no se construye (no se
# instala nada sin comprobar el hash). Node nunca con npm: pnpm es el gestor.
ARG TARGETARCH
RUN set -eu; \
    case "$TARGETARCH" in \
      amd64) node_arch=x64;   node_sha=4f2b175a6d53a5c617a80dba2676238a0688cef28c6da4eba35c7d844e66fcfb; \
             pnpm_arch=x64;   pnpm_sha=88e5266ab5f1eef45e9fc9dc803f4d53e6d6cc337604f008e1b1c38bf726f8f7 ;; \
      arm64) node_arch=arm64; node_sha=6e51a2ada00f0011cc266f65d98922b403d7ad88f809ca2aa615a5fe1ce6e86c; \
             pnpm_arch=arm64; pnpm_sha=9aa42310dfeca6153a22a57211f6ad08f33be3c0b1b86356b11da3c1de1b44ee ;; \
      *) echo "arquitectura no soportada: $TARGETARCH" >&2; exit 1 ;; \
    esac; \
    curl -fsSL -o /tmp/node.tar.xz "https://nodejs.org/dist/v24.22.3/node-v24.22.3-linux-$node_arch.tar.xz"; \
    echo "$node_sha  /tmp/node.tar.xz" | sha256sum -c -; \
    tar -xJf /tmp/node.tar.xz -C /usr/local --strip-components=1 --exclude='*/CHANGELOG.md' --exclude='*/README.md' --exclude='*/LICENSE'; \
    curl -fsSL -o /tmp/pnpm.tar.gz "https://github.com/pnpm/pnpm/releases/download/v11.28.12/pnpm-linux-$pnpm_arch.tar.gz"; \
    echo "$pnpm_sha  /tmp/pnpm.tar.gz" | sha256sum -c -; \
    mkdir -p /opt/pnpm && tar -xzf /tmp/pnpm.tar.gz -C /opt/pnpm; \
    ln -s /opt/pnpm/pnpm /usr/local/bin/pnpm; \
    rm /tmp/node.tar.xz /tmp/pnpm.tar.gz

# ubuntu:24.04 ya trae el usuario "ubuntu" con UID 1000: se renombra para que
# los archivos creados en el volumen sean del estudiante en el host.
RUN usermod -l alumno -d /home/alumno -m ubuntu && groupmod -n alumno ubuntu

# Entorno del checker instalado en la imagen: el autograding no descarga nada
# al correr y no deja un .venv dentro del repositorio montado.
# UV_PROJECT_ENVIRONMENT solo para vaultcheck: global, haria que el uv sync de
# cualquier otro proyecto (la API de la semana 15) pisara este entorno.
COPY scripts/vaultcheck/pyproject.toml scripts/vaultcheck/uv.lock /opt/src/vaultcheck/
RUN UV_PROJECT_ENVIRONMENT=/opt/vaultcheck uv sync --frozen --no-install-project --project /opt/src/vaultcheck \
 && chown -R alumno:alumno /opt/vaultcheck

# vaultcheck como comando del laboratorio: los labs lo usan igual que el autograding.
RUN printf '#!/usr/bin/env bash\nexport UV_PROJECT_ENVIRONMENT=/opt/vaultcheck\nexec uv run --quiet --frozen --project /bc-obsidian/scripts/vaultcheck python /bc-obsidian/scripts/vaultcheck/vaultcheck.py "$@"\n' > /usr/local/bin/vaultcheck \
 && chmod +x /usr/local/bin/vaultcheck

# Regla de la semana 14: pnpm solo instala paquetes con 7 días o más de publicados.
RUN mkdir -p /home/alumno/.config/pnpm \
 && printf 'minimumReleaseAge: 10080\n' > /home/alumno/.config/pnpm/config.yaml \
 && chown -R alumno:alumno /home/alumno/.config

# Datos del servicio "db" (volumen con nombre): el volumen hereda este dueño al crearse.
RUN mkdir -p /var/lib/bc-postgres && chown alumno:alumno /var/lib/bc-postgres

# Cache de uv en el repositorio (trabajo/ esta ignorado): sin ella cada
# "docker compose run" vuelve a descargar las dependencias de la API.
ENV UV_CACHE_DIR=/bc-obsidian/trabajo/uv-cache

USER alumno
WORKDIR /bc-obsidian

CMD ["bash", "-l"]
