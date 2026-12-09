# Lab 01 — Tests con node:test

⏱ Duración estimada: ~90 min

## Objetivo

Separar la lógica de `hello-vault` en un archivo sin la API de Obsidian, escribirle tests con `node:test`, ver un test fallar (y entender por qué) y comprobar con un mutante hecho a mano si tus tests protegen algo.

## Contexto

- Capas, `node:test`, `assert` y mutantes: [teoría 01](../../1-teoria/01-tests-y-logica-pura.md).
- `starter/` es el vault de astronomía con `hello-vault` tal como quedó en el lab 03 de la semana 18: `toggleTask` en `src/main.ts` y `countLinks` en `src/link-counter.ts`. Esas dos funciones son lógica pura: texto que entra, texto o número que sale.
- Los tests corren en el laboratorio con Node 24, que carga los `.ts` quitándoles los tipos. Los milisegundos que `node --test` muestra junto a cada test cambian en cada ejecución.

## Instrucciones

0. Dentro del laboratorio (`docker compose run --rm lab`):
   ```bash
   L=bootcamp/week-19-calidad_y_release_de_plugins/2-practicas/lab-01-tests-con-node-test
   cp -a $L/starter $L/trabajo
   P=$L/trabajo/.obsidian/plugins/hello-vault
   H="node scripts/plugin-harness.cjs $P $L/trabajo"
   pnpm -C $P install --frozen-lockfile
   pnpm -C $P build
   ```
   La última línea es `$ tsc && node esbuild.config.mjs production`. En Obsidian: **Manage vaults…** → **Open folder as vault** → la carpeta `trabajo` de este lab, y **Trust author and enable plugins** si te lo pregunta.

1. **Preparar el proyecto para los tests.** Instala los tipos de Node, para que `tsc` conozca `node:test`:
   ```bash
   pnpm -C $P add -D --save-exact @types/node@24.19.2
   ```
   Las últimas líneas:
   ```text
   devDependencies:
   + @types/node 24.19.2 (26.6.11 is available)

   Done in 938ms using pnpm v11.28.12
   ```
   (el tiempo varía). Ahora, en `$P/tsconfig.json`, cambia `"types": []` por `"types": ["node"]` y añade debajo de `"isolatedModules": true,` la línea:
   ```json
   "allowImportingTsExtensions": true,
   ```
   En `$P/package.json`, añade el script de tests dentro de `"scripts"`, después de `"dev"` (pon una coma al final de la línea de `"dev"`):
   ```json
   "test": "node --test"
   ```
   Comprueba:
   ```bash
   jq -c '.compilerOptions | {types, allowImportingTsExtensions}' $P/tsconfig.json
   jq -c .scripts $P/package.json
   ```
   Salida:
   ```text
   {"types":["node"],"allowImportingTsExtensions":true}
   {"build":"tsc && node esbuild.config.mjs production","dev":"node esbuild.config.mjs","test":"node --test"}
   ```

2. **Separar la lógica.** Crea `$P/src/text.ts`:
   ```ts
   // Funciones puras de hello-vault: reciben texto y devuelven texto o números.
   // Sin imports de obsidian, para que node --test pueda cargarlas fuera de Obsidian.

   // "- texto" pasa a "- [ ] texto" y al revés; cualquier otra línea se convierte en tarea.
   export function toggleTask(line: string): string {
     const task = line.match(/^(\s*)- \[[ x]\] (.*)$/);
     if (task) return `${task[1]}- ${task[2]}`;
     const item = line.match(/^(\s*)- (.*)$/);
     if (item) return `${item[1]}- [ ] ${item[2]}`;
     return `- [ ] ${line}`;
   }

   // Número de enlaces internos [[...]] del texto.
   export function countLinks(text: string): number {
     return (text.match(/\[\[[^\]]+\]\]/g) ?? []).length;
   }
   ```
   En `$P/src/main.ts`, borra la función `toggleTask` entera (con su comentario) y añade el import debajo del de `./link-counter`:
   ```ts
   import { toggleTask } from "./text.ts";
   ```
   En `$P/src/link-counter.ts`, borra la línea `const countLinks = …` y añade debajo de los imports de `@codemirror`:
   ```ts
   import { countLinks } from "./text.ts";
   ```
   El import lleva `.ts`: Node no adivina extensiones. Compila y comprueba que el comando sigue igual:
   ```bash
   pnpm -C $P build
   $H run toggle-task --file inbox/Borrador.md --cursor 3:0 2>/dev/null | jq -c '.editor.lines[3]'
   ```
   Salida:
   ```text
   $ tsc && node esbuild.config.mjs production
   "- [ ] revisar el ocular de 25 mm"
   ```

