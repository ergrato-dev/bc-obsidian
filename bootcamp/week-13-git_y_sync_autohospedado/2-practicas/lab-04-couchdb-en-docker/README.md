# Lab 04 — Tu propio CouchDB

⏱ Duración estimada: ~90 min

## Objetivo

Levantar CouchDB en Docker, hablarle con `curl` (es una API HTTP), crear una base, escribir y leer documentos, provocar un conflicto de revisiones entre dos bases y resolverlo. Es el servidor que usará LiveSync en el lab 05: aquí aprendes a leerlo sin el plugin.

## Contexto

- Qué es CouchDB, las revisiones y los conflictos: [teoría 03](../../1-teoria/03-sync-autohospedado-con-couchdb.md).
- El servicio `couchdb` está en el `compose.yaml` de la raíz, detrás del perfil `sync` (no arranca con los demás labs). Su imagen sale de `lab/couchdb/Dockerfile` y copia `lab/couchdb/livesync.ini` con los ajustes que necesita LiveSync. Abre ese archivo y lee los comentarios.
- Este lab no tiene `starter/`: no hay vault, solo servidor.
- Las credenciales por defecto son `admin` y `lab-clave-local`. Solo valen porque el servidor escucha en `127.0.0.1` (tu equipo, no la red). En un servidor real **nunca** dejarías una clave así (reto extra).

## Instrucciones

0. Necesitas **dos terminales**. La primera es la **terminal de tu equipo** (WSL en Windows, Terminal en macOS o Linux), en la raíz del repositorio. La segunda es la del laboratorio (paso 2).

1. **Arranca el servidor** desde la terminal de tu equipo, en la raíz del repositorio:
   ```bash
   docker compose --profile sync up -d --build couchdb
   ```
   La primera vez construye la imagen (unos segundos). Las últimas líneas:
   ```text
    Container bc-obsidian-couchdb-1 Starting
    Container bc-obsidian-couchdb-1 Started
   ```
   Comprueba que está en marcha (espera unos 10 segundos si es la primera vez):
   ```bash
   docker compose --profile sync ps --format 'table {{.Service}}\t{{.Status}}\t{{.Ports}}'
   ```
   Algo como:
   ```text
   SERVICE   STATUS          PORTS
   couchdb   Up 10 seconds   4369/tcp, 9100/tcp, 127.0.0.1:5984->5984/tcp
   ```
   `127.0.0.1:5984` es lo importante: solo tu equipo puede llamar.

2. **Abre la terminal del laboratorio** (otra terminal, en la raíz del repositorio):
   ```bash
   docker compose run --rm lab
   ```
   El laboratorio y CouchDB comparten red: desde dentro, el servidor se llama `couchdb`. Define dos variables para no repetir:
   ```bash
   U=http://couchdb:5984
   A="-u admin:lab-clave-local"
   ```
   (sin salida)

3. **Sin usuario, no entras.**
   ```bash
   curl -s $U/_up
   echo
   curl -s $A $U/_up
   echo
   ```
   Salida:
   ```text
   {"error":"unauthorized","reason":"Authentication required."}
   {"seeds":{},"status":"ok"}
   ```
   Esa primera respuesta es `require_valid_user = true` de `livesync.ini` trabajando. Una API de bases de datos sin él es una invitación.

4. **Bases que ya hay:**
   ```bash
   curl -s $A $U/_all_dbs
   echo
   ```
   Salida:
   ```text
   ["_replicator","_users"]
   ```
   Son las dos bases de sistema que CouchDB crea porque `single_node = true`. Sin esa línea, no existirían y nada funcionaría.

5. **Crea una base.** En CouchDB, una base guarda los documentos de un vault:
   ```bash
   curl -s $A -X PUT $U/vault-a
   echo
   curl -s $A -X PUT $U/vault-a
   echo
   ```
   Salida:
   ```text
   {"ok":true}
   {"error":"file_exists","reason":"The database could not be created, the file already exists."}
   ```

