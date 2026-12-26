# Rúbrica de evaluación — Semana 15

**URI, CLI, Local REST API, MCP y FastAPI**. Se aprueba con **mínimo 70 % en cada evidencia**, no en el promedio.

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Condición para evaluar:** la entrega incluye `USO-IA.md` completo, según la
> [política de uso de IA](../../docs/uso-de-ia.md). Si falta, se devuelve sin nota y se puede corregir una vez. Ocultar
> el uso de IA se trata como plagio. Declararlo no baja la nota.
<!-- uso-ia:fin -->

## 🧠 Conocimiento (30%)

Responde por escrito, con tus palabras, en un archivo `respuestas-semana-15.md` fuera del vault del proyecto. Cada pregunta vale 3 puntos: 3 si explicas el porqué con un ejemplo, 2 si la idea es correcta pero sin ejemplo, 1 si es parcial, 0 si no responde.

1. Nombra las cuatro puertas de un vault. Para cada una: ¿necesita Obsidian abierto?, ¿devuelve datos? Da un caso en que elegirías cada una.
2. ¿Por qué `obsidian://open?vault=trabajo&file=maps/Mapa del cielo#Con telescopio` falla o abre mal, y cómo queda bien escrita? ¿Qué hace `safe=""` en `quote` de Python?
3. La URI `new` y la CLI `create` escriben en el vault. ¿En qué se diferencian para un script? ¿Por qué el navegador pregunta antes de abrir un enlace `obsidian://`?
4. ¿Qué le das a un programa al darle la API key de Local REST API? Nombra tres ajustes del plugin que reducen el riesgo y qué evita cada uno.
5. ¿Por qué en el lab 02 descargas el certificado con `-k` una vez y después usas `--cacert`? ¿Qué ataque evita `--cacert` que `-k` no?
6. ¿Qué es MCP y qué ve un agente conectado a `/mcp/`? Si tu vault tiene notas privadas y el agente usa un modelo en la nube, ¿qué sale de tu equipo y qué harías?
7. ¿Para qué sirve `AGENTS.md` y por qué las rutas y nombres van entre comillas invertidas? Da dos reglas del tuyo y qué problema evita cada una.
8. ¿Por qué `type` va en una columna y además dentro de `properties` (`jsonb`)? ¿Por qué los backlinks no tienen tabla propia?
9. "Indexar dos veces deja lo mismo." ¿Qué tres decisiones del indexador lo garantizan? ¿Qué pasaría con un `INSERT` sin `ON CONFLICT` y sin el `DELETE` de notas borradas?
10. Explica con un ejemplo por qué `f"... WHERE type = '{type}'"` es peligroso y `%s` no. ¿Por qué `POST /index` pide clave y `GET /notes` no, y por qué se compara con `secrets.compare_digest`?

## 💪 Desempeño (40%)

Cada lab vale 8 puntos: 8 si cumples todos sus criterios de éxito, 4 si cumples la mitad o más, 0 si menos.

| Lab | Evidencia |
|---|---|
| [Lab 01 — URIs y Obsidian CLI](2-practicas/lab-01-uris-y-cli/README.md) | URIs con encabezado y tildes que abren bien, nota creada por URI en `inbox/`, daily note escrita por URI y por CLI, tags de la CLI iguales a los de `vaultcheck` |
| [Lab 02 — Local REST API y MCP](2-practicas/lab-02-local-rest-api-y-mcp/README.md) | Plugin con hash comprobado, `--cacert`, 401 sin clave, `PATCH` de una property y un encabezado, `tools/list` por MCP, `AGENTS.md` y clave regenerada |
| [Lab 03 — PostgreSQL con psql](2-practicas/lab-03-postgresql/README.md) | Esquema con `jsonb`, `text[]` y `tsvector`; upsert; `EXPLAIN` con el índice GIN; backlinks desde `links`; dos consultas propias |
| [Lab 04 — El indexador](2-practicas/lab-04-indexador/README.md) | Índice igual a `vaultcheck` en notas y backlinks, idempotente, borra notas eliminadas y tolera un YAML roto |
| [Lab 05 — Una API con FastAPI](2-practicas/lab-05-api-con-fastapi/README.md) | Rutas con filtros, 404, 401 y 422, inyección fallida, 8 pruebas o más y una nota abierta en Obsidian desde `/docs` |

## 📦 Producto (30%)

**60 puntos de autograding**: `./scripts/verificar-semana.sh 15`, proporcional a los checks superados.

**40 puntos de calidad**, que revisa el instructor sobre tu repositorio:

| Criterio | Puntos |
|---|---|
| Las pruebas comprueban comportamientos (filtros, 404, 401, idempotencia, borrado, YAML roto), no solo que una ruta responde 200 | 12 |
| `AGENTS.md` describe **tu** vault: tus carpetas, tus tipos y tags, el flujo CODE y límites concretos; sin reglas copiadas que no apliquen | 12 |
| La consulta propia de `AGENTS.md` responde una pregunta real de tu dominio y explica qué devuelve | 8 |
| Código legible: SQL siempre con parámetros, comentarios solo donde explican el porqué, sin claves en el repositorio | 8 |

## Bandas

| Banda | Total |
|---|---|
| Sobresaliente | 90–100 |
| Notable | 80–89 |
| Aprobado | 70–79 |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Proyecto — API FastAPI que indexa el vault en PostgreSQL](3-proyecto/README.md) | [Recursos — ebooks](4-recursos/ebooks-free/README.md) → |

[↑ Semana 15](README.md)
