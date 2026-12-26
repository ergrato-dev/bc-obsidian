# Proyecto Semana 19 — vault-companion: tests, CI y release

⏱ Duración estimada: 4 h

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Declara el uso de IA.** Tu entrega incluye un archivo `USO-IA.md`, también si no usaste IA. Sin él
> no se evalúa. Copia la [plantilla](../../../docs/plantillas/USO-IA.md) y lee la [política de uso de IA](../../../docs/uso-de-ia.md).
<!-- uso-ia:fin -->

## Objetivo

Que `vault-companion` pueda publicarse sin miedo. Separas su lógica en un archivo que se prueba fuera de Obsidian, le escribes tests que atrapan errores de verdad, le pasas el lint de la revisión de plugins, preparas la versión `1.0.0` con su licencia y su README, y escribes el flujo de GitHub Actions que comprueba cada cambio y publica la release al subir una etiqueta.

## Contexto

- Partes del vault de la semana 18, **con su repositorio git** y el plugin con su editor y su bloque `companion-list`.
- El starter trae dos archivos nuevos en `.obsidian/plugins/vault-companion/src/`: `logic.ts` (TODOs 1 a 5, con las firmas que usa el autograding) y `logic.test.ts` (TODO 6, con dos tests de ejemplo).
- `3-proyecto/mutantes/` tiene seis versiones de `logic.ts`, cada una con un error en una función. El autograding ejecuta tus tests con cada una: **tus tests tienen que fallar con todas**. Puedes leerlas y ejecutarlas tú (paso 3).
- La lógica es la de las semanas 17 y 18, movida de sitio. El autograding también comprueba con `scripts/plugin-harness.cjs` que el plugin se comporta igual que antes.

## Requisitos

| # | Requisito | Lo comprueba |
|---|---|---|
| 1 | El vault de la semana 18 está completo: 21 notas o más en `domain/`, sin enlaces rotos, y el plugin conserva comandos, panel, extensión del editor y `companion-list` | autograding |
| 2 | `eslint` 10.15.0, `eslint-plugin-obsidianmd` 0.5.1, `typescript-eslint` 8.73.0 y `@types/node` 24.19.2 exactos en `devDependencies`; el plugin compila con `strict` | autograding |
| 3 | `src/logic.ts` exporta `nextStatus`, `linkableSelection`, `parseFilters`, `matchesFilter` y `findWikilinks` sin la API de Obsidian, y `main.ts`, `editor.ts` y `codeblock.ts` la usan sin cambiar su comportamiento | autograding |
| 4 | `pnpm test` (`node --test`): 10 tests o más, todos en verde, y los seis mutantes muertos | autograding |
| 5 | `pnpm lint` (`eslint .` con `obsidianmd.configs.recommended`) sin errores; `manifest.json` y `LICENSE` sin avisos; `README.md` del plugin | autograding |
| 6 | `package.json` y `manifest.json` en `1.0.0` (o mayor) y `versions.json` con esa versión y su `minAppVersion` | autograding |
| 7 | `.github/workflows/plugin.yml` con `check` (install, lint, test, build) y `release` (solo etiquetas, `needs`, único con `contents: write`), versiones exactas | autograding |
| 8 | Todo en git, etiqueta `1.0.0` en el commit que la publica, árbol limpio, 21 commits o más con formato `tipo: texto` | autograding |
| 9 | Tests que documentan cada función, README del plugin útil para otra persona | instructor |

## Paso a paso

### Paso 0 — Traer tu vault de la semana 18

En la raíz del repositorio, en la terminal de tu equipo:
```bash
cp -a bootcamp/week-18-editor_codemirror_y_postprocessors/3-proyecto/starter/. bootcamp/week-19-calidad_y_release_de_plugins/3-proyecto/starter/
```
(sin salida)

