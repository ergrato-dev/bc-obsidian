# Proyecto Semana 20 — knowledge-vault y vault-companion completos

⏱ Duración estimada: 4 h

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Declara el uso de IA.** Tu entrega incluye un archivo `USO-IA.md`, también si no usaste IA. Sin él
> no se evalúa. Copia la [plantilla](../../../docs/plantillas/USO-IA.md) y lee la [política de uso de IA](../../../docs/uso-de-ia.md).
<!-- uso-ia:fin -->

## Objetivo

Cerrar el bootcamp con un vault que otra persona pueda entender, usar y reconstruir. Auditas todo lo construido en las semanas 01 a 19, haces una revisión del vault con cuatro notas nuevas, añades a `vault-companion` el bloque `companion-health` (con su lógica pura, sus tests y sus mutantes), publicas la versión `1.1.0` con su CHANGELOG y escribes el README del repositorio.

## Contexto

- Partes del vault de la semana 19, **con su repositorio git** y la etiqueta `1.0.0`.
- El starter trae cinco archivos nuevos:
  - `.obsidian/plugins/vault-companion/src/summary.ts`: la función `summarizeVault` (TODO 1), con las interfaces que usa el autograding.
  - `src/summary.test.ts`: dos tests de ejemplo (TODO 2).
  - `src/health.ts`: el bloque `companion-health` dibujado, sin los datos del vault (TODO 3).
  - `CHANGELOG.md` del plugin (TODO 5) y `.github/README.md` del repositorio (TODO 6).
- `3-proyecto/mutantes/` tiene tres versiones de `summary.ts` con un error cada una. Los seis mutantes de `logic.ts` de la semana 19 se siguen ejecutando.
- El autograding empieza por una auditoría de las semanas anteriores: notas, configuración, sitio de Quartz, pruebas de la API y plugin. Lo que se rompió por el camino se arregla aquí.

## Variante opcional: LLM Wiki

Si hiciste el [lab 05](../2-practicas/lab-05-llm-wiki/README.md) y quieres seguir, puedes añadir a tu vault una wiki mantenida por un agente con fuentes de tu dominio: `sources/` (fuentes que no se tocan), `wiki/pages/`, `wiki/index.md`, `wiki/log.md`, las reglas de ingest, query y lint en tu `AGENTS.md`, y `lint.sh`. Los checks no la exigen, pero tampoco la ignoran: sus enlaces cuentan para `sin-enlaces-rotos-vault` y sus páginas entran en el clon limpio. La wiki es un añadido: las cuatro notas nuevas del paso 1 van igualmente a `domain/`. Cuidado con `journal/`: no lo pases nunca por un agente en la nube.

## Requisitos

| # | Requisito | Lo comprueba |
|---|---|---|
| 1 | Lo de las semanas 01 a 19 sigue en pie: frontmatter, enlaces, configuración, canvas, bases, snippets, plugins, sitio de Quartz, pruebas de la API, flujos y plugin | autograding |
| 2 | 25 notas o más en `domain/` con `type`, `status` y `created`, ninguna huérfana, `inbox/` vacío | autograding |
| 3 | `src/summary.ts` exporta `summarizeVault` sin la API de Obsidian; 17 tests o más en verde; los seis mutantes de la semana 19 y los tres de esta, muertos | autograding |
| 4 | `companion-health` registrado, con los mismos números que el MetadataCache y sus dos mensajes de error | autograding |
| 5 | Una nota de `maps/` con `companion-health` sobre `domain`, sin publicar | autograding |
| 6 | Versión `1.1.0` (o mayor) en `package.json`, `manifest.json` y `versions.json`; CHANGELOG con la nueva y la `1.0.0`; README del plugin con `companion-health`; lint sin errores | autograding |
| 7 | `.github/README.md` con **Qué es**, **Estructura**, **Cómo reconstruir** y **vault-companion** | autograding |
| 8 | Un clon del repositorio funciona y no trae secretos; etiquetas `1.0.0` y `1.1.0`; árbol limpio; 26 commits o más | autograding |
| 9 | Notas nuevas propias, CHANGELOG para usuarios, README que permite reconstruir el vault | instructor |

## Paso a paso

### Paso 0 — Traer tu vault de la semana 19

