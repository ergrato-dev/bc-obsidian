# Lab 01 — URIs y Obsidian CLI

⏱ Duración estimada: ~90 min

## Objetivo

Abrir notas, crear notas y escribir en la daily note de un vault **desde fuera de Obsidian**: con enlaces `obsidian://` que generas en el laboratorio y con la Obsidian CLI en la terminal de tu equipo. Cada cambio lo compruebas en disco.

## Contexto

- Qué es una URI y cómo se codifica, y qué hace la CLI: [teoría 02](../../1-teoria/02-obsidian-uri-y-cli.md).
- `starter/` es el vault de astronomía de la semana 14: 8 notas en `domain/`, un mapa, un diario y una plantilla. Las notas nuevas van a `inbox/` y las daily notes a `journal/` (está en `.obsidian/`). Trabajas sobre una **copia** llamada `trabajo/`, que git ignora.
- Necesitas dos terminales: la del **laboratorio** (genera URIs y comprueba archivos) y la **de tu equipo** (abre URIs y ejecuta la CLI, porque Obsidian está ahí). En Windows, la de tu equipo es **PowerShell**.

## Instrucciones

0. En la terminal de tu equipo, en la raíz del repositorio, entra al laboratorio:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor, guarda la ruta del lab y haz la copia de trabajo:
   ```bash
   L=bootcamp/week-15-uri_rest_api_y_fastapi/2-practicas/lab-01-uris-y-cli
   cp -a $L/starter $L/trabajo
   ```
   (sin salida)

   En Obsidian: **Manage vaults…** → **Open folder as vault** → la carpeta `trabajo` de este lab. El nombre del vault es el de la carpeta: **trabajo**. Lo usarás en cada URI.

1. **Copia una URI desde Obsidian.** Abre **Luna** → **More options** (los tres puntos arriba a la derecha) → **Copy Obsidian URL**. Pégala en un editor de texto. Debe ser:
   ```text
   obsidian://open?vault=trabajo&file=domain%2FLuna
   ```
   `domain%2FLuna` es `domain/Luna` codificado: la barra es `%2F` y falta el `.md`.

2. **Genera URIs en el laboratorio.** `jq` codifica cualquier texto con `@uri`:
   ```bash
   jq -rn --arg s 'domain/Júpiter' '$s|@uri'
   jq -rn --arg s 'maps/Mapa del cielo#Con telescopio' '$s|@uri'
   ```
   Salida:
   ```text
   domain%2FJ%C3%BApiter
   maps%2FMapa%20del%20cielo%23Con%20telescopio
   ```
   La `ú` son dos bytes UTF-8 (`%C3%BA`), el espacio es `%20` y el `#` del encabezado es `%23`.

3. **Ábrelas desde tu equipo.** En la terminal de tu equipo (no la del laboratorio), según tu sistema:
   ```bash
   # macOS
   open 'obsidian://open?vault=trabajo&file=maps%2FMapa%20del%20cielo%23Con%20telescopio'
   # Linux
   xdg-open 'obsidian://open?vault=trabajo&file=maps%2FMapa%20del%20cielo%23Con%20telescopio'
   ```
   ```powershell
   # Windows (PowerShell)
   Start-Process 'obsidian://open?vault=trabajo&file=maps%2FMapa%20del%20cielo%23Con%20telescopio'
   ```
   Obsidian se pone delante con **Mapa del cielo** abierto y desplazado hasta **Con telescopio**. Prueba lo mismo con `domain%2FJ%C3%BApiter` y añade `&paneType=split` al final: Júpiter se abre al lado, no encima.

   Ahora rompe una a propósito: abre `obsidian://open?vault=trabajo&file=maps/Mapa del cielo#Con telescopio` (sin codificar). Algo como: Obsidian abre **Mapa del cielo** sin bajar al encabezado, o avisa de que no encuentra el archivo; depende de cómo tu sistema pasa el espacio y el `#`. Por eso se codifica siempre.

4. **Crea una nota con `new`.** Genera el contenido codificado en el laboratorio:
   ```bash
   jq -rn --arg s 'Ver Saturno con el [[Telescopio refractor]] antes de que se ponga.' '$s|@uri'
   ```
   Salida:
   ```text
   Ver%20Saturno%20con%20el%20%5B%5BTelescopio%20refractor%5D%5D%20antes%20de%20que%20se%20ponga.
   ```
   Ábrela desde tu equipo (con `open`, `xdg-open` o `Start-Process`, como en el paso 3):
   ```text
   obsidian://new?vault=trabajo&name=Saturno%20esta%20semana&content=Ver%20Saturno%20con%20el%20%5B%5BTelescopio%20refractor%5D%5D%20antes%20de%20que%20se%20ponga.
   ```
   Con `name`, Obsidian usa **Default location for new notes**: la nota cae en `inbox/`. Compruébalo en el laboratorio:
   ```bash
   cat "$L/trabajo/inbox/Saturno esta semana.md"
   ```
   Salida:
   ```text
   Ver Saturno con el [[Telescopio refractor]] antes de que se ponga.
   ```

