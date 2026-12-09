# Lab 02 — Lint con ESLint y las reglas de Obsidian

⏱ Duración estimada: ~90 min

## Objetivo

Pasar a `hello-vault` el mismo lint que usa la revisión de plugins de Obsidian, leer cada hallazgo, arreglarlo o justificar por qué la regla no aplica, y provocar dos reglas más: una de seguridad y una que se arregla sola.

## Contexto

- ESLint, `eslint-plugin-obsidianmd` y cómo leer un hallazgo: [teoría 02](../../1-teoria/02-lint-y-reglas-de-obsidian.md).
- `starter/` es el resultado del lab 01: `src/text.ts`, `src/text.test.ts` con 7 tests y `@types/node`.
- Las rutas de la salida de ESLint son absolutas dentro del contenedor (`/bc-obsidian/bootcamp/…/trabajo/.obsidian/…`); aquí se muestran desde `trabajo/`.

## Instrucciones

0. Dentro del laboratorio (`docker compose run --rm lab`):
   ```bash
   L=bootcamp/week-19-calidad_y_release_de_plugins/2-practicas/lab-02-lint-con-eslint
   cp -a $L/starter $L/trabajo
   P=$L/trabajo/.obsidian/plugins/hello-vault
   pnpm -C $P install --frozen-lockfile
   pnpm -C $P build
   pnpm -C $P test
   ```
   El build termina con `$ tsc && node esbuild.config.mjs production` y los tests con `ℹ pass 7` y `ℹ fail 0`. En Obsidian: **Open folder as vault** → la carpeta `trabajo` de este lab.

1. **Instalar ESLint.** Tres paquetes, con versión exacta:
   ```bash
   pnpm -C $P add -D --save-exact eslint@10.15.0 eslint-plugin-obsidianmd@0.5.1 typescript-eslint@8.73.0
   ```
   Salida (el tiempo varía):
   ```text
   [WARN] Issues with peer dependencies found. Run "pnpm peers check" to list them.

   devDependencies:
   + eslint 10.15.0 (10.16.0 is available)
   + eslint-plugin-obsidianmd 0.5.1 (0.6.0 is available)
   + typescript-eslint 8.73.0

   Done in 5.5s using pnpm v11.28.12
   ```
   El aviso no se ignora: se lee.
   ```bash
   pnpm -C $P peers check
   ```
   Salida:
   ```text
   Issues with peer dependencies found

   ✕ unmet peer eslint
     Installed: 10.15.0
     Wanted:
       ^9:
         @microsoft/eslint-plugin-sdl@1.1.0
       "^3 || ^4 || ^5 || ^6 || ^7 || ^8 || ^9.7":
         eslint-plugin-react@7.37.3
       "^2 || ^3 || ^4 || ^5 || ^6 || ^7.2.0 || ^8 || ^9":
         eslint-plugin-import@2.32.0
   ```
   Tres paquetes que trae `eslint-plugin-obsidianmd` aún no declaran ESLint 10. Su README lo documenta: el lint funciona igual. ESLint 9 evitaría el aviso, pero su última versión está marcada como obsoleta.

