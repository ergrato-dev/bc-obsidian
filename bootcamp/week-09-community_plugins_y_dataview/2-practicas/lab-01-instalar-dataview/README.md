# Lab 01 — Instalar Dataview con versión fijada

⏱ Duración estimada: ~90 min

## Objetivo

Activar los community plugins, instalar Dataview 0.5.68 desde la terminal comprobando su SHA-256, activarlo, leer en disco qué cambió y escribir tu primera consulta.

## Contexto

- Riesgos de un community plugin, sus archivos y por qué no se usa el botón **Install**: [teoría 01](../../1-teoria/01-community-plugins.md).
- `starter/` es el vault de astronomía de la semana 08 con un `journal/` de tres noches. Aún no tiene ningún community plugin.
- Junto al starter está `dataview-0.5.68.sha256`: los hashes de los tres archivos de la release, los mismos de `docs/stack-versions.md`.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-09-community_plugins_y_dataview/2-practicas/lab-01-instalar-dataview
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → la carpeta `starter` de este lab (`bootcamp/week-09-community_plugins_y_dataview/2-practicas/lab-01-instalar-dataview/starter`).

### Parte A — Salir de Restricted mode

2. Mira qué hay en `.obsidian/` antes de tocar nada:
   ```bash
   ls starter/.obsidian
   ```
   Salida:
   ```text
   app.json
   types.json
   ```
   (Si Obsidian ya creó `appearance.json`, `core-plugins.json` o `workspace.json` al abrir el vault, también salen: no importa).

3. En Obsidian: **Settings** (`Ctrl+,`, `Cmd+,` en macOS) → **Community plugins** → **Turn on community plugins**. Aparecen el botón **Browse** y la sección **Installed plugins**, vacía.

4. Clic en **Browse**, busca `Dataview` y abre su ficha **sin instalar**. Apunta cuatro datos: autor, número de descargas, resultado del escaneo de seguridad (si la ficha lo muestra) y versión que instalaría el botón **Install**. Compárala con la que fija el bootcamp:
   ```bash
   grep -i dataview ../../../../docs/stack-versions.md
   ```
   La fila de Dataview, con la versión **0.5.68** y su fecha. La ficha ofrece una más nueva: por eso no pulsas **Install**. Cierra la ficha.

### Parte B — Instalar a mano

5. Crea la carpeta del plugin y baja los tres archivos de la release 0.5.68:
   ```bash
   mkdir -p starter/.obsidian/plugins/dataview
   cd starter/.obsidian/plugins/dataview
   for f in main.js manifest.json styles.css; do curl -fsSLO "https://github.com/blacksmithgu/obsidian-dataview/releases/download/0.5.68/$f"; done
   ls -l
   ```
   Algo como (cambian la fecha y la hora):
   ```text
   total 2332
   -rw-r--r-- 1 alumno alumno 2377639 Dec  8 06:59 main.js
   -rw-r--r-- 1 alumno alumno     357 Dec  8 06:59 manifest.json
   -rw-r--r-- 1 alumno alumno    2965 Dec  8 06:59 styles.css
   ```
   `-f` hace que `curl` falle si GitHub responde con un error, en vez de guardar la página de error como si fuera `main.js`.

6. Comprueba los hashes. `sha256sum -c` lee el archivo de hashes, calcula el de cada archivo y los compara:
   ```bash
   sha256sum -c ../../../../dataview-0.5.68.sha256
   ```
   Salida:
   ```text
   main.js: OK
   manifest.json: OK
   styles.css: OK
   ```

7. Mira qué pasa si alguien cambia un solo byte del código. Añade un comentario al final de `main.js` y vuelve a comprobar:
   ```bash
   echo "// cambio" >> main.js
   sha256sum -c ../../../../dataview-0.5.68.sha256; echo "exit $?"
   ```
   Salida:
   ```text
   main.js: FAILED
   manifest.json: OK
   styles.css: OK
   sha256sum: WARNING: 1 computed checksum did NOT match
   exit 1
   ```
   Un `main.js` que no coincide no se instala. Vuelve a bajarlo y comprueba otra vez:
   ```bash
   curl -fsSLO https://github.com/blacksmithgu/obsidian-dataview/releases/download/0.5.68/main.js
   sha256sum -c ../../../../dataview-0.5.68.sha256
   ```
   Salida: las tres líneas con `OK` del paso 6.