5. **Añade a la daily note con `daily`.** Desde tu equipo:
   ```text
   obsidian://daily?vault=trabajo&append=true&content=-%20Cielo%20despejado%2C%20Bortle%205
   ```
   Obsidian crea (o abre) la daily note de hoy en `journal/` y le añade la línea. En el laboratorio:
   ```bash
   cat "$L/trabajo/journal/$(date +%F).md"
   ```
   Salida, algo como (si hoy es 2026-12-08, la nota ya existía y la línea va al final):
   ```text
   - Cielo despejado, Bortle 5
   ```
   `date +%F` usa la fecha del contenedor, que es UTC: cerca de medianoche puede no coincidir con la de tu equipo. Si el archivo no existe, mira `ls $L/trabajo/journal`.

6. **Activa la CLI.** En Obsidian: **Settings → General → Command line interface** → actívalo y sigue el aviso para registrarla. Si no aparece la opción, tu instalador es anterior a 1.12: descarga el instalador actual desde obsidian.md e instálalo encima (tus vaults no se tocan). Abre una terminal **nueva** en tu equipo y comprueba:
   ```bash
   obsidian help
   ```
   Salida: la lista de comandos disponibles (`daily`, `search`, `read`, `tags`…). Si dice `command not found`, cierra y abre la terminal: el registro cambió el `PATH`.

7. **Lee y busca con la CLI.** En la terminal de tu equipo:
   ```bash
   obsidian vault=trabajo search query="Bortle"
   obsidian vault=trabajo tags counts
   ```
   Salida, algo como (el formato exacto depende de tu versión de Obsidian): la primera lista `domain/Escala de Bortle.md`, `domain/Contaminación lumínica.md` y las demás notas que mencionan Bortle; la segunda, cada tag con su número de notas, como `topic/solar-system 3`. Compáralo con el laboratorio:
   ```bash
   grep -rl Bortle $L/trabajo --include='*.md' | sort
   vaultcheck tags $L/trabajo
   ```
   Los tags de `vaultcheck` deben ser los mismos que los de la CLI.

8. **Escribe con la CLI.** En la terminal de tu equipo:
   ```bash
   obsidian vault=trabajo daily:append content="- Júpiter y sus cuatro lunas a las 22:40"
   obsidian vault=trabajo create name="Ocular de 25 mm" content="Ocular que viene con el [[Telescopio refractor]]."
   ```
   (sin salida, o una línea que confirma cada acción). En el laboratorio:
   ```bash
   tail -n 2 "$L/trabajo/journal/$(date +%F).md"
   cat "$L/trabajo/inbox/Ocular de 25 mm.md"
   vaultcheck broken-links $L/trabajo
   ```
   Salida, algo como (la CLI puede dejar una línea en blanco entre las dos entradas):
   ```text
   - Cielo despejado, Bortle 5
   - Júpiter y sus cuatro lunas a las 22:40
   Ocular que viene con el [[Telescopio refractor]].
   ```
   `broken-links` no imprime nada: los dos enlaces nuevos apuntan a una nota que existe.

9. **Para qué sirve cada una.** Escribe en `$L/trabajo/inbox/URI o CLI.md` (desde Obsidian, en `inbox/`) dos casos tuyos: uno donde usarías una URI (por ejemplo, un enlace en tu calendario que abre la nota de un proyecto) y uno donde usarías la CLI (un script que añade una línea al diario). Una frase por caso explicando por qué esa puerta y no la otra.

## Criterios de éxito

- [ ] La URI copiada desde Obsidian (paso 1) y la generada con `jq` coinciden en el formato del parámetro `file`.
- [ ] Una URI con encabezado abre la nota en ese encabezado (paso 3).
- [ ] `inbox/Saturno esta semana.md` existe con el enlace al telescopio (paso 4).
- [ ] La daily note de hoy tiene las dos líneas añadidas, una por URI y otra por CLI (pasos 5 y 8).
- [ ] `obsidian vault=trabajo tags counts` y `vaultcheck tags` listan los mismos tags (paso 7).
- [ ] `vaultcheck broken-links $L/trabajo` no imprime nada (paso 8).
- [ ] `inbox/URI o CLI.md` tiene un caso de cada puerta con su porqué (paso 9).

## Si algo falla

| Síntoma | Causa probable | Arreglo |
|---|---|---|
| "Vault not found" | El nombre del vault no es `trabajo` | Abre la carpeta `trabajo` con **Open folder as vault**; el nombre es el de la carpeta |
| La nota nueva aparece en la raíz | `name` usa **Default location for new notes** | Revisa **Settings → Files and links**: debe decir `inbox` |
| El contenido llega cortado | Un `&` o `#` sin codificar dentro de `content` | Genera el valor con `jq ... '@uri'` |
| `obsidian: command not found` | La CLI no está registrada o la terminal es anterior | Paso 6, y abre una terminal nueva |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Índice de labs](../README.md) | [Lab 02 — Local REST API y MCP](../lab-02-local-rest-api-y-mcp/README.md) → |

[↑ Semana 15](../../README.md)
