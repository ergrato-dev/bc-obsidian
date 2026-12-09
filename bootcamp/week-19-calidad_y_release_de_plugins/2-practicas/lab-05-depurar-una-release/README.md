# Lab 05 — Depurar una release

⏱ Duración estimada: ~90 min

## Objetivo

Encontrar y arreglar cinco errores en `hello-vault` 0.3.0 antes de publicarlo. Todos compilan y los tests pasan; dos son de seguridad. Para cada uno, la herramienta que lo delata.

## Contexto

- `starter/` es `hello-vault` tal como quedó en el lab 04, con su flujo `.github/workflows/hello-vault.yml`, después de que alguien con prisa "preparara la release". No es un repositorio git: todos los errores están en los archivos.
- Las herramientas son las de esta semana: `pnpm lint`, `jq` sobre los JSON, `vaultcheck yaml` sobre el flujo y un mutante a mano para los tests.
- Antes de cada arreglo, mira el síntoma con el comando del paso y piensa la causa; el arreglo va después.

## Instrucciones

0. Dentro del laboratorio (`docker compose run --rm lab`):
   ```bash
   L=bootcamp/week-19-calidad_y_release_de_plugins/2-practicas/lab-05-depurar-una-release
   cp -a $L/starter $L/trabajo
   P=$L/trabajo/.obsidian/plugins/hello-vault
   W=$L/trabajo/.github/workflows/hello-vault.yml
   pnpm -C $P install --frozen-lockfile
   pnpm -C $P build
   pnpm -C $P test
   ```
   El build termina con `$ tsc && node esbuild.config.mjs production` y los tests con `ℹ tests 8`, `ℹ pass 8`, `ℹ fail 0`. Todo parece listo. No lo está.

1. **El lint.**
   ```bash
   pnpm -C $P lint
   ```
   Salida (rutas desde `trabajo/`):
   ```text
   $ eslint .
   .obsidian/plugins/hello-vault/src/link-counter.ts
     23:9  error    Unsafe assignment to innerHTML                                   no-unsanitized/property
     23:9  warning  Do not write to DOM directly using innerHTML/outerHTML property  @microsoft/sdl/no-inner-html
   ✖ 2 problems (1 error, 1 warning)
   [ELIFECYCLE] Command failed with exit code 1.
   ```
   Aquí solo se escribe un número, pero la costumbre es la que en la semana 18 dejó pasar un ataque, y en la CI este error pararía la release. Arréglalo con lo que ya conoces: el texto del contador va como texto, no como HTML.

2. **Las versiones.**
   ```bash
   v=$(jq -r .version $P/manifest.json)
   echo "package $(jq -r .version $P/package.json) manifest $v versions $(jq -r --arg v "$v" '.[$v]' $P/versions.json)"
   ```
   Salida:
   ```text
   package 0.3.0 manifest 0.4.0 versions null
   ```
   Tres archivos, tres respuestas. Alguien subió la versión a mano solo en el manifest. Si se publicara la etiqueta `0.3.0`, el paso de la release que compara etiqueta y manifest pararía; con la etiqueta `0.4.0`, Obsidian descargaría un plugin que en `versions.json` no existe. La versión publicada es `0.3.0` y no hay cambios nuevos: deja `manifest.json` en `0.3.0`. Para la próxima, la versión se sube con `pnpm version`, que cambia los tres a la vez (lab 03).

3. **Los permisos del flujo.**
   ```bash
   vaultcheck yaml $W | jq -c '{permissions, release: (.jobs.release | {needs, permissions})}'
   ```
   Salida:
   ```text
   {"permissions":"write-all","release":{"needs":null,"permissions":{"contents":"write"}}}
   ```
   Mira la primera clave. `write-all` da a cada paso de cada job, incluidas acciones de terceros, permiso para escribir en todo el repositorio: código, etiquetas, releases, issues. Solo el job `release` necesita escribir, y ya lo pide para sí. Arregla el permiso del flujo para que sea el mínimo.

4. **El orden de los jobs.** En la misma salida, `release` tiene `"needs":null`. Sin `needs`, GitHub arranca los dos jobs a la vez: con una etiqueta, la release se publica aunque `check` falle por un test o por el lint del paso 1. Haz que `release` espere a `check`.

5. **El test que no protege.** Los tests pasan, pero ¿atrapan algo? Mutante a mano: rompe el singular de `messages.ts` y ejecuta los tests.
   ```bash
   sed -i 's/total === 1/total === 0/' $P/src/messages.ts
   pnpm -C $P test | grep -E '^ℹ (pass|fail)'
   ```
   Salida:
   ```text
   $ node --test
   ℹ pass 8
   ℹ fail 0
   ```
   El mutante sigue vivo: `notesMessage(1)` ya devuelve `1 notes in this vault` y ningún test se queja. Lee `$P/src/messages.test.ts` y la tabla de `assert` de la [teoría 01](../../1-teoria/01-tests-y-logica-pura.md): ¿qué comprueba de verdad `assert.ok(a, b)`? Arregla el test **con el mutante puesto**: tiene que fallar. Cuando falle, devuelve el código a su sitio:
   ```bash
   sed -i 's/total === 0/total === 1/' $P/src/messages.ts
   ```

6. **Comprobación final.**
   ```bash
   pnpm -C $P lint && echo "lint ok"
   v=$(jq -r .version $P/manifest.json)
   echo "package $(jq -r .version $P/package.json) manifest $v versions $(jq -r --arg v "$v" '.[$v]' $P/versions.json)"
   vaultcheck yaml $W | jq -c '{permissions, release: (.jobs.release | {needs, permissions})}'
   sed -i 's/total === 1/total === 0/' $P/src/messages.ts
   pnpm -C $P test | grep -E '^ℹ (pass|fail)|^  [+-] '
   sed -i 's/total === 0/total === 1/' $P/src/messages.ts
   pnpm -C $P test | grep -E '^ℹ (pass|fail)'
   pnpm -C $P build
   ```
   Salida:
   ```text
   $ eslint .
   lint ok
   package 0.3.0 manifest 0.3.0 versions 1.15.0
   {"permissions":{"contents":"read"},"release":{"needs":"check","permissions":{"contents":"write"}}}
   $ node --test
   ℹ pass 7
   ℹ fail 1
     + actual - expected
     + '1 notes in this vault'
     - '1 note in this vault'
   $ node --test
   ℹ pass 8
   ℹ fail 0
   $ tsc && node esbuild.config.mjs production
   ```
   Con el mutante, un test falla y muestra la diferencia; sin él, todo en verde. En Obsidian (**Open folder as vault** → `trabajo` de este lab), haz clic en el icono **Count notes** de la barra lateral: el aviso dice `… notes in this vault`, y la barra de estado sigue mostrando **Links: N**.

## Criterios de éxito

- [ ] `grep -n innerHTML $P/src/*.ts` no devuelve nada (paso 1)
- [ ] Las tres versiones coinciden en `0.3.0` y `versions.json` la asocia a `1.15.0` (paso 2)
- [ ] El flujo pide `contents: read` por defecto y `release` tiene `needs: check` (pasos 3 y 4)
- [ ] Con el mutante del paso 5 un test falla; sin él, todos pasan (pasos 5 y 6)
- [ ] Sabes con qué herramienta se ve cada uno de los cinco errores, y cuáles dos son de seguridad

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 04 — CI y release con GitHub Actions](../lab-04-ci-y-release/README.md) | [Proyecto — vault-companion: tests, CI y release](../../3-proyecto/README.md) → |

[↑ Semana 19](../../README.md)
