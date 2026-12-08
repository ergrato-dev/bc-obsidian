# Lab 01 — Tu primera base

⏱ Duración estimada: ~90 min

## Objetivo

Crear una base con Obsidian, elegir sus columnas, filtrarla a las notas de `domain/`, editar una nota desde la tabla y comprobar en disco qué guarda el archivo `.base` y qué guardan las notas.

## Contexto

- Qué es una base y por qué no guarda datos: [teoría 01](../../1-teoria/01-bases.md). Formato del archivo: [teoría 04](../../1-teoria/04-el-archivo-base.md).
- El vault de `starter/` tiene 7 notas en `domain/`: cuatro objetos del cielo con la property `magnitude` (brillo: cuanto más bajo, más brillante) y tres instrumentos, dos con `aperture_mm` (apertura en milímetros). `.obsidian/types.json` declara `created` como fecha y las otras dos como número.
- `vaultcheck yaml` traduce un `.base` a JSON para leerlo con `jq`.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-08-bases/2-practicas/lab-01-primera-base
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-08-bases/2-practicas/lab-01-primera-base/starter`).

2. Comprueba que Bases está activado: **Settings → Core plugins → Bases** con el interruptor encendido. Cierra **Settings**.

3. **Crear la base.** En **Files**, clic derecho sobre `maps` → **New base**. Obsidian crea el archivo y lo abre. Clic derecho sobre el archivo nuevo → **Rename...** → escribe `Catálogo` → `Enter`. Comprueba:
   ```bash
   ls starter/maps
   ```
   Salida:
   ```text
   Catálogo.base
   Mapa del cielo.md
   ```
   Mira lo que guardó Obsidian:
   ```bash
   cat "starter/maps/Catálogo.base"
   ```
   Algo como (el nombre de la vista puede variar):
   ```yaml
   views:
     - type: table
       name: Table
   ```
   Una sola vista de tipo tabla, sin filtros: por eso la tabla muestra todos los archivos del vault.

4. **Lo que ve una base sin filtros.** Cuenta las filas de la tabla y compáralas con los archivos del vault:
   ```bash
   find starter -type f -not -path '*/.obsidian/*' -not -name '.git*' | sort
   ```
   Salida:
   ```text
   starter/Home.md
   starter/attachments/luna-llena.png
   starter/domain/Binoculares 10x50.md
   starter/domain/Filtro lunar.md
   starter/domain/Júpiter.md
   starter/domain/Luna.md
   starter/domain/Pléyades.md
   starter/domain/Saturno.md
   starter/domain/Telescopio refractor.md
   starter/maps/Mapa del cielo.md
   ```
   La tabla incluye la imagen y las notas de fuera de `domain/` (y puede que la propia base). Una base sin filtros es "todo el vault".

5. **Elegir columnas.** En la barra de la base, clic en **Properties** y marca `type`, `status`, `created`, `magnitude` y `aperture_mm`. Cada property marcada es una columna. Arrastra las cabeceras para dejarlas en ese orden, con `file name` primero. Comprueba en disco:
   ```bash
   vaultcheck yaml "starter/maps/Catálogo.base" | jq '.views[0].order'
   ```
   Algo como:
   ```json
   [
     "file.name",
     "type",
     "status",
     "created",
     "magnitude",
     "aperture_mm"
   ]
   ```
   `file.name` es una property de archivo; las demás son de nota (teoría 03). Fíjate en que `magnitude` sale vacía en los instrumentos y `aperture_mm` en los objetos: la base muestra lo que hay en cada nota, nada más.

6. **Filtro global.** Clic en **Filter** → en la sección **All views**, clic en el botón de código (`</>`) para abrir el editor avanzado → escribe:
   ```text
   file.inFolder("domain")
   ```
   Cierra el menú. Ahora la tabla tiene 7 filas. Compáralo con las notas de `domain/`:
   ```bash
   vaultcheck notes starter --folder domain
   ```
   Salida:
   ```text
   7
   ```
   Mira cómo quedó el filtro en el archivo:
   ```bash
   vaultcheck yaml "starter/maps/Catálogo.base" | jq '.filters'
   ```
   Algo como:
   ```json
   {
     "and": [
       "file.inFolder(\"domain\")"
     ]
   }
   ```

7. **Editar una nota desde la tabla.** En la fila de **Saturno**, clic en la celda de `status` y cambia `draft` por `review`. `Enter`. Comprueba que el cambio está en la nota, no en la base:
   ```bash
   vaultcheck prop starter Saturno status
   ```
   Salida:
   ```text
   "review"
   ```
   ```bash
   grep -n status starter/domain/Saturno.md
   ```
   Salida:
   ```text
   3:status: review
   ```
   Abre la nota **Saturno**: su panel de properties dice `review`. La base y la nota muestran el mismo dato porque solo existe en un sitio.

8. **Una nota nueva aparece sola.** Escribe una nota nueva desde la terminal:
   ```bash
   cat > starter/domain/Marte.md <<'EOF'
   ---
   type: object
   status: draft
   created: 2026-12-07
   magnitude: 1.0
   tags:
     - topic/solar-system
   ---
   # Marte

   Planeta rojo. Se ve bien cerca de la oposición, cada 26 meses, con el [[Telescopio refractor]].
   EOF
   ```
   (sin salida)

   Vuelve a la base: **Marte** está en la tabla, con sus valores, sin que hayas tocado el `.base`.
   ```bash
   vaultcheck notes starter --folder domain
   ```
   Salida:
   ```text
   8
   ```

9. **Ordenar.** Clic en la cabecera de la columna `created` y elige el orden de antigua a nueva (el menú puede decir **Sort old to new** o algo parecido). Comprueba:
   ```bash
   vaultcheck yaml "starter/maps/Catálogo.base" | jq '.views[0].sort'
   ```
   Algo como:
   ```json
   [
     {
       "property": "created",
       "direction": "ASC"
     }
   ]
   ```
   Las notas del 5 de octubre quedan arriba. Si `created` no fuera `date` en `types.json`, se ordenaría como texto.

10. **Nombrar la vista.** Clic derecho sobre el nombre de la vista, arriba a la izquierda → cambia el nombre a `Todo`. Comprueba:
    ```bash
    vaultcheck yaml "starter/maps/Catálogo.base" | jq -r '.views[0].name'
    ```
    Salida:
    ```text
    Todo
    ```

11. **Embeber la base en Home.** Abre **Home** y añade al final:
    ```markdown

    ## Catálogo

    ![[Catálogo.base]]
    ```
    En **Reading view** (`Ctrl+E`, `Cmd+E` en macOS) la tabla aparece dentro de la nota. Comprueba el enlace:
    ```bash
    vaultcheck links starter Home
    ```
    Salida:
    ```text
    domain/Luna.md
    domain/Júpiter.md
    domain/Saturno.md
    domain/Pléyades.md
    domain/Binoculares 10x50.md
    domain/Telescopio refractor.md
    domain/Filtro lunar.md
    maps/Mapa del cielo.md
    maps/Catálogo.base
    ```
    ```bash
    vaultcheck broken-links starter
    ```
    Salida:
    ```text
    sin enlaces rotos
    ```

## Criterios de éxito

- [ ] `maps/Catálogo.base` existe y se abre como tabla (paso 3).
- [ ] La vista muestra `file.name`, `type`, `status`, `created`, `magnitude` y `aperture_mm` (paso 5).
- [ ] El filtro global deja solo las notas de `domain/` (pasos 6 y 8).
- [ ] `vaultcheck prop starter Saturno status` imprime `"review"` (paso 7).
- [ ] La vista se llama `Todo` y ordena por `created` (pasos 9 y 10).
- [ ] Home embebe la base y no hay enlaces rotos (paso 11).
- [ ] Puedes explicar por qué borrar `Catálogo.base` no borra ningún dato (paso 7).

## Reto extra

Crea en `inbox/` una nota con `type: object` y `status: draft`. ¿Aparece en el catálogo? Explica por qué con el filtro del paso 6, y di qué cambiarías para que entrara también `inbox/` sin que entren `Home` ni los MOC (pista: un grupo **Any of the following are true**).

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Índice de labs](../README.md) | [Lab 02 — Vistas, filtros y orden](../lab-02-vistas-filtros-y-orden/README.md) → |

[↑ Semana 08](../../README.md)
