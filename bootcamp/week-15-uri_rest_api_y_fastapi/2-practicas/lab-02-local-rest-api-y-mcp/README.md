# Lab 02 — Local REST API y MCP

⏱ Duración estimada: ~90 min

## Objetivo

Instalar el plugin **Local REST API with MCP** con versión y hash comprobados, conectarte a él con la API key y un certificado verificado, leer y editar notas con `curl` (también solo una property o un encabezado), y hablar con su servidor MCP como lo haría un agente de IA.

## Contexto

- Rutas, cabeceras, MCP y riesgos: [teoría 03](../../1-teoria/03-local-rest-api-mcp-y-agentes.md).
- Trabajas sobre el `trabajo/` del [lab 01](../lab-01-uris-y-cli/README.md), abierto en Obsidian como vault **trabajo**. Si no lo tienes, créalo con el paso 0 de ese lab.
- El plugin corre **dentro de Obsidian, en tu equipo**, y escucha solo en `127.0.0.1`. El laboratorio llega a él de dos formas:
  - **Docker Desktop** (Windows y macOS): el contenedor ve tu equipo como `host.docker.internal`.
  - **Linux con Docker Engine**: el servicio `lab-host` comparte la red de tu equipo y ve `127.0.0.1` directamente.

## Instrucciones

0. En la terminal de tu equipo, en la raíz del repositorio, entra al laboratorio según tu caso.

   Docker Desktop (Windows, macOS):
   ```bash
   docker compose run --rm lab
   ```
   Linux con Docker Engine:
   ```bash
   docker compose --profile host run --rm lab-host
   ```
   Dentro del contenedor, guarda la ruta del vault y cómo se llega a tu equipo (elige **una** de las dos líneas de `H`):
   ```bash
   V=bootcamp/week-15-uri_rest_api_y_fastapi/2-practicas/lab-01-uris-y-cli/trabajo
   H=host.docker.internal   # Docker Desktop
   H=127.0.0.1              # Linux con lab-host
   ```
   (sin salida)

1. **Instala el plugin** con la versión fijada (no con el botón **Install** de Obsidian, que baja siempre la última):
   ```bash
   ./scripts/instalar-plugin.sh obsidian-local-rest-api $V
   ```
   Salida (la última línea lleva la ruta completa de tu vault):
   ```text
   Descargando obsidian-local-rest-api 5.5.2 de github.com/coddingtonbear/obsidian-local-rest-api
   main.js: OK
   manifest.json: OK
   styles.css: OK
   Instalado en bootcamp/week-15-uri_rest_api_y_fastapi/2-practicas/lab-01-uris-y-cli/trabajo/.obsidian/plugins/obsidian-local-rest-api
   ```

2. **Actívalo.** En Obsidian: **Settings → Community plugins**. Si ves **Turn on community plugins**, púlsalo. En **Installed plugins**, activa **Local REST API with MCP** (si no aparece, pulsa el icono de recargar de esa sección). Comprueba en el laboratorio:
   ```bash
   jq -c . $V/.obsidian/community-plugins.json
   ls $V/.obsidian/plugins/obsidian-local-rest-api
   ```
   Salida:
   ```text
   ["obsidian-local-rest-api"]
   data.json  main.js  manifest.json  styles.css
   ```
   `data.json` es nuevo: al activarse, el plugin generó su API key y su certificado y los guardó ahí. **Ese archivo es un secreto**: en un vault con git va al `.gitignore`, igual que el de LiveSync en la semana 13.

3. **Revisa los ajustes.** **Settings → Local REST API with MCP**. Comprueba, sin cambiar nada:
   - **Enable non-encrypted (HTTP) server**: apagado.
   - **Binding host** (en **Advanced settings**): `127.0.0.1`.
   - **Allow access to the configuration directory**: apagado.

   Copia la **API Key** (el botón de copiar junto a ella). No la pegues en ninguna nota.

4. **Habla con el plugin sin clave.** La raíz no pide clave y dice quién eres:
   ```bash
   curl -sk --connect-to 127.0.0.1:27124:$H:27124 https://127.0.0.1:27124/ | jq '{status, authenticated, versions}'
   ```
   Salida, algo como (las versiones son las tuyas):
   ```text
   {
     "status": "OK",
     "authenticated": false,
     "versions": {
       "obsidian": "1.15.2",
       "self": "5.5.2"
     }
   }
   ```
   `-k` acepta cualquier certificado: solo lo usas en este paso y en el siguiente. `--connect-to` hace que la petición vaya a `$H` aunque la URL diga `127.0.0.1`, que es el nombre que figura en el certificado.

5. **Descarga el certificado** y úsalo para verificar todo lo demás:
   ```bash
   curl -sk --connect-to 127.0.0.1:27124:$H:27124 https://127.0.0.1:27124/obsidian-local-rest-api.crt -o /tmp/obsidian.crt
   openssl x509 -in /tmp/obsidian.crt -noout -subject -ext subjectAltName
   ```
   Salida, algo como:
   ```text
   subject=CN = Obsidian Local REST API
   X509v3 Subject Alternative Name:
       DNS:localhost, IP Address:127.0.0.1
   ```
   Lo descargaste una vez sin verificar (con `-k`) desde tu propio equipo; a partir de aquí, `curl` rechazará cualquier otro certificado.