3. **Los primeros tests.** Crea `$P/src/text.test.ts`:
   ```ts
   import assert from "node:assert/strict";
   import { test } from "node:test";
   import { countLinks, toggleTask } from "./text.ts";

   test("toggleTask convierte un elemento de lista en tarea", () => {
     assert.equal(toggleTask("- revisar el ocular"), "- [ ] revisar el ocular");
   });

   test("toggleTask quita la casilla de una tarea, hecha o no", () => {
     assert.equal(toggleTask("- [ ] anotar el seeing"), "- anotar el seeing");
     assert.equal(toggleTask("- [x] anotar el seeing"), "- anotar el seeing");
   });

   test("toggleTask conserva la sangría", () => {
     assert.equal(toggleTask("    - filtro lunar"), "    - [ ] filtro lunar");
   });

   test("toggleTask convierte en tarea una línea que no es lista", () => {
     assert.equal(toggleTask("Luna llena"), "- [ ] Luna llena");
   });
   ```
   Ejecútalos:
   ```bash
   pnpm -C $P test
   ```
   Salida (algo como; cambian los milisegundos):
   ```text
   $ node --test
   ✔ toggleTask convierte un elemento de lista en tarea (0.733764ms)
   ✔ toggleTask quita la casilla de una tarea, hecha o no (0.156895ms)
   ✔ toggleTask conserva la sangría (0.100911ms)
   ✔ toggleTask convierte en tarea una línea que no es lista (0.147087ms)
   ℹ tests 4
   ℹ suites 0
   ℹ pass 4
   ℹ fail 0
   ℹ cancelled 0
   ℹ skipped 0
   ℹ todo 0
   ℹ duration_ms 104.196139
   ```
   `node --test` encontró `src/text.test.ts` por el nombre: todo archivo `*.test.ts` fuera de `node_modules` es un archivo de tests.

4. **Un test que falla.** Añade al final de `text.test.ts`:
   ```ts
   test("countLinks cuenta enlaces con alias y encabezado", () => {
     assert.equal(countLinks("Ver [[Luna]], [[Júpiter|el gigante]] y [[Saturno#Anillos]]."), 2);
   });
   ```
   y ejecuta `pnpm -C $P test`. El final de la salida (algo como):
   ```text
   ✖ countLinks cuenta enlaces con alias y encabezado (0.701888ms)
   ℹ tests 5
   ℹ suites 0
   ℹ pass 4
   ℹ fail 1
   …
   ✖ failing tests:

   test at src/text.test.ts:22:1
   ✖ countLinks cuenta enlaces con alias y encabezado (0.701888ms)
     AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
     
     3 !== 2
     …
   [ELIFECYCLE] Test failed. See above for more details.
   ```
   `3 !== 2`: la función devolvió 3 y el test esperaba 2. Antes de tocar el código, pregúntate quién tiene razón. El texto tiene **tres** enlaces (`[[Luna]]`, `[[Júpiter|el gigante]]` y `[[Saturno#Anillos]]`): el error está en el test. Cambia el `2` por `3` y vuelve a ejecutar: `ℹ pass 5`.

