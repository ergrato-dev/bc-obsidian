# Glosario — Semana 15

| Término | Definición en una línea | Ejemplo |
|---|---|---|
| Obsidian URI | Enlace `obsidian://` que el sistema entrega a Obsidian para abrir, crear o buscar | `obsidian://open?vault=trabajo&file=domain%2FLuna` |
| Codificación con porcentajes | Escribir en una URI los caracteres con significado como `%` y su código | El espacio es `%20`, `/` es `%2F`, `#` es `%23` |
| Obsidian CLI | Comando `obsidian` de la terminal que controla la app abierta y devuelve texto | `obsidian vault=trabajo tags counts` |
| Local REST API | Community plugin que sirve el vault por HTTPS en tu equipo con una API key | `GET https://127.0.0.1:27124/vault/domain/Luna.md` |
| API key | Clave secreta que autoriza las peticiones; quien la tiene, tiene el vault | `Authorization: Bearer 3f9c…` |
| MCP | Protocolo abierto con el que un agente de IA descubre y llama herramientas externas | `tools/list` devuelve `vault_read`, `tag_list`… |
| Agente de IA | Programa con un modelo de lenguaje que actúa con herramientas, no solo responde texto | Un cliente MCP que crea notas en `inbox/` |
| `AGENTS.md` | Archivo en la raíz con las reglas del proyecto o vault para agentes | "Las notas nuevas van a `inbox/`" |
| `jsonb` | Tipo de PostgreSQL que guarda JSON consultable | `properties->>'moons'` |
| `tsvector` | Texto convertido en raíces de palabras con su posición, para buscar | `'lun':3 'grand':4` |
| Índice GIN | Índice de PostgreSQL para valores con muchas partes (palabras, arrays) | `CREATE INDEX ... USING gin (search)` |
| Upsert | Insertar o, si la clave ya existe, actualizar | `INSERT ... ON CONFLICT (path) DO UPDATE` |
| Idempotente | Que repetirlo deja el mismo resultado que hacerlo una vez | Indexar dos veces: `"removed": 0` |
| Inyección SQL | Valor externo que cambia una consulta por pegarse en su texto | `x' OR '1'='1` |
| `exclude-newer` | Fecha de `[tool.uv]` tras la que uv no elige versiones, también indirectas | `exclude-newer = "2026-12-01T00:00:00Z"` |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Recursos — web](../4-recursos/webgrafia/README.md) | — |

[↑ Semana 15](../README.md)