Tu vault de la 18 no tiene `logic.ts` ni `logic.test.ts`, así que nada se pisa. Todo lo siguiente ocurre **en el laboratorio**:
```bash
docker compose run --rm lab
```
Dentro del contenedor:
```bash
V=bootcamp/week-19-calidad_y_release_de_plugins/3-proyecto/starter
P=$V/.obsidian/plugins/vault-companion
H="node scripts/plugin-harness.cjs $P $V"
git -C $V status --short
./scripts/verificar-semana.sh 19 | grep superadas
```
Salida:
```text
?? .obsidian/plugins/vault-companion/src/logic.test.ts
?? .obsidian/plugins/vault-companion/src/logic.ts
2/25 comprobaciones superadas.
```
Solo pasan las notas y los enlaces: `logic.test.ts` importa `node:test`, que `tsc` aún no conoce, y el plugin no compila. Abre `bootcamp/week-19-calidad_y_release_de_plugins/3-proyecto/starter` como vault en Obsidian (**Manage vaults…** → **Open folder as vault**).

### Paso 1 — Herramientas: tipos de Node, ESLint y scripts

1. Instala las dependencias de calidad:
   ```bash
   pnpm -C $P add -D --save-exact eslint@10.15.0 eslint-plugin-obsidianmd@0.5.1 typescript-eslint@8.73.0 @types/node@24.19.2
   ```
   Las últimas líneas (el tiempo varía):
   ```text
   devDependencies:
   + @codemirror/state 6.7.6
   + @codemirror/view 6.43.13 (6.44.2 is available)
   + @types/node 24.19.2 (26.6.11 is available)
   + esbuild 0.28.1 (0.28.2 is available)
   + eslint 10.15.0 (10.16.0 is available)
   + eslint-plugin-obsidianmd 0.5.1 (0.6.0 is available)
   + obsidian 1.14.4
   + typescript 5.9.3 (7.0.2 is available)
   + typescript-eslint 8.73.0

   Done in 6.1s using pnpm v11.28.12
   ```
   Antes de esas líneas aparece `[WARN] Issues with peer dependencies found`: es el aviso de ESLint 10 que leíste en el lab 02.

2. Compila y lee el error:
   ```bash
   pnpm -C $P build
   ```
   ```text
   $ tsc && node esbuild.config.mjs production
   src/logic.test.ts(1,20): error TS2307: Cannot find module 'node:assert/strict' or its corresponding type declarations.
   src/logic.test.ts(2,22): error TS2307: Cannot find module 'node:test' or its corresponding type declarations.
   src/logic.test.ts(3,42): error TS5097: An import path can only end with a '.ts' extension when 'allowImportingTsExtensions' is enabled.
   [ELIFECYCLE] Command failed with exit code 2.
   ```
   Dos arreglos en `$P/tsconfig.json`, como en el lab 01: `"types": ["node"]` en lugar de `"types": []`, y debajo de `"isolatedModules": true,`:
   ```json
   "allowImportingTsExtensions": true,
   ```

3. En `$P/package.json`, añade dos scripts en `"scripts"`, después de `"dev"` (con coma al final de la línea de `"dev"`):
   ```json
   "test": "node --test",
   "lint": "eslint ."
   ```

4. Crea `$P/eslint.config.mjs` como en el lab 02, con el bloque de los tests incluido:
   ```js
   import { defineConfig, globalIgnores } from "eslint/config";
   import obsidianmd from "eslint-plugin-obsidianmd";

   export default defineConfig([
     // main.js es el resultado de esbuild y esbuild.config.mjs corre en Node: no son código del plugin.
     globalIgnores(["node_modules", "main.js", "esbuild.config.mjs"]),
     ...obsidianmd.configs.recommended,
     {
       languageOptions: {
         parserOptions: {
           // Las reglas que usan tipos necesitan el proyecto de TypeScript; este archivo no está en tsconfig.json.
           projectService: { allowDefaultProject: ["eslint.config.*"] },
         },
       },
     },
     {
       // test() de node:test devuelve una promesa que el propio runner espera: no queda suelta.
       files: ["**/*.test.ts"],
       rules: { "@typescript-eslint/no-floating-promises": "off" },
     },
   ]);
   ```

