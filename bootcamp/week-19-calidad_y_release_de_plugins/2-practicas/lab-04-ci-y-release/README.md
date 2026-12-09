# Lab 04 — CI y release con GitHub Actions

⏱ Duración estimada: ~90 min

## Objetivo

Escribir el flujo de GitHub Actions de `hello-vault`, con un job que comprueba cada push y otro que publica una release al subir una etiqueta; reproducir en el laboratorio lo que hace el runner (un clon limpio) y ver cómo atrapa un archivo que olvidaste en el commit.

## Contexto

- CI, clon limpio, `needs`, permisos y releases: [teoría 04](../../1-teoria/04-ci-y-release.md).
- `starter/` es el resultado del lab 03 sin su `.git`: `hello-vault` 0.2.0 con `versions.json`, `version-bump.mjs` y el script `version`.
- GitHub Actions no corre en tu equipo. Lo que sí puedes hacer es lo mismo que el runner: clonar el repositorio en una carpeta vacía y ejecutar los pasos del flujo. El último paso, opcional, lo sube a un repositorio tuyo de GitHub.
- `pnpm install` en una carpeta nueva imprime mucho (progreso, `Update available!`); aquí se muestran las líneas que importan. El aviso de actualización se ignora: el bootcamp fija pnpm 11.28.12.

## Instrucciones

0. Dentro del laboratorio (`docker compose run --rm lab`):
   ```bash
   L=bootcamp/week-19-calidad_y_release_de_plugins/2-practicas/lab-04-ci-y-release
   cp -a $L/starter $L/trabajo
   P=$L/trabajo/.obsidian/plugins/hello-vault
   pnpm -C $P install --frozen-lockfile
   pnpm -C $P build
   cd $L/trabajo
   git init -q -b main
   git config user.name "Ana Prueba"
   git config user.email "ana@example.com"
   git add .
   git commit -qm "chore: hello-vault 0.2.0"
   git tag -a 0.2.0 -m "hello-vault 0.2.0"
   git log --oneline --decorate
   cd /bc-obsidian
   ```
   Salida al final (algo como; cambia el hash):
   ```text
   b1c5d68 (HEAD -> main, tag: 0.2.0) chore: hello-vault 0.2.0
   ```
   En Obsidian: **Open folder as vault** → la carpeta `trabajo` de este lab.

1. **El flujo.** Crea `$L/trabajo/.github/workflows/hello-vault.yml` (la carpeta `.github/workflows` no existe: créala con tu editor o con `mkdir -p $L/trabajo/.github/workflows`):
   ```yaml
   name: hello-vault

   on:
     push:
       branches: [main]
       tags: ["*.*.*"]
     pull_request:

   # Por defecto, solo leer el repositorio.
   permissions:
     contents: read

   defaults:
     run:
       working-directory: .obsidian/plugins/hello-vault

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
           run: test "$GITHUB_REF_NAME" = "$(jq -r .version manifest.json)"
         - name: Crear la release
           env:
             GH_TOKEN: ${{ github.token }}
           run: gh release create "$GITHUB_REF_NAME" main.js manifest.json --title "hello-vault $GITHUB_REF_NAME" --generate-notes
   ```
   Las piezas, de arriba abajo:
   - `on`: se ejecuta con cada push a `main`, con cada etiqueta `x.y.z` y con cada pull request.
   - `permissions: contents: read` para todo el flujo; solo `release` pide `write`.
   - `defaults.run.working-directory`: cada `run` se ejecuta en la carpeta del plugin, no en la raíz del vault.
   - `check`: Node y pnpm con versión exacta, `install --frozen-lockfile`, lint, tests y build.
   - `release`: `needs: check` (espera a que `check` pase), `if` (solo con etiquetas), comprueba que la etiqueta es la versión del manifest y crea la release con `main.js` y `manifest.json`. `GH_TOKEN` es el token del propio flujo, con los permisos del job.