En la raíz del repositorio, en la terminal de tu equipo:
```bash
cp -a bootcamp/week-19-calidad_y_release_de_plugins/3-proyecto/starter/. bootcamp/week-20-proyecto_integrador/3-proyecto/starter/
```
(sin salida)

Tu vault de la 19 no tiene ninguno de los cinco archivos del starter, así que nada se pisa. Todo lo siguiente ocurre **en el laboratorio**:
```bash
docker compose run --rm lab
```
Dentro del contenedor:
```bash
V=bootcamp/week-20-proyecto_integrador/3-proyecto/starter
P=$V/.obsidian/plugins/vault-companion
H="node scripts/plugin-harness.cjs $P $V"
git -C $V status --short
./scripts/verificar-semana.sh 20 | grep superadas
```
Salida:
```text
?? .github/README.md
?? .obsidian/plugins/vault-companion/CHANGELOG.md
?? .obsidian/plugins/vault-companion/src/health.ts
?? .obsidian/plugins/vault-companion/src/summary.test.ts
?? .obsidian/plugins/vault-companion/src/summary.ts
13/31 comprobaciones superadas.
```
Pasa casi toda la auditoría de las semanas anteriores; falla lo nuevo. Si en tu vault falla algo de la auditoría (por ejemplo, el sitio o la API), la pista te lleva al paso 0 o al 1: arréglalo antes de seguir. Abre `bootcamp/week-20-proyecto_integrador/3-proyecto/starter` como vault en Obsidian (**Manage vaults…** → **Open folder as vault**).

### Paso 1 — Auditoría y revisión del vault

Pasa tu `auditoria.sh` del [lab 01](../2-practicas/lab-01-depurar-un-vault-completo/README.md) por el vault:
```bash
A=bootcamp/week-20-proyecto_integrador/2-practicas/lab-01-depurar-un-vault-completo/trabajo/auditoria.sh
$A $V
```
Salida (si tu vault de la 19 estaba bien):
```text
OK     JSON de .obsidian/ y canvas
OK     frontmatter
OK     properties de domain/
OK     enlaces, con encabezados y bloques
OK     huérfanas de domain/
OK     tarjetas de los canvas
OK     bases
OK     snippets activados
0 comprobaciones fallan.
```
Arregla cada `FALLA` de abajo arriba, como en el lab.

Después, una revisión semanal como la del [lab 02](../2-practicas/lab-02-revision-semanal/README.md): vacía `inbox/` y escribe **cuatro notas nuevas** de tu dominio en `domain/`, con `type`, `status` y `created`, enlazadas desde su mapa y con enlaces a notas que ya tienes. No son relleno: elige lo que de verdad te falta para entender tu tema. Comprueba:
```bash
vaultcheck notes $V --folder domain
vaultcheck notes $V --folder inbox
vaultcheck orphans $V | grep '^domain/'
vaultcheck broken-links $V --strict
```
Salida (algo como; 25 o más):
```text
25
0
sin enlaces rotos
```
`grep` no imprime nada: ninguna huérfana en `domain/`.

### Paso 2 — El resumen puro (TODOs 1 y 2)

`summarizeVault(notes, folder)` recibe una entrada por nota del vault (`path`, `status` y `links`, las rutas a las que enlaza) y devuelve el estado de una carpeta. Las reglas, que son las que comprueban los tests y los mutantes:

| Campo | Regla |
|---|---|
| `total` | Notas de `folder`. Usa `matchesFilter(path, undefined, "folder", folder)` de `logic.ts`: así `domain` no deja pasar `domain-old/` |
| `byStatus` | Pares `[status, cuántas]` ordenados por `status`. Si el `status` no es texto o está vacío, cuenta como `"none"` |
| `orphans` | Rutas ordenadas de las notas de `folder` sin enlaces de salida ni de entrada. Los de entrada pueden venir de cualquier carpeta. Un enlace de una nota a sí misma no cuenta: no la une con nada |

