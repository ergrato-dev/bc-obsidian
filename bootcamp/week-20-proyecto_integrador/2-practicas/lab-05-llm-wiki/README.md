# Lab 05 — Una LLM Wiki

⏱ Duración estimada: ~90 min

## Objetivo

Montar una LLM Wiki pequeña (teoría [03](../../1-teoria/03-llm-wiki.md)): escribir su esquema en `AGENTS.md`, hacer los tres ingest de sus fuentes (el primero a mano, el segundo con un agente si tienes uno), responder una pregunta guardando la respuesta y revisar la wiki con un lint determinista.

## Contexto

- `starter/` es un vault con tres fuentes en `sources/` (apuntes de una charla, una guía y un artículo), `wiki/index.md` y `wiki/log.md` vacíos y un `AGENTS.md` con cuatro TODO. `.obsidian/app.json` crea las notas nuevas en `wiki/pages/`.
- No necesitas ningún LLM: todo el lab se puede hacer a mano, y hacerlo a mano es la mejor forma de saber qué pedirle a un agente. Si usas uno (Claude Code, Codex, Gemini CLI…), el paso 4 te da el prompt. Ten en cuenta que un agente en la nube envía las fuentes y la wiki a su proveedor.
- La carpeta `trabajo/` será un repositorio git: es la forma de ver qué cambió un agente y de deshacerlo.

## Instrucciones

0. Dentro del laboratorio (`docker compose run --rm lab`):
   ```bash
   L=bootcamp/week-20-proyecto_integrador/2-practicas/lab-05-llm-wiki
   cp -a $L/starter $L/trabajo
   cd $L/trabajo
   git init -q -b main
   git config user.name "Ana Prueba"
   git config user.email "ana@example.com"
   git add .
   git commit -qm "chore: fuentes y esquema vacío"
   ```
   (sin salida). Abre el vault en Obsidian (**Open folder as vault** → la carpeta `trabajo` de este lab) y lee las tres fuentes de `sources/`: diez minutos.

1. **El esquema (TODO 1 a 4).** En `AGENTS.md`, sustituye todo desde `## Páginas` hasta el final por:
   ````markdown
   ## Páginas

   Cada página de `wiki/pages/` es una nota con estas properties:

   ```yaml
   type: concept      # summary (resumen de una fuente), concept, object o answer (respuesta guardada)
   sources:           # las fuentes de sources/ de las que sale, como enlaces
     - "[[01 Charla sobre seeing y transparencia]]"
   updated: 2026-12-15
   ```

   Una idea por página, título en español como lo escribiría una persona. Toda afirmación sale de una fuente de `sources`; si no, no se escribe.

   ## Ingest

   1. Lee la fuente entera.
   2. Crea `wiki/pages/Resumen - TÍTULO DE LA FUENTE.md` (type: summary): qué dice, en cinco líneas como mucho.
   3. Para cada concepto u objeto de la fuente: si ya tiene página, añade lo nuevo y la fuente a `sources`; si no, crea la página. Enlaza las páginas entre sí con `[[ ]]`.
   4. Si la fuente contradice una página, no borres nada: añade un callout `> [!warning] Contradicción` con las dos versiones y sus fuentes.
   5. Añade cada página nueva a `wiki/index.md`, en su sección, con un resumen de una frase.
   6. Añade al final de `wiki/log.md`: `## [AAAA-MM-DD] ingest | TÍTULO DE LA FUENTE` y debajo la lista de páginas creadas o cambiadas.

   ## Query

   1. Lee `wiki/index.md` y abre solo las páginas que parezcan relevantes.
   2. Responde citando las páginas con `[[ ]]`.
   3. Si la respuesta junta varias páginas y te la piden guardar, va a `wiki/pages/` con `type: answer` y las fuentes de las páginas que usó.
   4. Añade al log `## [AAAA-MM-DD] query | LA PREGUNTA`.

   ## Lint

   1. Ejecuta `./lint.sh .` (enlaces rotos, properties, huérfanas, índice y log) y arregla lo que marque.
   2. Revisa lo que el script no ve: contradicciones entre páginas, afirmaciones sin fuente, conceptos que aparecen en varias páginas sin página propia.
   3. Añade al log `## [AAAA-MM-DD] lint | resumen de lo arreglado`.

   ## Límites

   - Nunca modifiques `sources/`.
   - No borres páginas: si sobra una, propónlo en tu respuesta.
   ````
   Cada regla responde a un riesgo: `sources` obligatorio, para que toda afirmación se pueda comprobar; no tocar `sources/`, para que la verdad no cambie; las contradicciones se marcan en vez de resolverse, porque decidir cuál es correcta te toca a ti.