2. **Leerlo como lo lee GitHub.** Un error de sangría en YAML cambia el significado sin dar error. Pásalo a JSON y mira la estructura:
   ```bash
   W=$L/trabajo/.github/workflows/hello-vault.yml
   vaultcheck yaml $W | jq -c '.true | keys'
   vaultcheck yaml $W | jq -c '.jobs | to_entries[] | {job: .key, needs: .value.needs, run: [.value.steps[].run // empty]}'
   git -C $L/trabajo add .github
   git -C $L/trabajo commit -qm "ci: lint, tests, build y release de hello-vault"
   git -C $L/trabajo log --oneline --decorate
   ```
   Salida (algo como; cambian los hashes):
   ```text
   ["pull_request","push"]
   {"job":"check","needs":null,"run":["pnpm install --frozen-lockfile","pnpm lint","pnpm test","pnpm build"]}
   {"job":"release","needs":"check","run":["pnpm install --frozen-lockfile","pnpm build","test \"$GITHUB_REF_NAME\" = \"$(jq -r .version manifest.json)\"","gh release create \"$GITHUB_REF_NAME\" main.js manifest.json --title \"hello-vault $GITHUB_REF_NAME\" --generate-notes"]}
   2989b3c (HEAD -> main) ci: lint, tests, build y release de hello-vault
   b1c5d68 (tag: 0.2.0) chore: hello-vault 0.2.0
   ```
   La clave es `.true` y no `.on`: el lector de YAML de `vaultcheck` entiende `on` como el booleano *true*. GitHub lo lee como texto.

3. **Lo que hace el runner.** Un clon limpio en una carpeta temporal, sin tu `node_modules` ni tu `main.js`, y los mismos cuatro pasos:
   ```bash
   CI=$(mktemp -d)
   git clone -q $L/trabajo $CI
   cd $CI/.obsidian/plugins/hello-vault
   pnpm install --frozen-lockfile && pnpm lint && pnpm test && pnpm build
   cd /bc-obsidian
   ```
   Las líneas que importan (algo como):
   ```text
   ✓ Lockfile passes supply-chain policies (300 entries in 2.6s)
   …
   Done in 2.7s using pnpm v11.28.12
   $ eslint .
   $ node --test
   ✔ toggleTask convierte un elemento de lista en tarea (0.688948ms)
   …
   ℹ tests 7
   ℹ pass 7
   ℹ fail 0
   …
   $ tsc && node esbuild.config.mjs production
   ```

4. **El archivo olvidado.** Añade un aviso nuevo con su test. Crea `$P/src/messages.ts`:
   ```ts
   // Texto del aviso de Count notes: "1 note", no "1 notes".
   export function notesMessage(total: number): string {
     return `${total} ${total === 1 ? "note" : "notes"} in this vault`;
   }
   ```
   y `$P/src/messages.test.ts`:
   ```ts
   import assert from "node:assert/strict";
   import { test } from "node:test";
   import { notesMessage } from "./messages.ts";

   test("notesMessage usa singular con una nota", () => {
     assert.equal(notesMessage(1), "1 note in this vault");
     assert.equal(notesMessage(12), "12 notes in this vault");
   });
   ```
   En `$P/src/main.ts`, añade el import encima del de `./text.ts`:
   ```ts
   import { notesMessage } from "./messages.ts";
   ```
   y en `countNotes()` cambia `new Notice(`${total} notes in this vault`);` por:
   ```ts
   new Notice(notesMessage(total));
   ```
   Ahora prueba, compila y haz el commit… olvidando `messages.ts`:
   ```bash
   pnpm -C $P test
   pnpm -C $P build
   cd $L/trabajo
   git add .obsidian/plugins/hello-vault/src/main.ts .obsidian/plugins/hello-vault/src/messages.test.ts
   git commit -qm "feat: singular en el aviso de Count notes"
   git status --short
   cd /bc-obsidian
   ```
   En tu carpeta todo pasa (`ℹ tests 8`, `ℹ pass 8` y el build), y `git status` avisa:
   ```text
   ?? .obsidian/plugins/hello-vault/src/messages.ts
   ```
   Repite lo que haría el runner con ese commit:
   ```bash
   CI=$(mktemp -d)
   git clone -q $L/trabajo $CI
   cd $CI/.obsidian/plugins/hello-vault
   pnpm install --frozen-lockfile && pnpm build
   cd /bc-obsidian
   ```
   Salida al final:
   ```text
   $ tsc && node esbuild.config.mjs production
   src/main.ts(3,30): error TS2307: Cannot find module './messages.ts' or its corresponding type declarations.
   src/messages.test.ts(3,30): error TS2307: Cannot find module './messages.ts' or its corresponding type declarations.
   [ELIFECYCLE] Command failed with exit code 2.
   ```
   En GitHub, `check` saldría en rojo y, si fuera una etiqueta, `release` no se ejecutaría. Arréglalo:
   ```bash
   git -C $L/trabajo add .obsidian/plugins/hello-vault/src/messages.ts
   git -C $L/trabajo commit -qm "fix: messages.ts, que faltaba en el commit"
   ```
   y repite el bloque del paso 3: lint sin hallazgos, `ℹ tests 8`, `ℹ pass 8` y el build.