5. **Rojo y verde.** En Obsidian, una tarea hecha puede escribirse `- [X]`, con mayúscula. Escribe primero el test de ese caso, al final de `text.test.ts`:
   ```ts
   test("toggleTask quita también la casilla con X mayúscula", () => {
     assert.equal(toggleTask("- [X] anotar el seeing"), "- anotar el seeing");
   });
   ```
   `pnpm -C $P test` falla (rojo). Las líneas que importan:
   ```text
   ✖ toggleTask quita también la casilla con X mayúscula (0.813039ms)
   ℹ pass 5
   ℹ fail 1
   …
     + actual - expected
     + '- [ ] [X] anotar el seeing'
     - '- anotar el seeing'
   ```
   La función no reconoce la `X` como casilla y añade otra delante. Arréglala: en `text.ts`, en la primera expresión regular, cambia `[ x]` por `[ xX]`. Vuelve a ejecutar (verde); el final de la salida:
   ```text
   ℹ tests 6
   ℹ pass 6
   ℹ fail 0
   ```

6. **Un mutante a mano.** Rompe `countLinks` a propósito: en `text.ts`, en `/\[\[[^\]]+\]\]/g`, cambia el `+` por un `*`. Ahora `[[]]` (vacío) cuenta como enlace. Ejecuta `pnpm -C $P test`; el final de la salida:
   ```text
   ℹ pass 6
   ℹ fail 0
   ```
   Todo en verde con el código roto: el mutante está **vivo**. Ningún test mira el caso vacío. Añade uno:
   ```ts
   test("countLinks no cuenta [[]] vacío", () => {
     assert.equal(countLinks("Plantilla: [[]]"), 0);
   });
   ```
   Con el `*` todavía puesto, `pnpm -C $P test` da (líneas que importan):
   ```text
   ✖ countLinks no cuenta [[]] vacío (0.489228ms)
   ℹ pass 6
   ℹ fail 1
   …
     1 !== 0
   ```
   El mutante está **muerto**: el test lo detecta. Devuelve el `+` a su sitio y comprueba que todo vuelve a verde; el final de la salida:
   ```text
   ℹ tests 7
   ℹ pass 7
   ℹ fail 0
   ```

7. **Ejecutar solo unos tests.** Con muchos tests, filtras por nombre:
   ```bash
   pnpm -C $P test --test-name-pattern=countLinks
   ```
   Salida (algo como):
   ```text
   ✔ countLinks cuenta enlaces con alias y encabezado (0.721789ms)
   ✔ countLinks no cuenta [[]] vacío (0.106385ms)
   ℹ tests 2
   ℹ pass 2
   …
   ```

8. **En Obsidian.** Compila (`pnpm -C $P build`) y recarga el plugin: **Settings → Community plugins**, desactiva y vuelve a activar **Hello Vault**. En `inbox/Borrador.md` escribe una línea nueva `- [X] limpiar el espejo`, deja el cursor en ella y ejecuta **Hello Vault: Toggle task on this line** desde la paleta (`Ctrl+P`, `Cmd+P` en macOS). La línea queda `- limpiar el espejo`. Deshaz con `Ctrl+Z` (`Cmd+Z` en macOS).

## Criterios de éxito

- [ ] `toggleTask` y `countLinks` viven en `src/text.ts` y el comando **Toggle task on this line** sigue funcionando (paso 2)
- [ ] `pnpm -C $P test` termina con `ℹ pass 7` y `ℹ fail 0` (pasos 3 a 6)
- [ ] Sabes explicar por qué el fallo del paso 4 estaba en el test y el del paso 5 en el código
- [ ] Viste el mutante del paso 6 vivo y luego muerto, y el código quedó con `+` (paso 6)
- [ ] `- [X]` se convierte en `- ` en Obsidian (paso 8)

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Índice de labs](../README.md) | [Lab 02 — Lint con ESLint y las reglas de Obsidian](../lab-02-lint-con-eslint/README.md) → |

[↑ Semana 19](../../README.md)