6. **Guarda la clave** en una variable (no se ve al pegarla ni queda en el historial):
   ```bash
   read -rs KEY
   ```
   Pega la API key y pulsa **Enter**. No se muestra nada. Después define una función para no repetir opciones:
   ```bash
   o() { curl -s --cacert /tmp/obsidian.crt --connect-to 127.0.0.1:27124:$H:27124 -H "Authorization: Bearer $KEY" "$@"; }
   B=https://127.0.0.1:27124
   o $B/ | jq .authenticated
   ```
   Salida:
   ```text
   true
   ```

7. **Sin clave, 401.**
   ```bash
   curl -s --cacert /tmp/obsidian.crt --connect-to 127.0.0.1:27124:$H:27124 $B/vault/ | jq -r .message
   ```
   Salida:
   ```text
   Authorization required.  Find your API Key in the 'Local REST API with MCP' section of your Obsidian settings.
   ```

8. **Lee el vault.**
   ```bash
   o $B/vault/ | jq -r '.files[]'
   o -H 'Accept: application/vnd.olrapi.note+json' $B/vault/domain/Luna.md | jq '{frontmatter, tags, backlinks}'
   ```
   Salida, algo como (la primera lista la raíz; el orden puede variar):
   ```text
   Home.md
   attachments/
   domain/
   inbox/
   journal/
   maps/
   templates/
   {
     "frontmatter": {
       "type": "object",
       "status": "done",
       "created": "2026-10-20",
       "tags": ["topic/solar-system"]
     },
     "tags": ["topic/solar-system"],
     "backlinks": ["domain/Pléyades.md", "maps/Mapa del cielo.md"]
   }
   ```
   Los backlinks no están en ningún archivo: los calculó Obsidian. Compáralos con `vaultcheck backlinks $V Luna`, que los calcula leyendo los archivos: deben ser los mismos.

9. **Crea una nota** con `PUT`:
   ```bash
   printf -- '---\ntype: object\nstatus: draft\n---\nCúmulo abierto en Cáncer. Se ve con los [[Binoculares 10x50]].\n' |
     o -X PUT -H 'Content-Type: text/markdown' --data-binary @- "$B/vault/inbox/Pesebre.md" -w '%{http_code}\n'
   cat $V/inbox/Pesebre.md
   ```
   Salida:
   ```text
   204
   ---
   type: object
   status: draft
   ---
   Cúmulo abierto en Cáncer. Se ve con los [[Binoculares 10x50]].
   ```
   En Obsidian, la nota ya está en `inbox/` y **Binoculares 10x50** tiene un backlink más.

10. **Cambia solo una property** con `PATCH`:
    ```bash
    o -X PATCH -H 'Operation: replace' -H 'Target-Type: frontmatter' -H 'Target: status' \
      -H 'Content-Type: application/json' --data '"review"' "$B/vault/inbox/Pesebre.md" -w '%{http_code}\n'
    grep '^status' $V/inbox/Pesebre.md
    ```
    Salida:
    ```text
    200
    status: review
    ```
    El resto del archivo no cambió: `PATCH` edita una parte, no reescribe la nota.

11. **Añade bajo un encabezado.** Los encabezados anidados se escriben con `::` (`Mapa del cielo::Con telescopio`):
    ```bash
    printf -- '- [[Pesebre]], en primavera\n' |
      o -X PATCH -H 'Operation: append' -H 'Target-Type: heading' -H 'Target: Mapa del cielo::Con telescopio' \
        -H 'Content-Type: text/markdown' --data-binary @- "$B/vault/maps/Mapa%20del%20cielo.md" -w '%{http_code}\n'
    sed -n '/^## Con telescopio/,/^## /p' "$V/maps/Mapa del cielo.md"
    ```
    Salida, algo como (las líneas de antes son las del mapa):
    ```text
    200
    ## Con telescopio
    ...
    - [[Pesebre]], en primavera
    ## Para observar mejor
    ```

12. **Busca** como lo hace Obsidian:
    ```bash
    o -X POST "$B/search/simple/?query=Bortle" | jq -r '.[].filename'
    ```
    Salida, algo como: `domain/Escala de Bortle.md`, `domain/Contaminación lumínica.md` y las demás notas que mencionan Bortle, de más a menos relevante.

