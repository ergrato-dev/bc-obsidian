#!/usr/bin/env bash
#
# postgres.sh — PostgreSQL 16 del laboratorio (semana 15).
#
# Uso: ./scripts/postgres.sh serve   servidor del servicio "db" de compose.yaml
#                                     (datos en el volumen /var/lib/bc-postgres)
#      ./scripts/postgres.sh temp    servidor de usar y tirar en /tmp: crea una
#                                     base vacía e imprime su URL de conexión
#
# serve crea al primer arranque el usuario y la base "vault", con la contraseña
# de POSTGRES_PASSWORD. temp es para el autograding y las pruebas: solo escucha
# en un socket local, sin contraseña, y muere con el contenedor.

set -euo pipefail

case "${1:-}" in
  serve)
    D=/var/lib/bc-postgres/16
    if [[ ! -s $D/PG_VERSION ]]; then
      initdb -D "$D" -U vault --auth-local=trust --auth-host=scram-sha-256 \
        --pwfile=<(printf '%s\n' "${POSTGRES_PASSWORD:?falta POSTGRES_PASSWORD}") >/dev/null
      # Escucha en la red interna de compose; compose.yaml decide qué ve tu equipo.
      echo "listen_addresses = '*'" >>"$D/postgresql.conf"
      echo "host all all all scram-sha-256" >>"$D/pg_hba.conf"
      pg_ctl -D "$D" -o "-c listen_addresses='' -k /tmp" -w start >/dev/null
      createdb -h /tmp -U vault vault
      pg_ctl -D "$D" -w stop >/dev/null
      echo "PostgreSQL inicializado: usuario y base vault"
    fi
    exec postgres -D "$D" -k /tmp
    ;;
  temp)
    D=/tmp/pg-temp
    # Un servidor por contenedor: los checks lo comparten, cada uno con su base.
    if ! pg_ctl -D "$D" status >/dev/null 2>&1; then
      rm -rf "$D"
      initdb -D "$D" -U "$(id -un)" --auth=trust >/dev/null
      pg_ctl -D "$D" -o "-c listen_addresses='' -k $D" -l "$D/server.log" -w start >/dev/null
    fi
    db="t_$(date +%s%N)"
    createdb -h "$D" "$db"
    echo "postgresql:///$db?host=$D"
    ;;
  *)
    sed -n '3,12p' "${BASH_SOURCE[0]}" | sed 's|^# \?||'
    exit 2
    ;;
esac