6. **Un documento y su revisión.** Guarda una «nota» como documento:
   ```bash
   curl -s $A -X PUT $U/vault-a/saturno -H 'Content-Type: application/json' -d '{"texto":"Planeta con anillos"}'
   echo
   ```
   Algo como (la huella cambia):
   ```text
   {"ok":true,"id":"saturno","rev":"1-eee49651474f74940d4b7d93a75aad72"}
   ```
   `rev` empieza por `1-`: es la primera versión. Léela y luego intenta sobrescribirla **sin decir sobre qué versión**:
   ```bash
   curl -s $A $U/vault-a/saturno
   echo
   curl -s $A -X PUT $U/vault-a/saturno -H 'Content-Type: application/json' -d '{"texto":"cambio"}'
   echo
   ```
   Salida (la primera cambia de huella):
   ```text
   {"_id":"saturno","_rev":"1-eee49651474f74940d4b7d93a75aad72","texto":"Planeta con anillos"}
   {"error":"conflict","reason":"Document update conflict."}
   ```
   CouchDB se niega a pisar un documento si no le dices qué versión creías estar cambiando: es lo que evita que un dispositivo con datos viejos borre los nuevos. Hazlo bien con `?rev=`:
   ```bash
   REV=$(curl -s $A $U/vault-a/saturno | jq -r ._rev)
   curl -s $A -X PUT "$U/vault-a/saturno?rev=$REV" -H 'Content-Type: application/json' -d '{"texto":"cambio"}'
   echo
   ```
   Algo como:
   ```text
   {"ok":true,"id":"saturno","rev":"2-22d35cafcee3f0d7b475523c334a450a"}
   ```
   Ahora empieza por `2-`.

7. **Mira el servidor con el navegador.** Esto es el **navegador** de tu equipo: abre `http://localhost:5984/_utils` (**Fauxton**, el panel de CouchDB). Entra con usuario `admin` y contraseña `lab-clave-local`, abre la base **vault-a** y el documento **saturno**. Algo como: ves `_id`, `_rev` y `texto`, el mismo JSON que devolvió `curl`. Comprueba en el menú izquierdo que hay un icono de **Databases**: ahí aparece `vault-a`.

8. **Dos «dispositivos» y la replicación.** Crea la segunda base y copia la primera dentro. La replicación se lo pides al servidor con las URL **completas** (si usas solo el nombre de la base, intenta conectar con un servidor llamado `any` y falla):
   ```bash
   curl -s $A -X PUT $U/vault-b
   echo
   curl -s $A -X POST $U/_replicate -H 'Content-Type: application/json' \
     -d '{"source":"http://admin:lab-clave-local@couchdb:5984/vault-a","target":"http://admin:lab-clave-local@couchdb:5984/vault-b"}' \
     | jq -c '{ok,docs_written:.history[0].docs_written}'
   ```
   Salida:
   ```text
   {"ok":true}
   {"ok":true,"docs_written":1}
   ```
   Comprueba que el documento llegó, con su misma revisión:
   ```bash
   curl -s $A $U/vault-b/saturno
   echo
   ```
   Algo como: `{"_id":"saturno","_rev":"2-22d35cafcee3f0d7b475523c334a450a","texto":"cambio"}`.

9. **Un conflicto de verdad.** Edita el mismo documento **en las dos bases a la vez**, partiendo de la misma revisión:
   ```bash
   RA=$(curl -s $A $U/vault-a/saturno | jq -r ._rev)
   curl -s $A -X PUT "$U/vault-a/saturno?rev=$RA" -H 'Content-Type: application/json' -d '{"texto":"version del movil"}'
   echo
   curl -s $A -X PUT "$U/vault-b/saturno?rev=$RA" -H 'Content-Type: application/json' -d '{"texto":"version del portatil"}'
   echo
   ```
   Algo como (las dos tienen **la misma generación** y huellas distintas):
   ```text
   {"ok":true,"id":"saturno","rev":"3-c59dcafb47c8646a6b8e5c4a0c2fd3f7"}
   {"ok":true,"id":"saturno","rev":"3-98b52550814f2aff8a344b31c4176ce3"}
   ```
   Replica de nuevo de a hacia b y pregunta por los conflictos:
   ```bash
   curl -s $A -X POST $U/_replicate -H 'Content-Type: application/json' \
     -d '{"source":"http://admin:lab-clave-local@couchdb:5984/vault-a","target":"http://admin:lab-clave-local@couchdb:5984/vault-b"}' | jq -c '{ok}'
   curl -s $A "$U/vault-b/saturno?conflicts=true" | jq -c .
   ```
   Salida (las huellas pueden diferir, y la ganadora también):
   ```text
   {"ok":true}
   {"_id":"saturno","_rev":"3-c59dcafb47c8646a6b8e5c4a0c2fd3f7","texto":"version del movil","_conflicts":["3-98b52550814f2aff8a344b31c4176ce3"]}
   ```
   CouchDB **no perdió ninguna de las dos versiones**: eligió una ganadora de forma determinista (la misma en todas las bases) y dejó la otra en `_conflicts`. Nadie recibió un error: el conflicto existe hasta que alguien lo resuelve.

