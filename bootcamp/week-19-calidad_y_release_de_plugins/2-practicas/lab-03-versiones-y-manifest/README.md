# Lab 03 — Versiones, manifest y versions.json

⏱ Duración estimada: ~90 min

## Objetivo

Preparar `hello-vault` para publicar versiones: ver qué revisa el lint del manifest y qué no, crear `versions.json`, automatizar la subida de versión con `pnpm version` y `version-bump.mjs`, y comprobar que versión, etiqueta y archivos coinciden.

## Contexto

- `manifest.json`, versionado semántico, `versions.json` y etiquetas: [teoría 03](../../1-teoria/03-versiones-y-manifest.md).
- `starter/` es el resultado del lab 02: `hello-vault` 0.1.0 con tests y lint en verde.
- `pnpm version` crea commits y etiquetas: necesita que el vault sea un repositorio git. Lo creas en `trabajo/`, con una identidad de prueba solo para ese repositorio (como en la semana 13). Los hashes de los commits cambian en cada repositorio.

## Instrucciones

0. Dentro del laboratorio (`docker compose run --rm lab`):
   ```bash
   L=bootcamp/week-19-calidad_y_release_de_plugins/2-practicas/lab-03-versiones-y-manifest
   cp -a $L/starter $L/trabajo
   P=$L/trabajo/.obsidian/plugins/hello-vault
   pnpm -C $P install --frozen-lockfile
   pnpm -C $P build
   ```
   Convierte `trabajo/` en un repositorio, con `node_modules` y `main.js` fuera de git:
   ```bash
   cd $L/trabajo
   git init -b main
   git config user.name "Ana Prueba"
   git config user.email "ana@example.com"
   printf 'node_modules/\n.obsidian/plugins/hello-vault/main.js\n' > .gitignore
   git add .
   git commit -qm "chore: hello-vault 0.1.0"
   git log --oneline
   cd /bc-obsidian
   ```
   Salida (algo como; cambia el hash):
   ```text
   Initialized empty Git repository in /bc-obsidian/bootcamp/week-19-calidad_y_release_de_plugins/2-practicas/lab-03-versiones-y-manifest/trabajo/.git/
   c672047 chore: hello-vault 0.1.0
   ```

