# Lab 01 — Crear tu primer vault

⏱ Duración estimada: ~90 min

## Objetivo

Crear un vault con **Create new vault** y comprobar desde la terminal que cada acción en Obsidian (crear, editar, renombrar, mover, borrar) es una acción sobre archivos.

## Contexto

- Un vault es una carpeta y una nota es un archivo `.md` ([teoría 01](../../1-teoria/01-que-es-obsidian-y-local-first.md)).
- En este lab tienes Obsidian y la terminal lado a lado: lo que haces en uno lo verificas en el otro.
- El vault se llama `sandbox` y se crea dentro de la carpeta de este lab. Es de práctica: puedes romperlo.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-01-vault_interfaz_y_configuracion/2-practicas/lab-01-crear-tu-primer-vault
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

   Comprueba que estás en el sitio correcto:
   ```bash
   ls -A
   ```
   ```
   README.md
   ```

1. Abre Obsidian.
   - Si es la primera vez, aparece el selector de vaults.
   - Si ya tenías un vault abierto, pulsa el icono de vault abajo a la izquierda y elige **Manage vaults…**, que muestra el mismo selector.

2. En el selector, junto a **Create new vault**, pulsa **Create**. Rellena:
   - **Vault name**: `sandbox`
   - **Location**: pulsa **Browse** y elige la carpeta de este lab:
     - Linux/macOS: `~/bc-obsidian/bootcamp/week-01-vault_interfaz_y_configuracion/2-practicas/lab-01-crear-tu-primer-vault`
     - Windows: `C:\Users\tu-usuario\bc-obsidian\bootcamp\week-01-vault_interfaz_y_configuracion\2-practicas\lab-01-crear-tu-primer-vault`

   Pulsa **Create**. Se abre una ventana con el vault vacío. Si aparece un aviso sobre **Restricted mode** o plugins de la comunidad, ciérralo: los plugins de la comunidad se estudian en la semana 09.

3. En la terminal, mira qué creó Obsidian:
   ```bash
   ls -A sandbox
   ```
   ```
   .obsidian
   ```
   Una carpeta vacía con un único elemento oculto: la configuración. Mira dentro:
   ```bash
   ls -A sandbox/.obsidian
   ```
   Algo como:
   ```
   app.json  appearance.json  core-plugins.json  workspace.json
   ```
   La lista exacta varía con la versión; `workspace.json` siempre está porque describe la ventana que acabas de abrir.

4. En Obsidian, crea una nota con `Ctrl+N` (`Cmd+N` en macOS). Aparece una pestaña con el título grande **Untitled**. Haz clic en ese título, bórralo y escribe `Primera nota`. Pulsa `Enter`: el cursor baja al cuerpo de la nota. Escribe:
   ```markdown
   Esta nota vive en un archivo de texto.
   ```
   Obsidian guarda solo, sin botón de guardar. En la terminal:
   ```bash
   ls sandbox
   cat "sandbox/Primera nota.md"
   ```
   ```
   'Primera nota.md'
   Esta nota vive en un archivo de texto.
   ```
   El título que escribiste es el **nombre del archivo**; no aparece dentro del texto. Las comillas de `ls` salen porque el nombre tiene un espacio.

5. Edita la nota **desde la terminal**:
   ```bash
   printf 'Línea escrita desde la terminal.\n' >> "sandbox/Primera nota.md"
   ```
   (sin salida)

   Vuelve a Obsidian: la línea nueva aparece en la nota sin hacer nada. Obsidian vigila la carpeta.

6. Crea una nota **desde la terminal**:
   ```bash
   printf '# Creada fuera\n\nEsta nota no la creó Obsidian.\n' > sandbox/Externa.md
   ```
   (sin salida)

   En Obsidian, abre la barra lateral izquierda si está cerrada (comando **Toggle left sidebar** en `Ctrl+P`) y mira la pestaña **Files**: aparece `Externa`. Ábrela con un clic.