13. **Habla MCP.** Un agente empieza preguntando qué herramientas hay. Es una petición JSON-RPC a `/mcp/`; la revisión `2026-07-28` del protocolo no necesita sesión, pero cada petición dice su versión y su método también en cabeceras:
    ```bash
    meta='{"io.modelcontextprotocol/protocolVersion":"2026-07-28","io.modelcontextprotocol/clientInfo":{"name":"curl-lab","version":"1.0.0"},"io.modelcontextprotocol/clientCapabilities":{}}'
    o -X POST $B/mcp/ -H 'Content-Type: application/json' -H 'Accept: application/json, text/event-stream' \
      -H 'MCP-Protocol-Version: 2026-07-28' -H 'Mcp-Method: tools/list' \
      --data "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"tools/list\",\"params\":{\"_meta\":$meta}}" | jq -r '.result.tools[].name'
    ```
    Salida, algo como (una herramienta por línea; varias dependen de ajustes del plugin):
    ```text
    vault_list
    vault_read
    vault_write
    vault_append
    vault_patch
    ...
    search_simple
    tag_list
    command_list
    open_file
    ```
    Ahora llama a una, `tag_list`:
    ```bash
    o -X POST $B/mcp/ -H 'Content-Type: application/json' -H 'Accept: application/json, text/event-stream' \
      -H 'MCP-Protocol-Version: 2026-07-28' -H 'Mcp-Method: tools/call' -H 'Mcp-Name: tag_list' \
      --data "{\"jsonrpc\":\"2.0\",\"id\":2,\"method\":\"tools/call\",\"params\":{\"name\":\"tag_list\",\"arguments\":{},\"_meta\":$meta}}" | jq -r '.result.content[0].text'
    ```
    Salida, algo como: los tags del vault con su número de usos (`topic/solar-system`, `topic/equipment`…), en el texto que recibiría el modelo. Si la respuesta empieza por `event:` en vez de `{`, el plugin contestó como stream: quita `, text/event-stream` del `Accept`.

    Esto es todo lo que hace un cliente MCP: estas peticiones, con tu clave. Un agente conectado a esta URL puede llamar también a `vault_write` o `vault_delete`.

14. **Reglas para el agente.** Crea en Obsidian la nota `AGENTS.md` en la raíz de `trabajo` (**Right click** sobre el nombre del vault en el explorador → **New note**, y renómbrala a `AGENTS`). Escribe:
    ```markdown
    # AGENTS.md

    Reglas de este vault para agentes de IA.

    - Las notas nuevas van a inbox/ con status: draft.
    - Las notas de domain/ llevan type, status y created.
    - Nunca borres una nota: cambia su status y avisa.
    - No leas ni escribas en .obsidian/.
    ```
    Comprueba en el laboratorio:
    ```bash
    head -3 $V/AGENTS.md
    ```
    Salida:
    ```text
    # AGENTS.md

    Reglas de este vault para agentes de IA.
    ```
    Un agente que use MCP puede leerla con `vault_read` antes de empezar. En el proyecto escribirás una completa para tu vault.

15. **Cierra la puerta.** En **Settings → Local REST API with MCP**, genera una clave nueva (el botón de regenerar junto a **API Key**) y repite `o $B/ | jq .authenticated`:
    Salida:
    ```text
    false
    ```
    La clave vieja ya no sirve. Si sospechas que una clave se filtró, esto es lo primero que haces. Desactiva el plugin si no vas a usarlo.

## Criterios de éxito

- [ ] El plugin está instalado con `instalar-plugin.sh` (hashes `OK`) y activado en `community-plugins.json` (pasos 1 y 2).
- [ ] HTTP apagado, Binding host `127.0.0.1` y sin acceso a `.obsidian/` (paso 3).
- [ ] Todas las peticiones con clave usan `--cacert`, no `-k` (pasos 5 y 6).
- [ ] Sin clave, `/vault/` responde el mensaje de 401 (paso 7).
- [ ] Los backlinks de Luna por la API y por `vaultcheck` coinciden (paso 8).
- [ ] `inbox/Pesebre.md` existe con `status: review` y el mapa lo enlaza bajo **Con telescopio** (pasos 9 a 11).
- [ ] `tools/list` por MCP devuelve las herramientas y `tag_list` responde (paso 13).
- [ ] `AGENTS.md` en la raíz de `trabajo` con las cuatro reglas (paso 14).
- [ ] La clave del paso 6 deja de funcionar tras regenerarla (paso 15).

## Si algo falla

| Síntoma | Causa probable | Arreglo |
|---|---|---|
| `Connection refused` | Obsidian cerrado, plugin desactivado o `H` equivocada | Abre el vault **trabajo**, activa el plugin y revisa el paso 0 |
| `Could not resolve host: host.docker.internal` | Estás en Linux con Docker Engine | Sal y entra con `docker compose --profile host run --rm lab-host` y `H=127.0.0.1` |
| `SSL certificate problem` | El certificado no es el descargado o la URL no dice `127.0.0.1` | Repite el paso 5 y usa siempre `$B` |
| 401 con clave | Clave mal pegada o regenerada | Repite el paso 6 |
| 404 en una nota con tildes o espacios | La ruta no está codificada | Codifica con `jq -rn --arg s 'ruta' '$s|@uri'` y deja las `/` como `/` |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 01 — URIs y Obsidian CLI](../lab-01-uris-y-cli/README.md) | [Lab 03 — PostgreSQL con psql](../lab-03-postgresql/README.md) → |

[↑ Semana 15](../../README.md)
