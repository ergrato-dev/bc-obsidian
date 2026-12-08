# Lab 03 — Comandos, avisos e iconos

⏱ Duración estimada: ~90 min

## Objetivo

Dar a `hello-vault` tres comandos, uno de cada tipo (`callback`, `editorCallback` y `checkCallback`), un icono en la cinta y un atajo de teclado. Cada comando lo pruebas en Obsidian y con el harness.

## Contexto

- Los tipos de comando y la API de archivos y avisos: [teoría 04](../../1-teoria/04-comandos-y-la-interfaz.md).
- `starter/` es el resultado del lab 02: el vault de astronomía con el código en `.obsidian/plugins/hello-vault/` (dependencias y lockfile ya fijados) y el plugin activado en `community-plugins.json`. Sin `node_modules` ni `main.js`: los creas tú.
- Trabajas sobre una **copia** llamada `trabajo/`, que git ignora. Los comandos del laboratorio se ejecutan desde la raíz del repositorio.

## Instrucciones

0. En la terminal de tu equipo, en la raíz del repositorio, entra al laboratorio:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   L=bootcamp/week-16-primer_plugin_typescript/2-practicas/lab-03-comandos
   cp -a $L/starter $L/trabajo
   P=$L/trabajo/.obsidian/plugins/hello-vault
   H="node scripts/plugin-harness.cjs $P $L/trabajo"
   pnpm -C $P install --frozen-lockfile
   pnpm -C $P build
   ```
   La última línea es `$ tsc && node esbuild.config.mjs production`. `$H` es un atajo para no repetir la ruta del harness.

   En Obsidian: **Manage vaults…** → **Open folder as vault** → la carpeta `trabajo` de este lab. Obsidian pregunta si confías en el autor del vault porque trae un plugin activado: **Trust author and enable plugins** (algo así). Abre la consola (`Ctrl+Shift+I`, `Cmd+Option+I` en macOS): ves `hello-vault: onload`.

1. **Un comando que siempre funciona.** En `$P/src/main.ts`, cambia el import de la primera línea:
   ```ts
   import { Editor, Notice, Plugin, moment } from "obsidian";
   ```
   Dentro de `onload()`, debajo del `console.log`:
   ```ts
   this.addCommand({
     id: "count-notes",
     name: "Count notes",
     callback: () => this.countNotes(),
   });
   ```
   Y un método nuevo en la clase, entre `onload()` y `onunload()`:
   ```ts
   countNotes(): void {
     const total = this.app.vault.getMarkdownFiles().length;
     new Notice(`${total} notes in this vault`);
   }
   ```
   `Editor` y `moment` aún no se usan; `tsc` no se queja porque este proyecto no activa `noUnusedLocals`. Compila y pruébalo con el harness:
   ```bash
   pnpm -C $P build
   $H run count-notes 2>/dev/null
   ```
   Salida (la última línea; `2>/dev/null` oculta tus `console.log`):
   ```text
   {"command":"count-notes","kind":["callback"],"available":true,"notices":["12 notes in this vault"],"created":[],"folders":[],"modified":[],"opened":[],"inserted":[],"clipboard":null,"saved":[]}
   ```
   En Obsidian, desactiva y activa **Hello Vault** (**Settings → Community plugins**), abre la paleta (`Ctrl+P`) y escribe `count`: **Hello Vault: Count notes**. Ejecútalo: aviso **12 notes in this vault**. El nombre del plugin delante lo pone Obsidian.

2. **Un comando de editor.** Debajo del anterior:
   ```ts
   this.addCommand({
     id: "insert-time",
     name: "Insert current time",
     editorCallback: (editor: Editor) => {
       editor.replaceSelection(moment().format("HH:mm"));
     },
   });
   ```
   Compila y pruébalo dos veces: sin nota abierta y con **Luna** abierta.
   ```bash
   pnpm -C $P build
   $H run insert-time 2>/dev/null | jq -c '{available, inserted}'
   $H run insert-time --file domain/Luna.md 2>/dev/null | jq -c '{available, inserted}'
   ```
   Algo como (la hora es la del laboratorio, en UTC):
   ```text
   {"available":false,"inserted":[]}
   {"available":true,"inserted":["21:16"]}
   ```
   En Obsidian, recarga el plugin, abre **Luna**, pon el cursor al final y ejecuta **Hello Vault: Insert current time**: se escribe tu hora local. Cierra todas las pestañas y busca el comando en la paleta: no aparece. `editorCallback` se oculta solo cuando no hay editor.

3. **Un comando con condición.** Debajo:
   ```ts
   this.addCommand({
     id: "copy-note-link",
     name: "Copy link to this note",
     checkCallback: (checking: boolean) => {
       const file = this.app.workspace.getActiveFile();
       if (!file) return false;
       if (!checking) {
         void navigator.clipboard.writeText(`[[${file.basename}]]`);
         new Notice(`Copied [[${file.basename}]]`);
       }
       return true;
     },
   });
   ```
   ```bash
   pnpm -C $P build
   $H run copy-note-link 2>/dev/null | jq -c '{available, clipboard}'
   $H run copy-note-link --file domain/Luna.md 2>/dev/null | jq -c '{available, clipboard, notices}'
   ```
   Salida:
   ```text
   {"available":false,"clipboard":null}
   {"available":true,"clipboard":"[[Luna]]","notices":["Copied [[Luna]]"]}
   ```
   En Obsidian, recarga el plugin, abre **Júpiter**, ejecuta **Hello Vault: Copy link to this note** y pega (`Ctrl+V`) en otra nota: `[[Júpiter]]`. A diferencia del paso 2, este comando funciona también con la nota en vista de lectura: solo pide una nota activa, no un editor.

4. **Un icono en la cinta.** Al final de `onload()`:
   ```ts
   this.addRibbonIcon("hash", "Count notes", () => this.countNotes());
   ```
   Compila, recarga el plugin y busca el icono **#** en la cinta de la izquierda: al pasar el ratón dice **Count notes**; al pulsarlo, el aviso del paso 1. Desactiva el plugin: el icono y los tres comandos desaparecen sin que escribas nada en `onunload()`. Vuelve a activarlo.

5. **El inventario completo.**
   ```bash
   $H info 2>/dev/null | jq -c '(.commands[] | {id, kind}), .ribbon'
   ```
   Salida:
   ```text
   {"id":"count-notes","kind":["callback"]}
   {"id":"insert-time","kind":["editorCallback"]}
   {"id":"copy-note-link","kind":["checkCallback"]}
   [{"icon":"hash","title":"Count notes"}]
   ```

6. **Un atajo de teclado.** **Settings → Hotkeys** → busca `Hello Vault` → en **Hello Vault: Insert current time**, clic en **+** (**Customize this command**) → pulsa `Alt+H` (`Option+H` en macOS). Comprueba:
   ```bash
   jq -c '."hello-vault:insert-time"' $L/trabajo/.obsidian/hotkeys.json
   ```
   Algo como:
   ```text
   [{"modifiers":["Alt"],"key":"H"}]
   ```
   La clave es `id-del-plugin:id-del-comando`: si cambias el `id` en el código, el atajo se pierde. Por eso los ids no se cambian. Pruébalo en una nota.

7. **Rompe el checkCallback.** En el paso 3, borra la línea `return true;` del final y compila. `tsc` no se queja, pero:
   ```bash
   $H run copy-note-link --file domain/Luna.md 2>/dev/null | jq -c '{available, clipboard}'
   ```
   Salida:
   ```text
   {"available":false,"clipboard":null}
   ```
   Sin `return true`, la función devuelve `undefined` y Obsidian entiende "nunca disponible": el comando desaparece de la paleta. Vuelve a poner `return true;` y compila.

8. **Para qué sirve cada cosa.** Escribe en `$L/trabajo/inbox/Tres comandos.md` (desde Obsidian) una frase por pregunta: ¿por qué **Insert current time** es `editorCallback` y **Copy link to this note** es `checkCallback`? ¿Qué icono de la cinta quitarías de tu vault real y por qué? ¿Por qué el plugin no trae atajos por defecto?

## Criterios de éxito

- [ ] La paleta muestra **Hello Vault: Count notes** y su aviso cuenta 12 notas (paso 1).
- [ ] **Insert current time** escribe la hora en la nota y no aparece sin nota abierta (paso 2).
- [ ] **Copy link to this note** copia `[[Júpiter]]` y el harness da `available: false` sin nota (paso 3).
- [ ] El icono **#** cuenta las notas y desaparece al desactivar el plugin (paso 4).
- [ ] `$H info` lista los tres comandos con su tipo y el icono (paso 5).
- [ ] `hotkeys.json` tiene el atajo de `hello-vault:insert-time` (paso 6).
- [ ] `inbox/Tres comandos.md` responde las tres preguntas (paso 8).

## Si algo falla

| Síntoma | Causa probable | Arreglo |
|---|---|---|
| El comando no está en la paleta tras compilar | Obsidian sigue con el `main.js` anterior | Desactiva y activa el plugin |
| `Cannot find name 'Notice'` (o `Editor`, `moment`) | Falta en el import de la primera línea | Paso 1: `import { Editor, Notice, Plugin, moment } from "obsidian";` |
| `Property 'countNotes' does not exist` | El método está fuera de la clase o mal escrito | Debe ir dentro de las llaves de `class HelloVault` |
| El harness responde `{"error":"no hay un comando con id …"}` | El `id` no coincide | Copia el `id` exacto del paso |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 02 — Tu primer plugin](../lab-02-primer-plugin/README.md) | [Lab 04 — Ajustes que se guardan](../lab-04-ajustes/README.md) → |

[↑ Semana 16](../../README.md)