5. Comprueba las tres herramientas:
   ```bash
   pnpm -C $P build
   pnpm -C $P test | grep -E '^(✔|✖)|^ℹ (tests|pass|fail)'
   pnpm -C $P lint
   ```
   El build pasa (`$ tsc && node esbuild.config.mjs production`). Los dos tests del starter fallan, porque `logic.ts` aún devuelve valores de relleno:
   ```text
   ✖ nextStatus avanza draft a review (1.014384ms)
   ✖ parseFilters lee una línea clave: valor (0.905207ms)
   ℹ tests 2
   ℹ pass 0
   ℹ fail 2
   ✖ failing tests:
   ✖ nextStatus avanza draft a review (1.014384ms)
   ✖ parseFilters lee una línea clave: valor (0.905207ms)
   ```
   Y el lint encuentra problemas en el código de las semanas 16 a 18 (rutas acortadas con `…`):
   ```text
   $ eslint .

   …/.obsidian/plugins/vault-companion/manifest.json
     6:18  warning  Plugin description must not include the word "Obsidian"; it is implied by the plugin directory  obsidianmd/validate-manifest

   …/.obsidian/plugins/vault-companion/src/codeblock.ts
     10:33  error  'prop' will use Object's default stringification format ('[object Object]') when stringified  @typescript-eslint/no-base-to-string

   …/.obsidian/plugins/vault-companion/src/main.ts
     118:5  error  Unsafe assignment of an `any` value  @typescript-eslint/no-unsafe-assignment

   …/.obsidian/plugins/vault-companion/src/settings.ts
     16:14  warning  This PluginSettingTab does not implement getSettingDefinitions(); its settings will not appear in Obsidian's settings search for users on 1.13.0 or later. Consider adopting the declarative settings API  obsidianmd/settings-tab/prefer-setting-definitions

   ✖ 4 problems (2 errors, 2 warnings)
   ```
   Los arreglas en el paso 4; el de `codeblock.ts` desaparece solo en el paso 2.

### Paso 2 — La lógica pura (TODOs 1 a 5)

Cada TODO de `logic.ts` describe una función; casi todas ya existen en tu plugin y solo cambian de sitio. Escribe cada una sin imports: ni `obsidian` ni `@codemirror/*`.

1. **TODO 1, `nextStatus`.** Sale de `main.ts`: el objeto `NEXT_STATUS` y la línea de `advance-status` que lo consulta. Devuelve `null` cuando no hay siguiente.
2. **TODO 2, `linkableSelection`.** Muévela tal cual desde `editor.ts`.
3. **TODO 3, `parseFilters`.** Es el bucle del principio de `renderList` en `codeblock.ts`, pero en vez de escribir el error en el bloque, **lanza** `new Error(`Invalid line: ${line}`)`.
4. **TODO 4, `matchesFilter`.** Es `matches` de `codeblock.ts`, con datos en vez de `app` y `file`: la ruta y el frontmatter. Ojo con lo que el lint marcó en `codeblock.ts`: `String(prop)` de un objeto da `[object Object]`. Compara solo texto, números y booleanos.
5. **TODO 5, `findWikilinks`.** El `matchAll` de `build` en `editor.ts`, devolviendo `{ from, to, target }` por enlace: `m.index`, `m.index + m[0].length` y el grupo 1 sin espacios.

Comprueba cada función desde Node, sin tests todavía:
   ```bash
   node --input-type=module -e "
   const { parseFilters, findWikilinks, matchesFilter } = await import('./$P/src/logic.ts');
   console.log(parseFilters('folder: domain\nstatus: draft'));
   console.log(findWikilinks('Ver [[Luna|la Luna]] y [[#Arriba]]'));
   console.log(matchesFilter('domain-old/Luna.md', undefined, 'folder', 'domain'));
   "
   ```
Salida:
```text
[ [ 'folder', 'domain' ], [ 'status', 'draft' ] ]
[
  { from: 4, to: 20, target: 'Luna' },
  { from: 23, to: 34, target: '' }
]
false
```

Ahora conecta el plugin con la lógica, sin cambiar lo que hace:

- **`main.ts`**: borra `NEXT_STATUS`; importa `linkableSelection` y `nextStatus` desde `"./logic.ts"` (y quita `linkableSelection` del import de `./editor`); en `advance-status`, `const next = nextStatus(status);`.
- **`editor.ts`**: borra `WIKILINK` y `linkableSelection`; importa `findWikilinks` desde `"./logic.ts"` y recorre `findWikilinks(state.doc.toString())` en `build`, con `link.from`, `link.to` y `link.target`.
- **`codeblock.ts`**: borra `matches` y el bucle; llama a `parseFilters` dentro de un `try`/`catch` que, si lanza, escribe `(error as Error).message` en un `<p>` y termina; filtra con `matchesFilter(f.path, app.metadataCache.getFileCache(f)?.frontmatter, k, v)`.