5. **Preparar la release.** El aviso en singular es nuevo: versión menor.
   ```bash
   cd $P
   pnpm version minor --tag-version-prefix="" --message "chore: versión %s"
   pnpm build
   GITHUB_REF_NAME=0.3.0 bash -c 'test "$GITHUB_REF_NAME" = "$(jq -r .version manifest.json)"'; echo "0.3.0: $?"
   GITHUB_REF_NAME=v0.3.0 bash -c 'test "$GITHUB_REF_NAME" = "$(jq -r .version manifest.json)"'; echo "v0.3.0: $?"
   cd /bc-obsidian
   ```
   Salida:
   ```text
   $ node version-bump.mjs && git add manifest.json versions.json
   Version bumped successfully:
   hello-vault: 0.2.0 → 0.3.0
   $ tsc && node esbuild.config.mjs production
   0.3.0: 0
   v0.3.0: 1
   ```
   Las dos líneas finales simulan el paso **La etiqueta coincide con manifest.json** del job `release`: con la etiqueta `0.3.0` sale `0` (pasa) y con `v0.3.0`, `1` (el job se detiene antes de publicar algo que Obsidian no encontraría). Junta los archivos que `gh release create` adjuntaría:
   ```bash
   REL=$(mktemp -d)
   cp $P/main.js $P/manifest.json $REL/
   ls $REL
   git -C $L/trabajo log --oneline --decorate -3
   ```
   Salida (algo como; cambian los hashes):
   ```text
   main.js
   manifest.json
   f8156ab (HEAD -> main, tag: 0.3.0) chore: versión 0.3.0
   c69a8dc fix: messages.ts, que faltaba en el commit
   e4ad6bc feat: singular en el aviso de Count notes
   ```

6. **Opcional: en GitHub.** Si tienes `gh` con sesión iniciada en tu equipo (`gh auth status`), en la terminal de tu equipo, fuera del contenedor, desde la raíz del repositorio `bc-obsidian`:
   ```bash
   cd bootcamp/week-19-calidad_y_release_de_plugins/2-practicas/lab-04-ci-y-release/trabajo
   gh repo create hello-vault-lab --private --source=. --push
   git push origin 0.3.0
   gh run list --limit 3
   ```
   `gh run list` muestra algo como una ejecución de `hello-vault` para `main` y otra para `0.3.0`, primero `in_progress` y luego `completed`/`success`. Cuando termine la de `0.3.0`:
   ```bash
   gh release view 0.3.0
   ```
   Algo como: el título `hello-vault 0.3.0`, las notas generadas con los commits y `main.js` y `manifest.json` en *ASSETS*. En el navegador, `https://github.com/<tu-cuenta>/hello-vault-lab/actions` muestra los dos jobs; abre la ejecución de `main` y verás `release` marcado como omitido (*skipped*), porque no era una etiqueta.

## Criterios de éxito

- [ ] `hello-vault.yml` tiene `check` y `release`, con `needs: check`, `if` de etiquetas y `contents: write` solo en `release` (pasos 1 y 2)
- [ ] El clon limpio del paso 3 pasa lint, tests y build
- [ ] Viste fallar el clon limpio con `messages.ts` sin commit, y pasar después (paso 4)
- [ ] `git tag` muestra `0.2.0` y `0.3.0`, y sabes por qué `v0.3.0` detendría la release (paso 5)
- [ ] Sabes explicar por qué "en mi equipo funciona" no basta

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 03 — Versiones, manifest y versions.json](../lab-03-versiones-y-manifest/README.md) | [Lab 05 — Depurar una release](../lab-05-depurar-una-release/README.md) → |

[↑ Semana 19](../../README.md)
