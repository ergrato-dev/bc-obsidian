# Lab 05 — Depurar un plugin roto

⏱ Duración estimada: ~90 min

## Objetivo

Encontrar y arreglar cinco errores en una versión rota de `hello-vault`, cada uno con la herramienta que lo delata: `jq`, `tsc`, esbuild, el harness y Obsidian. Al terminar, el plugin hace lo mismo que al final del lab 04 y tienes un informe de cada fallo.

## Contexto

- `starter/` es el vault de astronomía con `hello-vault` en `.obsidian/plugins/hello-vault/`: el código del lab 04 con **cinco errores** a propósito, algunos ruidosos y otros silenciosos.
- Repasa el ciclo de compilación ([teoría 03](../../1-teoria/03-del-codigo-al-plugin.md)), los callbacks ([teoría 04](../../1-teoria/04-comandos-y-la-interfaz.md)) y los ajustes ([teoría 05](../../1-teoria/05-ajustes-y-datos.md)).
- Trabajas sobre una **copia** llamada `trabajo/`, que git ignora. Los comandos del laboratorio se ejecutan desde la raíz del repositorio.
- La regla del lab: **no leas el código buscando errores**. Deja que cada herramienta te diga dónde mirar, y arregla solo eso.

## Instrucciones

0. En la terminal de tu equipo, en la raíz del repositorio, entra al laboratorio:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   L=bootcamp/week-16-primer_plugin_typescript/2-practicas/lab-05-depurar-un-plugin
   cp -a $L/starter $L/trabajo
   P=$L/trabajo/.obsidian/plugins/hello-vault
   H="node scripts/plugin-harness.cjs $P $L/trabajo"
   pnpm -C $P install --frozen-lockfile
   ```
   La última línea es algo como `Done in 335ms using pnpm v11.28.12`. Crea `$L/trabajo/inbox/Informe de errores.md` desde Obsidian (abre la carpeta `trabajo` de este lab como vault) con esta tabla, y rellena una fila por error:
   ```markdown
   | # | Síntoma | Herramienta que lo encontró | Causa | Arreglo |
   |---|---|---|---|---|
   ```
   Si miras **Settings → Community plugins**, **Hello Vault** no aparece: aún no hay `main.js` y, aunque lo hubiera, el primer error lo esconde.

1. **Error 1: el manifest.** Obsidian ignora un plugin cuyo `manifest.json` no puede leer. Compruébalo con `jq`:
   ```bash
   jq . $P/manifest.json
   echo "exit=$?"
   ```
   Salida:
   ```text
   jq: parse error: Expected another key-value pair at line 9, column 1
   exit=5
   ```
   La línea 9 es la `}` final: el problema está justo antes. Abre el archivo, arréglalo y repite: `jq` imprime el JSON y `exit=0`. Pista: en JSON, el último elemento no lleva coma.

2. **Error 2: un tipo.** Compila:
   ```bash
   pnpm -C $P build
   ```
   Salida:
   ```text
   $ tsc && node esbuild.config.mjs production
   src/settings.ts(13,3): error TS2322: Type 'string' is not assignable to type 'boolean'.
   [ELIFECYCLE] Command failed with exit code 2.
   ```
   Ve a la línea 13 de `src/settings.ts`. ¿Qué tipo pide la interface para ese ajuste y qué hay escrito? Arréglalo. Sin `tsc`, este error habría llegado a Obsidian: `"false"` es un texto no vacío, y en un `if` cuenta como verdadero.

3. **Error 3: el empaquetado.** Compila otra vez:
   ```bash
   pnpm -C $P build 2>&1 | head -3
   ```
   Salida:
   ```text
   $ tsc && node esbuild.config.mjs production
   ✘ [ERROR] Could not resolve "obsidian"

   ```
   Ahora `tsc` pasa y falla esbuild. Ya viste este error en el lab 02: arregla `esbuild.config.mjs` y compila hasta que solo salga la línea `$ tsc && ...`.

4. **Activa el plugin.** En Obsidian, **Settings → Community plugins** → icono de recargar de **Installed plugins** → activa **Hello Vault** (si pregunta, confía en el autor del vault). Abre la consola (`Ctrl+Shift+I`, `Cmd+Option+I` en macOS): `hello-vault: onload`. Prueba los tres comandos con la paleta, con **Luna** abierta.

5. **Error 4: un comando que no aparece.** Con **Luna** abierta, busca `copy` en la paleta: **Hello Vault: Copy link to this note** no está. No hay ningún error en la consola. Pregunta al harness:
   ```bash
   $H run copy-note-link --file domain/Luna.md 2>/dev/null | jq -c '{kind, available}'
   ```
   Salida:
   ```text
   {"kind":["checkCallback"],"available":false}
   ```
   Hay nota activa y aun así dice "no disponible". Lee el `checkCallback` de ese comando en `src/main.ts`: ¿qué devuelve cuando hay nota? Arréglalo, compila y repite: `{"kind":["checkCallback"],"available":true}`. Recarga el plugin y comprueba que el comando vuelve a la paleta.

6. **Error 5: un ajuste que no se guarda.** En la pestaña **Hello Vault**, cambia **Time format** a `HH:mm:ss` y usa **Insert current time**: funciona. Ahora `Ctrl+P` → **Reload app without saving** y vuelve a insertar la hora: sin segundos. Comprueba el disco:
   ```bash
   jq -c . $P/data.json
   ```
   Algo como `jq: error: Could not open file …/data.json: No such file or directory` (o un `data.json` sin `HH:mm:ss` si antes cambiaste otro ajuste). Pregunta al harness qué se guardó al cambiar cada ajuste:
   ```bash
   $H set 'Time format' 'HH:mm:ss' 2>/dev/null | jq -c '.saved'
   $H set 'Count scope' domain 2>/dev/null | jq -c '.saved'
   ```
   Salida:
   ```text
   []
   [{"timeFormat":"HH:mm","countScope":"domain","countAttachments":false}]
   ```
   **Count scope** llama a `saveData`; **Time format** no. Compara sus dos `onChange` en `src/settings.ts`, arréglalo, compila y repite la primera línea: ahora `saved` tiene un objeto con `"timeFormat":"HH:mm:ss"`. En Obsidian, recarga el plugin, cambia **Time format** y comprueba que sobrevive a **Reload app without saving**.

7. **Comprobación final.**
   ```bash
   pnpm -C $P build
   $H info 2>/dev/null | jq -c '[.commands[].id], [.settings[].name]'
   ```
   Salida:
   ```text
   $ tsc && node esbuild.config.mjs production
   ["count-notes","insert-time","copy-note-link"]
   ["Time format","Count scope","Count attachments"]
   ```

8. **Clasifica los errores.** En `inbox/Informe de errores.md`, debajo de la tabla, responde: ¿cuáles de los cinco errores eran **ruidosos** (una herramienta se detuvo con un mensaje) y cuáles **silenciosos** (todo parecía funcionar)? ¿Qué herramienta habría detectado antes cada silencioso si no tuvieras el harness? ¿Cuál habría llegado a una persona que instala tu plugin?

## Criterios de éxito

- [ ] `jq . $P/manifest.json` termina con `exit=0` (paso 1).
- [ ] `pnpm -C $P build` no muestra errores de `tsc` ni de esbuild (pasos 2 y 3).
- [ ] **Copy link to this note** aparece en la paleta con una nota abierta y el harness da `available: true` (paso 5).
- [ ] Cambiar **Time format** escribe `data.json` y el valor sobrevive a **Reload app without saving** (paso 6).
- [ ] `$H info` lista los tres comandos y los tres ajustes (paso 7).
- [ ] `inbox/Informe de errores.md` tiene las cinco filas y la clasificación (pasos 0 a 8).

## Si algo falla

| Síntoma | Causa probable | Arreglo |
|---|---|---|
| **Hello Vault** sigue sin aparecer tras arreglar el manifest | Falta `main.js`: aún no compilaste sin errores | Pasos 2 y 3, después el icono de recargar |
| Obsidian muestra un aviso de que no pudo cargar el plugin | Error en `onload()` | Mira el mensaje en **Console**, con archivo y línea |
| El harness responde `{"error":"no existe …/main.js (falta pnpm build)"}` | La última compilación falló | `pnpm -C $P build` y lee el error |
| `set` responde `{"error":"no hay un ajuste llamado …"}` | Nombre distinto del de `setName` | Copia el nombre exacto, con mayúsculas |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 04 — Ajustes que se guardan](../lab-04-ajustes/README.md) | [Proyecto — Plugin vault-companion: comandos y ajustes](../../3-proyecto/README.md) → |

[↑ Semana 16](../../README.md)