El autograding comprueba que los tres archivos importan `./logic.ts` y que ya no contienen `NEXT_STATUS` ni `matchAll`. Compila y prueba el bloque con el harness:
   ```bash
   pnpm -C $P build
   $H render --lang companion-list --source "status: no-existe" 2>/dev/null | jq -c ".blocks[0].lines"
   $H render --lang companion-list --source "esto no" 2>/dev/null | jq -c ".blocks[0].lines"
   ```
Salida:
```text
$ tsc && node esbuild.config.mjs production
[{"tag":"p","text":"No notes."}]
[{"tag":"p","text":"Invalid line: esto no"}]
```
Los dos tests del starter ya pasan: `pnpm -C $P test` da `ℹ pass 2`. En Obsidian, recarga el plugin (**Settings → Community plugins**, desactivar y activar **Vault Companion**) y comprueba que tu bloque `companion-list`, las marcas de enlaces sin resolver y **Advance note status** siguen igual.

### Paso 3 — Tests que matan mutantes (TODO 6)

Ejecuta los seis mutantes contra tus tests actuales. Cada vuelta copia `src/` a una carpeta temporal, pone el mutante en lugar de tu `logic.ts` (el mutante importa tu original como `logic.orig.ts` y solo cambia una función) y ejecuta `node --test`:
```bash
M=bootcamp/week-19-calidad_y_release_de_plugins/3-proyecto/mutantes
for m in $M/*.ts; do
  t=$(mktemp -d)
  cp -r $P/src $P/package.json $t/
  mv $t/src/logic.ts $t/src/logic.orig.ts
  cp $m $t/src/logic.ts
  if (cd $t && node --test >/dev/null 2>&1); then echo "VIVO    $(basename $m)"; else echo "muerto  $(basename $m)"; fi
done
```
Con los dos tests del starter:
```text
VIVO    01-status-done.ts
VIVO    02-seleccion-varias-lineas.ts
VIVO    03-filtro-sin-error.ts
VIVO    04-carpeta-por-prefijo.ts
VIVO    05-listas-ignoradas.ts
VIVO    06-destino-con-alias.ts
```
Todos vivos. Lee cada mutante: el comentario de la primera línea dice qué error tiene. Luego escribe en `logic.test.ts` (TODO 6) los tests que faltan, uno por comportamiento de los comentarios de `logic.ts`. Una guía de casos:

| Función | Casos |
|---|---|
| `nextStatus` | `draft`, `review`, `done`, un texto desconocido, `undefined` y un valor que no es texto |
| `linkableSelection` | una palabra, texto con espacios a los lados, vacío, solo espacios, dos líneas, corchetes |
| `parseFilters` | varias líneas con una vacía, un bloque vacío, una línea inválida (`assert.throws` con `message`) |
| `matchesFilter` | `folder` con y sin `/` final, `domain-old/`, property de texto, número, lista, ausente y objeto |
| `findWikilinks` | enlace simple, con alias, con encabezado (comprueba `from` y `to`), `[[#Encabezado]]` y texto sin enlaces |

Repite el bucle hasta que salga:
```text
muerto  01-status-done.ts
muerto  02-seleccion-varias-lineas.ts
muerto  03-filtro-sin-error.ts
muerto  04-carpeta-por-prefijo.ts
muerto  05-listas-ignoradas.ts
muerto  06-destino-con-alias.ts
```
y comprueba el total:
```bash
pnpm -C $P test | grep -E '^ℹ (tests|pass|fail)'
```
Algo como (diez tests o más):
```text
ℹ tests 12
ℹ pass 12
ℹ fail 0
```

### Paso 4 — El lint en verde

```bash
pnpm -C $P lint
```

Lo que queda del paso 1 y cómo resolverlo:

