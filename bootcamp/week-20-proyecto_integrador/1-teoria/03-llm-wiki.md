# LLM Wiki

En abril de 2026, Andrej Karpathy publicó una idea corta, "LLM Wiki", que muchos usuarios de Obsidian adoptaron enseguida: en lugar de escribir tú cada nota, guardas las **fuentes** que lees y un modelo de lenguaje (LLM) escribe y mantiene una wiki a partir de ellas. Obsidian es donde lees y revisas esa wiki. Es una variante opcional del proyecto de esta semana; el [lab 05](../2-practicas/lab-05-llm-wiki/README.md) la practica sobre un vault pequeño.

## Por qué no basta con preguntarle a un chat

La forma habitual de usar un LLM con tus documentos es **RAG**: en cada pregunta, el sistema busca fragmentos parecidos y el modelo responde con ellos. Cada respuesta empieza de cero. Si mañana preguntas algo parecido, vuelve a buscar y a sintetizar; nada de lo que entendió ayer queda escrito.

La LLM Wiki cambia el orden: el modelo lee cada fuente **una vez**, al llegar, y deja lo que entendió escrito en páginas enlazadas. Las preguntas se responden leyendo la wiki, que ya junta y cruza las fuentes. El conocimiento se acumula, como en tu vault.

## Tres capas

![La LLM Wiki en tres capas: sources/ con las fuentes que no se tocan; wiki/ con las páginas, el índice y el registro, que escribe el agente; y AGENTS.md con el esquema que escribes tú. Ingest lleva una fuente a la wiki, query lee el índice y las páginas para responder y puede guardar la respuesta, y lint revisa la wiki](../0-assets/02-llm-wiki.svg)

| Capa | Quién la escribe | En el lab |
|---|---|---|
| **Fuentes** | Tú las guardas; nadie las modifica | `sources/` |
| **Wiki** | El agente; tú la lees y la revisas | `wiki/pages/`, `wiki/index.md`, `wiki/log.md` |
| **Esquema** | Tú: las reglas que sigue el agente | `AGENTS.md` |

El esquema es el `AGENTS.md` que escribiste en la semana 15, con otro contenido: qué tipos de página hay, qué properties llevan y los pasos de cada operación. Sin él, cada sesión del agente inventa su propia estructura.

## Tres operaciones

- **Ingest**: llega una fuente. El agente la lee, escribe un resumen, crea o actualiza las páginas de los conceptos que aparecen, las enlaza, añade las nuevas al índice y anota la operación en el registro. Una fuente puede tocar diez páginas.
- **Query**: le haces una pregunta. Lee el índice, abre las páginas relevantes y responde citándolas. Si la respuesta vale la pena, se guarda como página nueva: tus preguntas también hacen crecer la wiki.
- **Lint**: revisión periódica. Enlaces rotos, páginas sin fuente, páginas fuera del índice, huérfanas, contradicciones entre páginas, conceptos sin página propia.

Dos archivos sostienen todo. `index.md` es el catálogo: una línea por página, por donde empieza cada query. `log.md` es el registro en orden: cada entrada empieza igual (`## [2026-12-15] ingest | Título`), así que `grep '^## \[' wiki/log.md | tail -5` te dice qué pasó por última vez.

## Lint: lo que se comprueba y lo que se lee

El lint tiene dos mitades. La **determinista** no necesita entender el texto: enlaces, properties, índice, huérfanas, una entrada de ingest por fuente. Es la que ya sabes hacer con `vaultcheck`; en el lab cabe en un `lint.sh` de cuarenta líneas, y no se equivoca ni cuesta nada ejecutarla. La **semántica** sí necesita leer: "esta página dice 30 aumentos y esa dice 50". Esa mitad la hace el LLM o la haces tú. Empieza siempre por la determinista: es gratis y te ahorra que el modelo se dedique a buscar enlaces rotos.

## Riesgos

- **Errores que parecen ciertos.** Un LLM puede escribir algo que no dice la fuente. Por eso cada página lleva `sources`, las fuentes no se tocan nunca y tú revisas cada ingest antes de darlo por bueno (`git diff`).
- **Privacidad.** Un agente en la nube envía tus fuentes y tus páginas a un proveedor. No metas en la wiki lo que no mandarías por correo a un desconocido; tu diario, por ejemplo.
- **Coste.** Cada ingest lee la fuente y varias páginas. Con cientos de fuentes, se nota.
- **Dejar de pensar.** El vault de este bootcamp lo escribiste tú, y escribir es cómo entendiste el tema. La wiki es útil para fuentes que quieres tener ordenadas, no para sustituir tus notas.

## Con o sin agente

El lab se puede hacer entero sin ningún LLM: el ingest manual es exactamente lo que el agente haría, y te enseña qué pedirle. Si tienes un agente (Claude Code, Codex, Gemini CLI u otro), el lab te da el prompt para que haga el segundo ingest siguiendo tu `AGENTS.md`, y el lint te dice qué hizo mal.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Mantener el vault vivo](02-mantener-el-vault-vivo.md) | [Teoría — Cerrar una versión y presentar el proyecto](04-cerrar-y-presentar.md) → |

[↑ Semana 20](../README.md)