7. Renombra `Externa` en Obsidian: clic derecho sobre ella en **Files** → **Rename**, escribe `Creada desde la terminal` y pulsa `Enter`. En la terminal:
   ```bash
   ls sandbox
   ```
   ```
   'Creada desde la terminal.md'  'Primera nota.md'
   ```

8. Crea una carpeta en Obsidian: en **Files**, pulsa el icono de carpeta con `+` (**New folder**), escribe `ideas` y pulsa `Enter`. Arrastra `Primera nota` encima de `ideas`. En la terminal:
   ```bash
   ls -R sandbox
   ```
   ```
   sandbox:
   'Creada desde la terminal.md'   ideas

   sandbox/ideas:
   'Primera nota.md'
   ```

9. Borra una nota: clic derecho sobre `Creada desde la terminal` → **Delete** → confirma con **Delete**. En la terminal:
   ```bash
   ls sandbox
   ```
   ```
   ideas
   ```
   Con el ajuste por defecto la nota va a la **papelera del sistema** (Papelera de reciclaje en Windows, Papelera en macOS y Linux), no a una carpeta del vault. En el lab 04 cambias eso.

10. Mira el **registro global de vaults** desde una terminal **de tu equipo** (no la del laboratorio: el contenedor no ve la configuración de tu sistema). Abre otra terminal y ejecuta el comando de tu sistema:
    - Linux:
      ```bash
      cat ~/.config/obsidian/obsidian.json
      ```
    - macOS:
      ```bash
      cat ~/Library/Application\ Support/obsidian/obsidian.json
      ```
    - Windows (terminal de Ubuntu en WSL):
      ```bash
      cat "$(wslpath "$(cmd.exe /c 'echo %APPDATA%' 2>/dev/null | tr -d '\r')")/obsidian/obsidian.json"
      ```
    Algo como (en una sola línea):
    ```
    {"vaults":{"8f3a2c1d9e0b4a67":{"path":"/home/tu-usuario/bc-obsidian/bootcamp/week-01-vault_interfaz_y_configuracion/2-practicas/lab-01-crear-tu-primer-vault/sandbox","ts":1796600000000,"open":true}}}
    ```
    Cambian el identificador, la ruta y `ts` (fecha de último uso en milisegundos). Busca tu `sandbox` en la lista.

11. Quita el vault de la lista **sin borrarlo**: icono de vault abajo a la izquierda → **Manage vaults…** → en `sandbox`, el botón **…** → **Remove from list**. Repite el comando del paso 10: `sandbox` ya no está. En la terminal del laboratorio:
    ```bash
    ls sandbox/ideas
    ```
    ```
    'Primera nota.md'
    ```
    La carpeta y la nota siguen en el disco.

12. Vuelve a abrirlo con **Open folder as vault** → **Open** → elige la carpeta `sandbox`. Todo aparece como lo dejaste, porque todo estaba en la carpeta.

## Criterios de éxito

- [ ] `ls -A sandbox/.obsidian` lista al menos `workspace.json` (paso 3).
- [ ] `cat "sandbox/ideas/Primera nota.md"` muestra las dos líneas: la de Obsidian y la de la terminal (pasos 4, 5 y 8).
- [ ] Una nota creada con `printf` apareció en **Files** sin reiniciar Obsidian (paso 6).
- [ ] Puedes explicar dónde fue la nota borrada en el paso 9.
- [ ] Quitaste `sandbox` de la lista y lo reabriste sin perder nada (pasos 11 y 12).

## Reto extra

Abre `sandbox/ideas/Primera nota.md` con otro editor (VS Code, Bloc de notas o TextEdit), cambia una palabra y guarda con Obsidian abierto. ¿Cuánto tarda Obsidian en mostrar el cambio?

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Índice de labs](../README.md) | [Lab 02 — Recorrer la interfaz](../lab-02-recorrer-la-interfaz/README.md) → |

[↑ Semana 01](../../README.md)
