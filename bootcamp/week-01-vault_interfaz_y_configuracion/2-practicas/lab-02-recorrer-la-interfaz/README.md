# Lab 02 — Recorrer la interfaz

⏱ Duración estimada: ~90 min

## Objetivo

Moverte por la interfaz de Obsidian (barras laterales, pestañas, splits, paleta de comandos y quick switcher) y comprobar qué guarda Obsidian del estado de la ventana.

## Contexto

- Las zonas de la ventana y los tres atajos clave están en la [teoría 04](../../1-teoria/04-interfaz-y-modos-de-edicion.md).
- El vault `starter/` trae seis notas de ejemplo sobre astronomía observacional en dos carpetas.
- Todo lo que acomodas en la ventana se guarda en `.obsidian/workspace.json`.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-01-vault_interfaz_y_configuracion/2-practicas/lab-02-recorrer-la-interfaz
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → **Open**, y elige la carpeta `starter` de este lab. En la terminal, comprueba qué contiene:
   ```bash
   ls -R starter
   ```
   ```
   starter:
   Bienvenida.md  equipo  objetos

   starter/equipo:
   'Binoculares 10x50.md'  'Telescopio refractor.md'

   starter/objetos:
   Júpiter.md  Luna.md  Pléyades.md
   ```

2. **Ribbon.** Si no ves la columna de iconos a la izquierda, abre **Settings** (`Ctrl+,` / `Cmd+,`), escribe `ribbon` en el buscador de arriba y activa **Show ribbon**. Cierra **Settings** con `Esc`. Pasa el ratón por cada icono del ribbon y lee su nombre.

3. **Barras laterales.** Abre la paleta con `Ctrl+P` (`Cmd+P`), escribe `toggle left` y pulsa `Enter` sobre **Toggle left sidebar**. Repite hasta que la barra izquierda quede abierta. Haz lo mismo con `toggle right` (**Toggle right sidebar**). En la barra izquierda, pasa por las pestañas **Files**, **Search** y **Bookmarks** (iconos en la parte de arriba de la barra).

4. **Abrir en pestañas.** En **Files**, abre `objetos/Luna` con un clic. Después abre `objetos/Júpiter` con `Ctrl+clic` (`Cmd+clic`): se abre en una **pestaña nueva** en lugar de reemplazar a Luna. Cambia de pestaña con `Ctrl+Tab`.

5. **Split.** Clic derecho sobre la pestaña de Júpiter → **Split right**. Ahora ves dos paneles con Júpiter. En el panel derecho, abre `equipo/Binoculares 10x50` desde **Files**. Tienes una nota de objeto a la izquierda y una de equipo a la derecha.

6. **Outline.** Con la nota Luna activa, en la barra derecha abre la vista **Outline** (si no aparece su icono, usa la paleta: **Outline: Show outline**). Lista los encabezados de la nota; haz clic en **Qué buscar** y el editor salta ahí.

7. **Quick switcher para abrir.** Pulsa `Ctrl+O` (`Cmd+O`), escribe `ples` y fíjate en que Obsidian encuentra **Pléyades** aunque escribiste mal y sin tilde (búsqueda difusa e insensible a tildes desde 1.15). Pulsa `Enter`.

8. **Quick switcher para crear.** `Ctrl+O` de nuevo, escribe `Nebulosa de Orión` y pulsa `Enter`: como no existe, Obsidian la crea. Escribe en el cuerpo:
   ```markdown
   Nebulosa de emisión visible a simple vista bajo el cinturón de Orión.
   ```
   En la terminal:
   ```bash
   ls starter
   ```
   ```
    Bienvenida.md  'Nebulosa de Orión.md'   equipo   objetos
   ```
   La nota quedó en la **raíz** del vault: es el valor por defecto de **Default location for new notes**. En el lab 04 lo cambias.

9. **Mover sin ratón.** Con Nebulosa de Orión activa, abre la paleta y ejecuta **Move current file to another folder**. Escribe `objetos` y pulsa `Enter`. Comprueba:
   ```bash
   ls starter/objetos
   ```
   ```
    Júpiter.md   Luna.md  'Nebulosa de Orión.md'   Pléyades.md
   ```

10. **Status bar.** Con Luna activa, lee la barra de estado (abajo a la derecha): número de palabras y caracteres. Selecciona un párrafo: el conteo cambia al de la selección.

11. **Qué guardó Obsidian de tu ventana.** En la terminal:
    ```bash
    jq -r '.lastOpenFiles[0:3][]' starter/.obsidian/workspace.json
    ```
    Algo como:
    ```
    objetos/Nebulosa de Orión.md
    objetos/Luna.md
    objetos/Pléyades.md
    ```
    Son las últimas notas que abriste, de la más reciente a la más antigua: el orden cambia según lo que hiciste. Ahora arrastra la pestaña de una nota a otro panel y vuelve a ejecutar el comando: `workspace.json` cambia con cada movimiento de la ventana. Por eso no se versiona.

12. **Restaurar la ventana.** Cierra Obsidian por completo y ábrelo otra vez. Vuelve a abrir el vault `starter` si no se abre solo: las pestañas, el split y las barras laterales aparecen como las dejaste. Eso salió de `workspace.json`.

## Criterios de éxito

- [ ] Ribbon y ambas barras laterales visibles (pasos 2 y 3).
- [ ] Dos paneles abiertos lado a lado con notas distintas (paso 5).
- [ ] `ls starter/objetos` lista `Nebulosa de Orión.md` (pasos 8 y 9).
- [ ] `jq -r '.lastOpenFiles[0]' starter/.obsidian/workspace.json` imprime la última nota que abriste (paso 11).
- [ ] Puedes explicar por qué `workspace.json` no se versiona.

## Reto extra

Abre la paleta y busca tres comandos que no conocías. Ejecuta cada uno sobre una nota de `objetos/` y explica qué hace.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 01 — Crear tu primer vault](../lab-01-crear-tu-primer-vault/README.md) | [Lab 03 — Modos de edición](../lab-03-modos-de-edicion/README.md) → |

[↑ Semana 01](../../README.md)