2. **El lint determinista.** Crea `lint.sh` en `trabajo/`:
   ```bash
   #!/usr/bin/env bash
   # Lint determinista de la wiki: lo que se comprueba sin leer el significado. Uso: ./lint.sh VAULT
   V=${1:?falta la ruta del vault}
   fallos=0
   # Sin páginas, un patrón como wiki/pages/*.md no se queda escrito tal cual: no da ninguna.
   shopt -s nullglob

   revisar() {
     local nombre=$1
     shift
     if salida=$("$@" 2>&1); then
       echo "OK     $nombre"
     else
       echo "FALLA  $nombre"
       sed 's/^/         /' <<<"$salida"
       fallos=$((fallos + 1))
     fi
   }

   # Cada fuente tiene su ingest en el log.
   ingeridas() {
     local roto=0 s t
     for s in "$V"/sources/*.md; do
       t=$(basename "$s" .md)
       grep -qF "ingest | $t" "$V/wiki/log.md" || { echo "sin ingest: $t"; roto=1; }
     done
     return $roto
   }

   # Cada página está en el índice: si no, quien pregunte no la encontrará.
   indexadas() {
     local roto=0 p n
     for p in "$V"/wiki/pages/*.md; do
       n=$(basename "$p" .md)
       grep -qF "[[$n]]" "$V/wiki/index.md" || { echo "fuera del índice: $n"; roto=1; }
     done
     return $roto
   }

   huerfanas() {
     ! vaultcheck orphans "$V" | grep '^wiki/pages/'
   }

   revisar "enlaces" vaultcheck broken-links "$V" --strict
   revisar "properties de las páginas" vaultcheck require-props "$V" --folder wiki/pages --keys type,sources,updated
   revisar "páginas huérfanas" huerfanas
   revisar "páginas en el índice" indexadas
   revisar "fuentes con ingest" ingeridas
   echo "$fallos comprobaciones fallan."
   [ "$fallos" -eq 0 ]
   ```
   ```bash
   chmod +x lint.sh
   ./lint.sh .
   ```
   Salida:
   ```text
   OK     enlaces
   OK     properties de las páginas
   OK     páginas huérfanas
   OK     páginas en el índice
   FALLA  fuentes con ingest
            sin ingest: 01 Charla sobre seeing y transparencia
            sin ingest: 02 Guía para observar Saturno
            sin ingest: 03 Artículo sobre filtros contra la contaminación lumínica
   1 comprobaciones fallan.
   ```
   Una wiki vacía no tiene errores, solo trabajo pendiente.

3. **Primer ingest, a mano.** Sigue los pasos de **Ingest** de tu `AGENTS.md` con `01 Charla sobre seeing y transparencia`. En Obsidian, `Ctrl+N` (`Cmd+N` en macOS) crea cada página en `wiki/pages/`; pega en modo Source:
   1. `Resumen - Charla sobre seeing y transparencia`:
      ```markdown
      ---
      type: summary
      sources:
        - "[[01 Charla sobre seeing y transparencia]]"
      updated: 2026-12-15
      ---
      # Resumen - Charla sobre seeing y transparencia

      - Distingue [[Transparencia]] (aire limpio) de [[Seeing]] (aire quieto).
      - Una noche puede tener una sin la otra.
      - Con seeing malo, menos aumento.
      - Apuntar el seeing de 1 a 5 cada noche.
      ```
   2. `Seeing`:
      ```markdown
      ---
      type: concept
      sources:
        - "[[01 Charla sobre seeing y transparencia]]"
      updated: 2026-12-15
      ---
      # Seeing

      Lo quieto que está el aire. Con turbulencia, la imagen tiembla en el telescopio: las estrellas centellean y los detalles de los planetas van y vienen. No es lo mismo que la [[Transparencia]].

      Con seeing malo, bajar el aumento: más aumento solo amplía el temblor. Se apunta cada noche del 1 al 5.
      ```
   3. `Transparencia`:
      ```markdown
      ---
      type: concept
      sources:
        - "[[01 Charla sobre seeing y transparencia]]"
      updated: 2026-12-15
      ---
      # Transparencia

      Lo limpio que está el aire: sin humedad, polvo ni humo. Con buena transparencia se ven estrellas débiles y la Vía Láctea. Es independiente del [[Seeing]]: tras un frente frío el cielo es muy transparente, pero el seeing suele ser malo.
      ```
   4. En `wiki/index.md`, bajo **Resúmenes de fuentes** y **Conceptos**:
      ```markdown
      - [[Resumen - Charla sobre seeing y transparencia]]: seeing y transparencia, y qué hacer con cada uno.
      ```
      ```markdown
      - [[Seeing]]: lo quieto que está el aire; decide el aumento.
      - [[Transparencia]]: lo limpio que está el aire; decide lo débil que ves.
      ```
   5. Al final de `wiki/log.md`:
      ```markdown
      ## [2026-12-15] ingest | 01 Charla sobre seeing y transparencia

      - Creadas: [[Resumen - Charla sobre seeing y transparencia]], [[Seeing]], [[Transparencia]]
      ```

   Comprueba:
   ```bash
   ./lint.sh .
   grep '^## \[' wiki/log.md | tail -5
   ```
   Salida:
   ```text
   OK     enlaces
   OK     properties de las páginas
   OK     páginas huérfanas
   OK     páginas en el índice
   FALLA  fuentes con ingest
            sin ingest: 02 Guía para observar Saturno
            sin ingest: 03 Artículo sobre filtros contra la contaminación lumínica
   1 comprobaciones fallan.
   ## [2026-12-15] ingest | 01 Charla sobre seeing y transparencia
   ```
   Abre **Graph view** (`Ctrl+G`): las tres páginas, la fuente y el índice ya forman una red. Guarda el estado: `git add . && git commit -qm "feat: ingest de la charla"`.

