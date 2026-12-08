# Local REST API, MCP y agentes

La tercera puerta es un community plugin: **Local REST API with MCP** (id `obsidian-local-rest-api`, versión fijada 5.5.2). Convierte Obsidian en un servidor HTTP local que cualquier programa puede usar, y añade un servidor **MCP** para agentes de IA.

![Un script o un agente de IA llegan al vault por HTTPS con la API key; el plugin responde con lo que Obsidian sabe y escribe en los archivos](../0-assets/02-rest-y-mcp.svg)

## Cómo se conecta

- Escucha en `https://127.0.0.1:27124`, solo en tu equipo. El puerto HTTP `27123` viene **apagado** y conviene dejarlo así.
- Usa un certificado propio que genera al instalarse. Se descarga sin clave en `/obsidian-local-rest-api.crt`; con él, `curl --cacert` verifica la conexión sin desactivar la seguridad con `-k`.
- Toda ruta, salvo `/`, el certificado y la especificación `/openapi.yaml`, pide la cabecera `Authorization: Bearer CLAVE`. La clave está en **Settings → Local REST API with MCP → API Key**.

Sin la cabecera responde 401 con el mensaje: `Authorization required.  Find your API Key in the 'Local REST API with MCP' section of your Obsidian settings.`

## Lo que puedes hacer

| Ruta | Método | Para qué |
|---|---|---|
| `/vault/` | GET | Lista la raíz del vault |
| `/vault/domain/Luna.md` | GET | La nota en bruto; con `Accept: application/vnd.olrapi.note+json`, en JSON con `frontmatter`, `tags`, `links` y `backlinks` |
| `/vault/inbox/Idea.md` | PUT | Crea o sobrescribe la nota |
| `/vault/inbox/Idea.md` | POST | Añade al final |
| `/vault/domain/Luna.md` | PATCH | Cambia **una parte**: un encabezado, un bloque o una property |
| `/search/simple/?query=...` | POST | La búsqueda de Obsidian |
| `/commands/` | GET / POST | Lista o ejecuta comandos de la paleta |
| `/active/` | GET | La nota abierta ahora |

El `PATCH` es lo que no tienen los archivos a pelo: con `Operation: replace`, `Target-Type: frontmatter` y `Target: status` cambias solo la property `status` sin tocar el resto del archivo.

## MCP

MCP (Model Context Protocol) es un protocolo abierto para que un modelo de IA use herramientas: el cliente (Claude Code, Cursor, Gemini CLI…) pregunta qué herramientas hay y las llama con argumentos en JSON. Este plugin sirve MCP en `https://127.0.0.1:27124/mcp/`, con la misma API key, y ofrece herramientas como `vault_read`, `vault_write`, `vault_patch`, `search_simple` y `tag_list`.

Por debajo son peticiones HTTP con JSON-RPC: en el lab 02 llamas a `tools/list` con `curl` y ves lo mismo que ve un agente. Conectar un cliente concreto es una línea de su configuración (URL + cabecera); el bootcamp no depende de ninguno.

## Agentes en el vault: reglas por escrito

Un agente que escribe en tu vault necesita saber dónde va cada cosa, igual que una persona nueva. La convención es un archivo **`AGENTS.md`** en la raíz (Claude Code lee `CLAUDE.md`, y muchos otros `AGENTS.md`) con:

- Qué hay en cada carpeta (`inbox/`, `domain/`, `maps/`…).
- Las properties obligatorias (`type`, `status`, `created`) y el formato de los tags.
- El flujo **CODE** de la semana 05: capturar en `inbox/`, organizar solo cuando se le pida, destilar sin borrar el original y expresar en notas nuevas.
- Límites: no borrar, no tocar `.obsidian/`, terminar con un commit.

Es Markdown: Obsidian lo muestra como una nota más y `vaultcheck` lo revisa como cualquier otra.

## Seguridad y privacidad

- **La API key es el vault entero**: leer, escribir, borrar y ejecutar comandos. No la pegues en notas, capturas ni repositorios; si se filtra, genera otra en los ajustes del plugin.
- Deja **Binding host** en `127.0.0.1`. Escuchar en `0.0.0.0` expone el vault a toda tu red.
- Deja apagado **Allow access to the configuration directory**: `.obsidian/` guarda claves de otros plugins (LiveSync, por ejemplo).
- Un agente con un modelo en la nube **envía a ese proveedor** lo que lee. Si el vault tiene notas privadas, usa un modelo local o limita qué carpetas lee.
- Todo lo que haga un agente queda en archivos: revísalo con `git diff` y `vaultcheck broken-links` antes de hacer commit, y deshazlo con git si no te convence.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Obsidian URI y Obsidian CLI](02-obsidian-uri-y-cli.md) | [Teoría — Indexar el vault en PostgreSQL](04-indexar-el-vault-en-postgresql.md) → |

[↑ Semana 15](../README.md)