- **`no-unsafe-assignment` en `main.ts`** (`loadSettings`): `loadData()` devuelve `any`. Dale un tipo antes de usarlo:
   ```ts
   const saved = (await this.loadData()) as Partial<CompanionSettings> | null;
   this.settings = Object.assign({}, DEFAULT_SETTINGS, saved);
   ```
- **`no-base-to-string` en `codeblock.ts`**: si hiciste el paso 2, ya no está.
- **`validate-manifest`**: la descripción no lleva "Obsidian". Lo arreglas en el paso 5.
- **`prefer-setting-definitions`** en `settings.ts` es un aviso: Obsidian 1.13 añadió una API declarativa de ajustes que hace que aparezcan en la búsqueda de **Settings**. Migrar a ella queda fuera de esta semana; el aviso se queda, y sabes por qué.

Si un test tuyo aparece con `no-floating-promises`, revisa que el bloque de `files: ["**/*.test.ts"]` está en `eslint.config.mjs`. Después del paso 5, `pnpm -C $P lint` muestra solo el aviso de `settings.ts` (`✖ 1 problem (0 errors, 1 warning)`) y termina con código 0.

### Paso 5 — Versión 1.0.0, licencia y README

1. En `$P/manifest.json`: `"version": "1.0.0"` y una `description` sin "Obsidian" que diga qué hace hoy el plugin. Por ejemplo:
   ```json
   "description": "Captures to the inbox, inserts dates, links selections and lists notes by property in a knowledge vault.",
   ```
2. En `$P/package.json`: `"version": "1.0.0"`.
3. Crea `$P/versions.json`:
   ```json
   {
     "1.0.0": "1.15.0"
   }
   ```