Antes de escribirla, ejecuta los tests con la función vacía del starter:
```bash
pnpm -C $P test 2>&1 | grep -E '^ℹ (tests|pass|fail)|^✖'
```
Salida:
```text
✖ summarizeVault agrupa por status en orden alfabético (1.569479ms)
ℹ tests 14
ℹ pass 13
ℹ fail 1
✖ failing tests:
✖ summarizeVault agrupa por status en orden alfabético (1.569479ms)
```
Los doce tests de la semana 19 y uno de los dos nuevos pasan: una función que devuelve "nada" acierta cuando la respuesta es "nada". Escribe `summarizeVault` (TODO 1): un `Map` para contar por `status`, un `Set` con todas las rutas que reciben un enlace de **otra** nota, y `sort()` al final. Vuelve a ejecutar: `ℹ tests 14`, `ℹ pass 14`.

Ahora los mutantes de esta semana, con el mismo bucle de la semana 19 pero sobre `summary.ts`:
```bash
M=bootcamp/week-20-proyecto_integrador/3-proyecto/mutantes
for m in $M/*.ts; do
  t=$(mktemp -d)
  cp -r $P/src $P/package.json $t/
  mv $t/src/summary.ts $t/src/summary.orig.ts
  cp $m $t/src/summary.ts
  if (cd $t && node --test >/dev/null 2>&1); then echo "VIVO    $(basename $m)"; else echo "muerto  $(basename $m)"; fi
done
```
Con los dos tests del starter:
```text
VIVO    07-autoenlace-cuenta.ts
muerto  08-solo-salientes.ts
VIVO    09-sin-status-ignorada.ts
```
El segundo test del starter ya mata al 08: `B` no enlaza a nada, pero `A` la enlaza. Escribe en `summary.test.ts` (TODO 2) un test por regla de la tabla. Una guía de casos:

| Regla | Casos |
|---|---|
| `total` | una nota en `domain/`, otra en `domain-old/` y otra en `maps/`: `total` es 1 |
| `byStatus` | `undefined`, `["draft"]` y `""` cuentan como `none` |
| `orphans` | un enlace de entrada desde `maps/`; una nota que solo se enlaza a sí misma (sí es huérfana); una carpeta vacía |

Repite el bucle hasta que los tres salgan `muerto`, y comprueba que los de la semana 19 siguen muertos (el bucle del paso 3 de la semana 19, con `M=bootcamp/week-19-calidad_y_release_de_plugins/3-proyecto/mutantes`). Total:
```bash
pnpm -C $P test 2>&1 | grep -E '^ℹ (tests|pass|fail)'
```
Algo como (17 o más):
```text
ℹ tests 19
ℹ pass 19
ℹ fail 0
```

### Paso 3 — El bloque companion-health (TODOs 3 y 4)

`health.ts` ya dibuja el bloque: lee la línea `folder:` con `parseFilters`, muestra `Missing line: folder: <folder>` si falta y el error de `parseFilters` si una línea está mal. Le falta lo que viene del vault. En el TODO 3, sustituye `const notes: NoteLinks[] = [];` por:
```ts
  const notes: NoteLinks[] = app.vault.getMarkdownFiles().map((file) => ({
    path: file.path,
    status: app.metadataCache.getFileCache(file)?.frontmatter?.status,
    links: Object.keys(app.metadataCache.resolvedLinks[file.path] ?? {}),
  }));
```
- `getMarkdownFiles()` da todas las notas, no solo las de la carpeta: los enlaces de entrada pueden venir de cualquiera.
- `resolvedLinks` es el mismo objeto del lab 03: para cada nota, las rutas a las que enlaza ya resueltas. Sus claves son lo que pide `links`.

TODO 4, en `src/main.ts`: importa el bloque y regístralo junto a `companion-list`:
```ts
import { HEALTH_BLOCK, renderHealth } from "./health";
```
```ts
this.registerMarkdownCodeBlockProcessor(HEALTH_BLOCK, (source, el, ctx) => renderHealth(this.app, source, el, ctx));
```
Compila y prueba con el harness:
```bash
pnpm -C $P build | tail -1
$H info | jq -c .codeBlocks
$H render --lang companion-health --source 'folder: domain' | jq -c '.blocks[0].lines'
```
Salida (algo como; tus números):
```text
$ tsc && node esbuild.config.mjs production
["companion-list","companion-health"]
[{"tag":"p","text":"25 notes in domain"},{"tag":"li","text":"done: 3"},{"tag":"li","text":"draft: 19"},{"tag":"li","text":"review: 3"},{"tag":"h6","text":"Orphans"},{"tag":"p","text":"None"}]
```
Para ver una huérfana, crea una nota suelta, mírala y bórrala:
```bash
printf -- '---\nstatus: draft\n---\nSin enlaces.\n' > "$V/domain/Prueba suelta.md"
$H render --lang companion-health --source 'folder: domain' | jq -c '.blocks[0].links'
rm "$V/domain/Prueba suelta.md"
$H render --lang companion-health --source 'status: draft' | jq -c '.blocks[0].lines'
```
Salida:
```text
[{"text":"Prueba suelta","href":"domain/Prueba suelta.md","dataHref":"domain/Prueba suelta.md","cls":["internal-link"]}]
[{"tag":"p","text":"Missing line: folder: <folder>"}]
```