4. **Segundo ingest, con un agente (o a mano).** Con un agente, ábrelo en la carpeta `trabajo/` y dale este prompt:
   ```text
   Lee AGENTS.md y sigue sus reglas. Haz un ingest de "sources/02 Guía para observar Saturno.md". No modifiques nada de sources/. Al terminar, dime qué páginas creaste o cambiaste.
   ```
   Sin agente, haz tú el ingest: un resumen, una página para `Saturno` y otra para `División de Cassini`, enlazadas con `Seeing`.

   Revisa lo que cambió antes de darlo por bueno:
   ```bash
   git status --short
   git diff --stat -- sources
   ./lint.sh .
   ```
   `git diff -- sources` no debe imprimir nada: si el agente tocó una fuente, deshazlo con `git checkout -- sources`. El lint te dice qué reglas se saltó. Un ingest con prisa da algo como:
   ```text
   FALLA  enlaces
            wiki/pages/Resumen - Guía para observar Saturno.md -> División de Cassini
   FALLA  properties de las páginas
            wiki/pages/Saturno.md: falta sources
   OK     páginas huérfanas
   FALLA  páginas en el índice
            fuera del índice: Saturno
   FALLA  fuentes con ingest
            sin ingest: 03 Artículo sobre filtros contra la contaminación lumínica
   4 comprobaciones fallan.
   ```
   Un enlace a una página que nunca creó, una página sin fuente y otra que no está en el índice. Arréglalo (a mano o pidiéndoselo al agente con la salida del lint) hasta que solo falle la fuente 03, añade al log una entrada `lint` con lo que arreglaste y haz commit.

   Después lee las páginas nuevas contra la fuente: el lint no sabe si "30 aumentos" es lo que dice la guía. Esa es la mitad semántica, y te toca a ti.

5. **Tercer ingest.** `03 Artículo sobre filtros contra la contaminación lumínica`, como prefieras. Fíjate en si contradice algo de la wiki (no debería) y en qué páginas existentes merece la pena enlazar (`Transparencia`, por ejemplo).

6. **Una query que se guarda.** Responde con la wiki, empezando por `wiki/index.md` como dice tu esquema: *¿Qué noche es buena para planetas aunque sea mala para galaxias?* La respuesta junta dos fuentes, así que se guarda: crea `wiki/pages/Qué noche es buena para planetas.md` con `type: answer`, las dos fuentes en `sources` y enlaces a las páginas que usaste; añádela al índice en una sección **Respuestas** y al log con `## [2026-12-15] query | …`.

   Comprueba:
   ```bash
   ./lint.sh .
   grep '^## \[' wiki/log.md | tail -5
   ```
   Salida (algo como; cambian los títulos del lint de tu paso 4):
   ```text
   OK     enlaces
   OK     properties de las páginas
   OK     páginas huérfanas
   OK     páginas en el índice
   OK     fuentes con ingest
   0 comprobaciones fallan.
   ## [2026-12-15] ingest | 01 Charla sobre seeing y transparencia
   ## [2026-12-15] ingest | 02 Guía para observar Saturno
   ## [2026-12-15] lint | Saturno con sources, página División de Cassini, índice completo
   ## [2026-12-15] ingest | 03 Artículo sobre filtros contra la contaminación lumínica
   ## [2026-12-15] query | ¿Qué noche es buena para planetas aunque sea mala para galaxias?
   ```
   En Obsidian, abre `01 Charla sobre seeing y transparencia` y mira **Backlinks**: todas las páginas que salen de esa fuente, la respuesta incluida.

## Criterios de éxito

- [ ] `AGENTS.md` sin TODO, con páginas, ingest, query y lint (paso 1)
- [ ] `lint.sh` con sus cinco comprobaciones (paso 2)
- [ ] Las tres fuentes con su ingest, `sources/` sin cambios en `git diff` (pasos 3 a 5)
- [ ] La respuesta guardada como página `answer` con sus fuentes, en el índice y en el log (paso 6)
- [ ] `./lint.sh .` termina con `0 comprobaciones fallan.` (paso 6)
- [ ] Puedes explicar qué revisa el lint y qué no puede revisar, y qué cambió entre el ingest a mano y el del agente (o por qué preferiste no usarlo)

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 04 — Copia de seguridad y restauración](../lab-04-copia-y-restauracion/README.md) | [Proyecto — knowledge-vault y vault-companion completos](../../3-proyecto/README.md) → |

[↑ Semana 20](../../README.md)