4. Crea `$P/LICENSE` con el texto de la licencia MIT, cambiando el año y el nombre por los tuyos. Es la plantilla de [choosealicense.com/licenses/mit](https://choosealicense.com/licenses/mit/): copia el texto completo de esa página.
5. Crea `$P/README.md` en inglés, para alguien que no conoce el plugin: qué hace, la lista de comandos, cómo se escribe un bloque `companion-list`, y cómo se desarrolla (`pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm test`, `pnpm build`) y se publica (paso 7).

Comprueba manifest y licencia con su regla, y que las tres versiones coinciden:
   ```bash
   (cd $P && pnpm exec eslint manifest.json LICENSE; echo "exit $?")
   (cd $P && v=$(jq -r .version manifest.json) && test "$(jq -r .version package.json)" = "$v" && jq -e --arg v "$v" --slurpfile m manifest.json '.[$v] == $m[0].minAppVersion' versions.json)
   ```
Salida:
```text
exit 0
true
```

### Paso 6 — El flujo de GitHub Actions

Crea `$V/.github/workflows/plugin.yml` (junto a `publish.yml` de la semana 14). Es el del lab 04 con dos cambios: la carpeta del plugin y `paths`, para que un cambio en una nota no ejecute el flujo del plugin:
```yaml
name: Plugin

on:
  push:
    branches: [main]
    # Una etiqueta como 1.0.0 publica una release. GitHub no aplica paths a las etiquetas.
    tags: ["*.*.*"]
    paths:
      - ".obsidian/plugins/vault-companion/**"
      - ".github/workflows/plugin.yml"
  pull_request:
    paths:
      - ".obsidian/plugins/vault-companion/**"
      - ".github/workflows/plugin.yml"

# Por defecto, solo leer: el job release pide escribir para él solo.
permissions:
  contents: read

defaults:
  run:
    working-directory: .obsidian/plugins/vault-companion

jobs:
  check:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v6.1.0
      - uses: pnpm/action-setup@v6.1.0
        with:
          version: 11.28.12
      - uses: actions/setup-node@v7.1.0
        with:
          node-version: 24.22.3
      - run: pnpm install --frozen-lockfile
      - run: pnpm lint
      - run: pnpm test
      - run: pnpm build

  release:
    # Solo con una etiqueta, y solo si check pasó: una release nunca sale de código que falla.
    needs: check
    if: startsWith(github.ref, 'refs/tags/')
    runs-on: ubuntu-24.04
    permissions:
      contents: write
    steps:
      - uses: actions/checkout@v6.1.0
      - uses: pnpm/action-setup@v6.1.0
        with:
          version: 11.28.12
      - uses: actions/setup-node@v7.1.0
        with:
          node-version: 24.22.3
      - run: pnpm install --frozen-lockfile
      - run: pnpm build
      - name: La etiqueta coincide con manifest.json
        # Obsidian descarga la release cuyo nombre es la version del manifest: si no coinciden, nadie la encuentra.
        run: test "$GITHUB_REF_NAME" = "$(jq -r .version manifest.json)"
      - name: Crear la release
        env:
          GH_TOKEN: ${{ github.token }}
        run: gh release create "$GITHUB_REF_NAME" main.js manifest.json --title "vault-companion $GITHUB_REF_NAME" --generate-notes
```
Compruébalo como lo leería GitHub:
```bash
W=$V/.github/workflows/plugin.yml
vaultcheck yaml $W | jq -c '{on: .true | keys, permissions, check: [.jobs.check.steps[].run // empty], release: (.jobs.release | {needs, "if": .["if"], permissions})}'
vaultcheck yaml $W | jq -r '[.jobs[].steps[].uses // empty] | unique[]'
```
Salida:
```text
{"on":["pull_request","push"],"permissions":{"contents":"read"},"check":["pnpm install --frozen-lockfile","pnpm lint","pnpm test","pnpm build"],"release":{"needs":"check","if":"startsWith(github.ref, 'refs/tags/')","permissions":{"contents":"write"}}}
actions/checkout@v6.1.0
actions/setup-node@v7.1.0
pnpm/action-setup@v6.1.0
```

### Paso 7 — Commits, etiqueta y verificación

Un commit por pieza y la etiqueta al final, en el commit que ya contiene el flujo (si la etiqueta apunta a un commit sin `plugin.yml`, GitHub no tiene flujo que ejecutar para ella):
```bash
cd $V
Q=.obsidian/plugins/vault-companion
git add $Q/src/logic.ts $Q/src/editor.ts $Q/src/codeblock.ts $Q/src/main.ts $Q/tsconfig.json
git commit -m "refactor(plugin): lógica pura en src/logic.ts"
git add $Q/package.json $Q/pnpm-lock.yaml $Q/eslint.config.mjs $Q/src/logic.test.ts
git commit -m "test(plugin): tests con node:test y lint con eslint-plugin-obsidianmd"
git add $Q/manifest.json $Q/versions.json $Q/LICENSE $Q/README.md
git commit -m "chore(plugin): versión 1.0.0, licencia y README"
git add .github/workflows/plugin.yml
git commit -m "ci: lint, tests y build del plugin; release al subir una etiqueta"
git tag -a 1.0.0 -m "vault-companion 1.0.0"
```
Comprueba:
```bash
git log --oneline --decorate -4
git show 1.0.0:.obsidian/plugins/vault-companion/manifest.json | jq -r .version
cd /bc-obsidian
./scripts/verificar-semana.sh 19 | tail -2
```
Salida (algo como; cambian los hashes):
```text
9226230 (HEAD -> main, tag: 1.0.0) ci: lint, tests y build del plugin; release al subir una etiqueta
b2ebba4 chore(plugin): versión 1.0.0, licencia y README
8eec785 test(plugin): tests con node:test y lint con eslint-plugin-obsidianmd
58d16b6 refactor(plugin): lógica pura en src/logic.ts
1.0.0

25/25 comprobaciones superadas.
```

Si tu vault está en GitHub (semana 14), súbelo con la etiqueta desde la terminal de tu equipo, en la carpeta del vault: `git push origin main 1.0.0`. En la pestaña **Actions** de tu repositorio verás el flujo **Plugin** dos veces: en `main` solo con `check`, y en `1.0.0` con `check` y `release`; en **Releases**, `vault-companion 1.0.0` con `main.js` y `manifest.json`. El autograding no lo comprueba.

## Entrega

- `./scripts/verificar-semana.sh 19` con 25/25 en tu repositorio.
- En tu `respuestas-semana-19.md`, una línea por mutante: qué test lo mata y por qué.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 05 — Depurar una release](../2-practicas/lab-05-depurar-una-release/README.md) | [Rúbrica de evaluación](../rubrica-evaluacion.md) → |

[↑ Semana 19](../README.md)