### Paso 4 — La nota Estado del vault

Crea en `maps/` la nota `Estado del vault`: el punto de partida de tu revisión semanal. No se publica (`publish: false`): es para ti. Un ejemplo, que adaptas con tus mapas:
````markdown
---
publish: false
type: moc
---
# Estado del vault

La revisión de cada semana empieza aquí: cuántas notas tengo, en qué estado y cuáles se han quedado sin enlaces. Una huérfana se enlaza desde su mapa ([[Mapa del cielo]] o [[Mapa del equipo y la preparación]]) o se borra.

## Notas del dominio

```companion-health
folder: domain
```

## Mapas

```companion-health
folder: maps
```
````
Recarga el plugin en Obsidian (**Settings → Community plugins**, desactiva y activa **Vault Companion**) y abre la nota en vista de lectura: algo como `25 notes in domain`, la lista por status y **Orphans** con `None`. El bloque de `maps` puede mostrar huérfanas: mapas que no enlazan a nada ni nadie enlaza. Enlázalos desde esta nota, como en el ejemplo hace `Estado del vault` con sus mapas, o desde `Home.md`. Comprueba:
```bash
vaultcheck blocks $V --lang companion-health | jq -c .
vaultcheck prop $V "Estado del vault" publish
```
Salida:
```text
{"file":"maps/Estado del vault.md","lang":"companion-health","code":"folder: domain\n"}
{"file":"maps/Estado del vault.md","lang":"companion-health","code":"folder: maps\n"}
false
```

### Paso 5 — Lint, versión 1.1.0 y CHANGELOG (TODO 5)

```bash
pnpm -C $P lint 2>&1 | grep -B1 error
```
Salida (algo como; cambia la línea):
```text
/bc-obsidian/bootcamp/week-20-proyecto_integrador/3-proyecto/starter/.obsidian/plugins/vault-companion/src/health.ts
  24:5  error  Unsafe assignment of an `any` value  @typescript-eslint/no-unsafe-assignment
```
`frontmatter` es `any` en los tipos de Obsidian: el YAML puede tener cualquier cosa. Guardarlo en un campo `unknown` sin decirlo es justo lo que la regla vigila. Escribe `status: app.metadataCache.getFileCache(file)?.frontmatter?.status as unknown,`: `unknown` obliga a `summarizeVault` a comprobar el tipo antes de usarlo, y ya lo hace (`typeof note.status === "string"`). `pnpm -C $P lint` queda sin errores (el aviso de `settings.ts` de la semana 19 sigue).

La versión: una función nueva que no cambia nada de lo anterior es un cambio **menor** (teoría [04](../1-teoria/04-cerrar-y-presentar.md)):
```bash
cd $P
jq '.version = "1.1.0"' manifest.json > manifest.tmp && mv manifest.tmp manifest.json
jq '.version = "1.1.0"' package.json > package.tmp && mv package.tmp package.json
jq --slurpfile m manifest.json '. + {($m[0].version): $m[0].minAppVersion}' versions.json > versions.tmp && mv versions.tmp versions.json
jq -r .version manifest.json package.json
cat versions.json
cd /bc-obsidian
```
Salida:
```text
1.1.0
1.1.0
{
  "1.0.0": "1.15.0",
  "1.1.0": "1.15.0"
}
```
Completa `CHANGELOG.md` (TODO 5): en `1.1.0`, el bloque nuevo; en `1.0.0`, lo que ya tenía el plugin. En inglés y para quien usa el plugin. Y añade al `README.md` del plugin una sección **The companion-health code block**, como la de `companion-list`: el bloque de ejemplo y qué muestra.