2. **Configurar.** Crea `$P/eslint.config.mjs`:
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
   ]);
   ```
   y añade en `$P/package.json`, dentro de `"scripts"`, después de `"test"` (con coma al final de esa línea):
   ```json
   "lint": "eslint ."
   ```
   `eslint .` revisa toda la carpeta del plugin, también `manifest.json`. Ejecútalo:
   ```bash
   pnpm -C $P lint
   ```
   Salida (los mensajes repetidos, acortados con `…`):
   ```text
   $ eslint .

   .obsidian/plugins/hello-vault/manifest.json
     6:18  warning  Plugin description must not include the word "Obsidian"; it is implied by the plugin directory  obsidianmd/validate-manifest

   .obsidian/plugins/hello-vault/src/main.ts
      8:5  error  [no-console] Avoid unnecessary logging to console. See https://docs.obsidian.md/Plugins/Releasing/Plugin+guidelines#Avoid+unnecessary+logging+to+console  obsidianmd/rule-custom-message
     94:5  error  [no-console] Avoid unnecessary logging to console. See https://docs.obsidian.md/Plugins/Releasing/Plugin+guidelines#Avoid+unnecessary+logging+to+console  obsidianmd/rule-custom-message

   .obsidian/plugins/hello-vault/src/text.test.ts
      5:1  error  Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicitly marked as ignored with the `void` operator  @typescript-eslint/no-floating-promises
      9:1  error  Promises must be awaited, …  @typescript-eslint/no-floating-promises
     14:1  error  Promises must be awaited, …  @typescript-eslint/no-floating-promises
     18:1  error  Promises must be awaited, …  @typescript-eslint/no-floating-promises
     22:1  error  Promises must be awaited, …  @typescript-eslint/no-floating-promises
     26:1  error  Promises must be awaited, …  @typescript-eslint/no-floating-promises
     30:1  error  Promises must be awaited, …  @typescript-eslint/no-floating-promises

   ✖ 10 problems (9 errors, 1 warning)

   [ELIFECYCLE] Command failed with exit code 1.
   ```

3. **Las promesas de los tests.** `test()` de `node:test` devuelve una promesa, y `no-floating-promises` exige esperarla. Aquí no aplica: el runner espera cada test por su cuenta. No desactives la regla para todo el proyecto (en el plugin sí te protege); desactívala solo para los tests. En `eslint.config.mjs`, añade este bloque al final del arreglo, después del bloque de `languageOptions`:
   ```js
     {
       // test() de node:test devuelve una promesa que el propio runner espera: no queda suelta.
       files: ["**/*.test.ts"],
       rules: { "@typescript-eslint/no-floating-promises": "off" },
     },
   ```
   `pnpm -C $P lint` ya no muestra `text.test.ts`: quedan 2 errores y 1 aviso.

4. **La consola.** Las guías de Obsidian piden no llenar la consola de quien usa el plugin. En `$P/src/main.ts` cambia los dos `console.log` (en `onload` y `onunload`) por `console.debug`: solo se ve si eliges el nivel *Verbose* en la consola de Obsidian. `pnpm -C $P lint` queda solo con el aviso del manifest.

5. **Una regla de seguridad.** Provoca el error de la semana 18: en `$P/src/link-counter.ts` cambia
   ```ts
   statusEl.setText(`Links: ${view.state.field(linkCount)}`);
   ```
   por
   ```ts
   statusEl.innerHTML = `Links: ${view.state.field(linkCount)}`;
   ```
   `pnpm -C $P build` compila sin quejarse. `pnpm -C $P lint`:
   ```text
   .obsidian/plugins/hello-vault/manifest.json
     6:18  warning  Plugin description must not include the word "Obsidian"; it is implied by the plugin directory  obsidianmd/validate-manifest

   .obsidian/plugins/hello-vault/src/link-counter.ts
     23:9  error    Unsafe assignment to innerHTML                                   no-unsanitized/property
     23:9  warning  Do not write to DOM directly using innerHTML/outerHTML property  @microsoft/sdl/no-inner-html

   ✖ 3 problems (1 error, 2 warnings)
   ```
   El aviso del manifest lo arreglas en el paso 7. `tsc` solo ve que asignas un texto a una propiedad de texto; el lint sabe que `innerHTML` interpreta ese texto como HTML. Deja el `setText` original.

6. **Una regla que se arregla sola.** En `countNotes()` de `main.ts`, debajo del `new Notice(…)`, añade:
   ```ts
   setTimeout(() => new Notice("Count again after adding notes"), 3000);
   ```
   `pnpm -C $P lint`:
   ```text
   .obsidian/plugins/hello-vault/manifest.json
     6:18  warning  Plugin description must not include the word "Obsidian"; it is implied by the plugin directory  obsidianmd/validate-manifest

   .obsidian/plugins/hello-vault/src/main.ts
     91:5  warning  Use 'window.setTimeout()' instead of 'setTimeout()' for popout window compatibility  obsidianmd/prefer-window-timers

   ✖ 2 problems (0 errors, 2 warnings)
     0 errors and 1 warning potentially fixable with the `--fix` option.
   ```
   Deja que ESLint lo cambie y mira el resultado:
   ```bash
   (cd $P && pnpm exec eslint --fix src/main.ts)
   grep -n setTimeout $P/src/main.ts
   ```
   Salida:
   ```text
   91:    window.setTimeout(() => new Notice("Count again after adding notes"), 3000);
   ```
   Era un experimento: borra esa línea.

7. **El manifest.** `validate-manifest` revisa `manifest.json` con las reglas del directorio: la descripción no lleva "Obsidian". En `$P/manifest.json`, cambia `description` por:
   ```json
   "description": "Lab plugin: commands, editor extensions and tests to learn plugin development.",
   ```
   Ahora:
   ```bash
   pnpm -C $P lint
   echo "exit $?"
   ```
   Salida:
   ```text
   $ eslint .
   exit 0
   ```

8. **Todo en verde.**
   ```bash
   pnpm -C $P lint && pnpm -C $P test && pnpm -C $P build
   ```
   `eslint .` sin hallazgos, `ℹ pass 7` y `$ tsc && node esbuild.config.mjs production`. En Obsidian, recarga **Hello Vault** (**Settings → Community plugins**, desactivar y activar) y comprueba que **Links: N** sigue en la barra de estado.

## Criterios de éxito

- [ ] `pnpm -C $P lint` termina con código 0 y sin avisos (paso 8)
- [ ] La regla `no-floating-promises` está desactivada solo para `*.test.ts`, con un comentario que dice por qué (paso 3)
- [ ] Sabes qué dijo `pnpm peers check` y por qué el lint funciona igual (paso 1)
- [ ] Viste el error de `innerHTML` que `tsc` no ve, y el código volvió a `setText` (paso 5)
- [ ] `--fix` cambió `setTimeout` por `window.setTimeout` y luego borraste la línea (paso 6)

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 01 — Tests con node:test](../lab-01-tests-con-node-test/README.md) | [Lab 03 — Versiones, manifest y versions.json](../lab-03-versiones-y-manifest/README.md) → |

[↑ Semana 19](../../README.md)