10. **Resolverlo.** Quédate con la ganadora y borra la rama perdedora:
    ```bash
    LOSER=$(curl -s $A "$U/vault-b/saturno?conflicts=true" | jq -r '._conflicts[0]')
    curl -s $A -X DELETE "$U/vault-b/saturno?rev=$LOSER"
    echo
    curl -s $A "$U/vault-b/saturno?conflicts=true" | jq -c .
    ```
    Salida de la segunda orden (sin `_conflicts`):
    ```text
    {"_id":"saturno","_rev":"3-c59dcafb47c8646a6b8e5c4a0c2fd3f7","texto":"version del movil"}
    ```
    Si lo que querías era conservar la otra versión, habrías escrito su contenido como la revisión nueva antes de borrar. LiveSync automatiza lo fácil de esto y te avisa de lo difícil.

11. **El CORS que necesita Obsidian.** Pregunta como lo haría Obsidian (un origen `app://obsidian.md`) y como lo haría `curl` sin origen:
    ```bash
    curl -s -I $A -H 'Origin: app://obsidian.md' $U/ | grep -i 'access-control-allow'
    curl -s -I $A $U/ | grep -ci 'access-control'
    ```
    Salida:
    ```text
    Access-Control-Allow-Credentials: true
    Access-Control-Allow-Origin: app://obsidian.md
    0
    ```
    Con origen permitido, CouchDB contesta con las cabeceras `Access-Control-*`; sin origen, no. Estas dos líneas son lo que usarás en el lab 05 para saber si un fallo de LiveSync es de CORS.

12. **Apaga y limpia.** Sal del laboratorio (`exit`) y, en la terminal de tu equipo:
    ```bash
    docker compose --profile sync stop couchdb
    ```
    `stop` para el servidor y **conserva los datos** (viven en el volumen `couchdb-data`). Para borrar también los datos de este lab (solo tienes bases de prueba):
    ```bash
    docker compose --profile sync down -v
    ```
    `-v` borra el volumen: es irreversible. Úsalo solo cuando quieras empezar de cero.

## Criterios de éxito

- [ ] `curl $U/_up` sin credenciales devuelve `unauthorized` y con ellas `"status":"ok"` (paso 3).
- [ ] Creaste `vault-a` y `vault-b` y replicaste `saturno` de una a otra (paso 8).
- [ ] Viste un `_conflicts` en `vault-b/saturno` y lo resolviste borrando la perdedora (pasos 9 y 10).
- [ ] Sabes explicar por qué un `PUT` sin `?rev=` se rechaza y qué protege.
- [ ] Sabes explicar qué dos ajustes de `livesync.ini` viste actuar (`require_valid_user` y `[cors]`).

## Reto extra

Cambia la contraseña. En la raíz del repositorio crea un archivo `.env` (git lo ignora) con `COUCHDB_PASSWORD` y un valor aleatorio, por ejemplo con `openssl rand -hex 16`, y vuelve a arrancar con `down -v` y `up`: el `compose.yaml` lee `.env`. ¿Qué pasa si arrancas el servidor **sin** `down -v` después de cambiar la clave? (Pista: la clave de administrador queda guardada en el volumen la primera vez.)

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 03 — Remoto, dos dispositivos y un conflicto](../lab-03-remoto-y-conflictos/README.md) | [Lab 05 — LiveSync entre dos vaults](../lab-05-livesync-entre-dos-vaults/README.md) → |

[↑ Semana 13](../../README.md)