1. **Qué revisa el lint del manifest.** Mira los campos que importan para publicar:
   ```bash
   jq -c '{id, version, minAppVersion}' $P/manifest.json
   ```
   ```text
   {"id":"hello-vault","version":"0.1.0","minAppVersion":"1.15.0"}
   ```
   Ahora rompe el manifest de cinco formas, de una en una, y pasa `validate-manifest` a cada versión:
   ```bash
   cd $P
   cp manifest.json /tmp/manifest.json
   for e in '.id = "obsidian-hello"' '.version = "v0.1.1"' '.minAppVersion = "latest"' 'del(.author)' '.name = "Hello Vault Plugin"'; do
     jq "$e" /tmp/manifest.json > manifest.json
     echo "== $e"
     pnpm exec eslint manifest.json | grep -E 'warning|error'
   done
   cp /tmp/manifest.json manifest.json
   cd /bc-obsidian
   ```
   Salida:
   ```text
   == .id = "obsidian-hello"
   == .version = "v0.1.1"
   == .minAppVersion = "latest"
   == del(.author)
     1:1  warning  The manifest is missing the required 'author' property  obsidianmd/validate-manifest
   ✖ 1 problem (0 errors, 1 warning)
   == .name = "Hello Vault Plugin"
     3:11  warning  Plugin name must not include the word "Plugin"; it is redundant in the plugin directory  obsidianmd/validate-manifest
   ✖ 1 problem (0 errors, 1 warning)
   ```
   Tres de los cinco errores pasan el lint en silencio, y los tres rompen la publicación: el directorio rechaza un `id` con `obsidian`, y `v0.1.1` o `latest` no son versiones `x.y.z`. El lint ayuda; no sustituye a leer la [referencia del manifest](https://docs.obsidian.md/Reference/Manifest). La última línea del bloque deja el manifest como estaba: compruébalo con el `jq -c` de arriba.

2. **versions.json.** Crea `$P/versions.json` con la versión actual y su `minAppVersion`:
   ```json
   {
     "0.1.0": "1.15.0"
   }
   ```

3. **Una sola fuente para la versión.** Crea `$P/version-bump.mjs`, la versión para pnpm del script de la plantilla oficial:
   ```js
   // Copia la versión de package.json a manifest.json y la añade a versions.json.
   // pnpm version la ejecuta (script "version") después de cambiar package.json.
   import { readFileSync, writeFileSync } from "node:fs";

   const version = process.env.npm_package_version;
   const manifest = JSON.parse(readFileSync("manifest.json", "utf8"));
   manifest.version = version;
   writeFileSync("manifest.json", JSON.stringify(manifest, null, 2) + "\n");

   // Cada versión publicada queda asociada a la Obsidian mínima con la que funciona.
   const versions = JSON.parse(readFileSync("versions.json", "utf8"));
   versions[version] = manifest.minAppVersion;
   writeFileSync("versions.json", JSON.stringify(versions, null, 2) + "\n");
   ```
   En `$P/package.json`, añade en `"scripts"`, después de `"lint"` (con coma al final de esa línea):
   ```json
   "version": "node version-bump.mjs && git add manifest.json versions.json"
   ```
   `version-bump.mjs` corre en Node, no en Obsidian, y no está en `tsconfig.json`: ESLint lo ignora igual que a `esbuild.config.mjs`. En `$P/eslint.config.mjs`, cambia la línea de `globalIgnores` por:
   ```js
   globalIgnores(["node_modules", "main.js", "esbuild.config.mjs", "version-bump.mjs"]),
   ```
   Comprueba el lint y guarda todo:
   ```bash
   pnpm -C $P lint
   cd $L/trabajo
   git add .
   git commit -qm "chore: versions.json y version-bump.mjs"
   cd /bc-obsidian
   ```
   La salida del lint es solo `$ eslint .`.

4. **Un parche.** En el lab 01 arreglaste `[X]` en **Toggle task on this line**: un arreglo que no cambia cómo se usa el plugin. Sube el parche:
   ```bash
   cd $P
   pnpm version patch --tag-version-prefix="" --message "chore: versión %s"
   ```
   Salida:
   ```text
   $ node version-bump.mjs && git add manifest.json versions.json
   Version bumped successfully:
   hello-vault: 0.1.0 → 0.1.1
   ```
   En orden: `pnpm version` cambió `package.json`, ejecutó el script `version` (que copió la versión al manifest y la añadió a `versions.json`), hizo el commit con tu mensaje y creó la etiqueta. `--tag-version-prefix=""` quita la `v` que pnpm pone por defecto. Míralo:
   ```bash
   git log --oneline -3
   git tag
   git cat-file -t 0.1.1
   git show --stat --format=%s HEAD
   ```
   Salida (algo como; cambian los hashes):
   ```text
   444e756 chore: versión 0.1.1
   b4d9b22 chore: versions.json y version-bump.mjs
   c672047 chore: hello-vault 0.1.0
   0.1.1
   tag
   chore: versión 0.1.1

    .obsidian/plugins/hello-vault/manifest.json | 2 +-
    .obsidian/plugins/hello-vault/package.json  | 2 +-
    .obsidian/plugins/hello-vault/versions.json | 3 ++-
    3 files changed, 4 insertions(+), 3 deletions(-)
   ```
   `tag` significa etiqueta anotada, con autor, fecha y mensaje.

5. **Comprobar que todo coincide.** Sigues en `$P`. Este comando es la versión de terminal de lo que mirará Obsidian: la misma versión en `package.json` y `manifest.json`, `versions.json` con su `minAppVersion` y, en la etiqueta, un manifest que dice esa versión:
   ```bash
   v=$(jq -r .version manifest.json)
   test "$(jq -r .version package.json)" = "$v" && jq -e --arg v "$v" --slurpfile m manifest.json '.[$v] == $m[0].minAppVersion' versions.json && git show "$v:.obsidian/plugins/hello-vault/manifest.json" | jq -r .version
   ```
   Salida:
   ```text
   true
   0.1.1
   ```

6. **Una versión menor.** Los labs 01 y 02 añadieron tests y lint, y en el 04 añadirás un aviso nuevo: cosas nuevas que no rompen nada. Sube la menor:
   ```bash
   pnpm version minor --tag-version-prefix="" --message "chore: versión %s"
   git tag
   cat versions.json
   cd /bc-obsidian
   ```
   Salida:
   ```text
   $ node version-bump.mjs && git add manifest.json versions.json
   Version bumped successfully:
   hello-vault: 0.1.1 → 0.2.0
   0.1.1
   0.2.0
   {
     "0.1.0": "1.15.0",
     "0.1.1": "1.15.0",
     "0.2.0": "1.15.0"
   }
   ```
   ¿Qué subirías si cambias el formato de `data.json` y los ajustes viejos dejan de leerse? La mayor: `1.0.0` → `2.0.0`, o `0.2.0` → `0.3.0` mientras la mayor es `0`.

## Criterios de éxito

- [ ] Sabes qué tres errores del manifest no detecta el lint y por qué rompen la publicación (paso 1)
- [ ] `versions.json` tiene `0.1.0`, `0.1.1` y `0.2.0`, todas con `1.15.0` (pasos 2, 4 y 6)
- [ ] `git tag` muestra `0.1.1` y `0.2.0`, sin `v` (pasos 4 y 6)
- [ ] El comando del paso 5 da `true` y la versión, y sabes qué comprueba cada parte
- [ ] Sabes qué número subir para un arreglo, una función nueva y un cambio que rompe

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 02 — Lint con ESLint y las reglas de Obsidian](../lab-02-lint-con-eslint/README.md) | [Lab 04 — CI y release con GitHub Actions](../lab-04-ci-y-release/README.md) → |

[↑ Semana 19](../../README.md)