8. Lee el manifiesto:
   ```bash
   jq '{id, version, minAppVersion, isDesktopOnly}' manifest.json
   ```
   Salida:
   ```json
   {
     "id": "dataview",
     "version": "0.5.68",
     "minAppVersion": "0.13.11",
     "isDesktopOnly": false
   }
   ```
   `id` tiene que coincidir con el nombre de la carpeta. `minAppVersion` es la versión mínima de Obsidian; la tuya (1.15) la supera.

9. Vuelve a la carpeta del lab:
   ```bash
   cd ../../../..
   pwd
   ```
   Salida:
   ```text
   /bc-obsidian/bootcamp/week-09-community_plugins_y_dataview/2-practicas/lab-01-instalar-dataview
   ```

### Parte C — Activar y comprobar en disco

10. En Obsidian: **Settings → Community plugins**. En **Installed plugins** pulsa el botón de recargar (flecha circular, **Reload plugins**). Aparece **Dataview**. Activa su interruptor.

11. Comprueba qué escribió Obsidian:
    ```bash
    jq . starter/.obsidian/community-plugins.json
    ```
    Salida:
    ```json
    [
      "dataview"
    ]
    ```
    Desactiva el interruptor y repite el comando: algo como `[]`. La carpeta del plugin sigue ahí (`ls starter/.obsidian/plugins`). Vuelve a activarlo.

12. **Settings → Dataview** (abajo del todo, en **Community plugins**). Comprueba que la opción de consultas JavaScript (**Enable JavaScript queries**) está apagada. Cambia el formato de fecha por defecto (**Date format**) a `yyyy-MM-dd`. Comprueba:
    ```bash
    jq '{defaultDateFormat, enableDataviewJs, enableInlineDataview}' starter/.obsidian/plugins/dataview/data.json
    ```
    Salida:
    ```json
    {
      "defaultDateFormat": "yyyy-MM-dd",
      "enableDataviewJs": false,
      "enableInlineDataview": true
    }
    ```
    `data.json` no existía hasta que cambiaste un ajuste.

### Parte D — Primera consulta

13. Crea la nota `maps/Panel.md` (clic derecho sobre `maps` → **New note** → nombre `Panel`) y escribe:
    ~~~markdown
    # Panel

    ## Notas del dominio

    ```dataview
    LIST
    FROM "domain"
    ```
    ~~~
    Saca el cursor del bloque. En su lugar aparece una lista de notas de `domain/`, enlazadas. Cuéntalas y compara con el disco:
    ```bash
    vaultcheck notes starter --folder domain
    ```
    Salida:
    ```text
    7
    ```

14. Añade una nota a `domain/` (por ejemplo, `Marte`). Vuelve a **Panel**: aparece sin tocar la consulta. Bórrala (clic derecho → **Delete**) y desaparece.

15. Comprueba que el resultado no es un enlace de verdad. Abre **Luna** y mira su panel de backlinks (**Linked mentions**): **Panel** no está. Desde la terminal:
    ```bash
    vaultcheck links starter Panel
    ```
    (sin salida)

    La consulta es un bloque de código: para Obsidian, `vaultcheck` y git, **Panel** es texto.

16. Vuelve a **Settings → Community plugins** y junto a **Restricted mode**, pulsa **Turn on**. Abre **Panel**: ahora ves el bloque de código, sin lista. Comprueba que nada se borró:
    ```bash
    jq -c . starter/.obsidian/community-plugins.json
    grep -A2 '^```dataview' starter/maps/Panel.md
    ```
    Salida:
    ~~~text
    ["dataview"]
    ```dataview
    LIST
    FROM "domain"
    ~~~
    Sal de Restricted mode (**Turn on community plugins**) y la lista vuelve.

## Criterios de éxito

- [ ] `sha256sum -c` da `OK` en los tres archivos y entiendes por qué `main.js` falló en el paso 7.
- [ ] `community-plugins.json` contiene `"dataview"` (paso 11).
- [ ] `data.json` tiene `enableDataviewJs: false` y tu formato de fecha (paso 12).
- [ ] `maps/Panel.md` muestra la lista de `domain/` (paso 13).
- [ ] Puedes explicar por qué **Panel** no aparece en los backlinks de **Luna** (paso 15).

## Reto extra

Instala Dataview en un vault vacío con el script del bootcamp y compara: `mkdir -p /tmp/v/.obsidian && ../../../../scripts/instalar-plugin.sh dataview /tmp/v && ls -R /tmp/v/.obsidian`. Lee `scripts/instalar-plugin.sh` y localiza en él los pasos 5, 6 y 11 de este lab.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Índice de labs](../README.md) | [Lab 02 — LIST y TABLE](../lab-02-list-y-table/README.md) → |

[↑ Semana 09](../../README.md)