### Paso 6 — El README del repositorio (TODO 6)

Completa `.github/README.md` con las cuatro secciones del starter (teoría [04](../1-teoria/04-cerrar-y-presentar.md#el-readme-del-repositorio)). En **Cómo reconstruir**, una entrada por cada cosa que no está en git: los `main.js` de los community plugins, el build de `vault-companion` (con `pnpm install --frozen-lockfile`), el `data.json` de LiveSync y el `.env` de la API; el [lab 04](../2-practicas/lab-04-copia-y-restauracion/README.md) te dio la lista. Los enlaces al README y al CHANGELOG del plugin van relativos a `.github/`: `../.obsidian/plugins/vault-companion/README.md`. Comprueba:
```bash
grep -n '^## ' $V/.github/README.md
grep -c TODO $V/.github/README.md
```
Salida:
```text
3:## Qué es
9:## Estructura
23:## Cómo reconstruir
44:## vault-companion
0
```
Los números de línea dependen de tu texto.

### Paso 7 — Commits, etiqueta, clon limpio y verificación

Un commit por pieza y la etiqueta en el último, que ya tiene la versión `1.1.0`:
```bash
cd $V
Q=.obsidian/plugins/vault-companion
git add domain maps ':!maps/Estado del vault.md'
git commit -m "feat: notas nuevas del dominio, enlazadas desde sus mapas"
git add $Q/src
git commit -m "feat(plugin): bloque companion-health con resumen puro y tests"
git add "maps/Estado del vault.md"
git commit -m "docs: nota Estado del vault con companion-health"
git add $Q/manifest.json $Q/package.json $Q/versions.json $Q/CHANGELOG.md $Q/README.md
git commit -m "chore(plugin): versión 1.1.0 con CHANGELOG"
git add .github/README.md
git commit -m "docs: README del repositorio con cómo reconstruir el vault"
git tag -a 1.1.0 -m "vault-companion 1.1.0"
git status --short
git log --oneline --decorate -6
```
Salida (algo como; cambian los hashes):
```text
5e68c92 (HEAD -> main, tag: 1.1.0) docs: README del repositorio con cómo reconstruir el vault
1c38ff7 chore(plugin): versión 1.1.0 con CHANGELOG
eb0056c docs: nota Estado del vault con companion-health
2c0ff44 feat(plugin): bloque companion-health con resumen puro y tests
e0a90a0 feat: notas nuevas del dominio, enlazadas desde sus mapas
a372452 (tag: 1.0.0) ci: lint, tests y build del plugin; release al subir una etiqueta
```
`git status --short` no imprime nada. Si hiciste más arreglos en el paso 1, van en sus propios commits (`fix: …`).

El clon limpio, como lo hará el autograding:
```bash
t=$(mktemp -d) && git clone -q . $t/v
git -C $t/v ls-files | grep -E 'main\.js$|node_modules/|livesync/data\.json$|\.env$'
vaultcheck notes $t/v; vaultcheck notes .
cd /bc-obsidian
./scripts/verificar-semana.sh 20 | tail -2
```
Salida (algo como; tus números de notas, iguales entre sí):
```text
44
44

31/31 comprobaciones superadas.
```
`grep` no imprime nada: ni código generado ni secretos en git.

Si tu vault está en GitHub, súbelo con la etiqueta desde la terminal de tu equipo, en la carpeta del vault: `git push origin main 1.1.0`. El flujo **Plugin** crea la release `1.1.0` y la portada del repositorio muestra tu `.github/README.md`. El autograding no lo comprueba.

## Entrega

- `./scripts/verificar-semana.sh 20` con 31/31 en tu repositorio.
- En tu `respuestas-semana-20.md`: qué falló en la auditoría del paso 1 (o "nada") y qué test mata cada mutante de esta semana.
- Una presentación de diez minutos de tu vault (teoría [04](../1-teoria/04-cerrar-y-presentar.md#presentar-sin-exponer)).

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 05 — Una LLM Wiki](../2-practicas/lab-05-llm-wiki/README.md) | [Rúbrica de evaluación](../rubrica-evaluacion.md) → |

[↑ Semana 20](../README.md)
