# Lab 01 — Tu primer snippet

⏱ Duración estimada: ~90 min

## Objetivo

Crear un snippet que cambie el color y el tamaño de los títulos, activarlo desde **Settings → Appearance** y ver qué escribe Obsidian en `appearance.json`. Aprenderás también qué pasa cuando el CSS tiene un error: nada, y por eso lo compruebas desde la terminal.

## Contexto

- Qué es un snippet, dónde vive y cómo se activa: [teoría 01](../../1-teoria/01-css-en-obsidian.md).
- `starter/` es un vault de astronomía con seis notas y sin ningún snippet: `.obsidian/` solo trae `app.json` y `appearance.json`.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-12-css_snippets_y_temas/2-practicas/lab-01-primer-snippet
   ```
   Los archivos CSS se editan **fuera** del contenedor, con tu editor de código (por ejemplo VS Code) sobre la misma carpeta del repositorio. El contenedor solo sirve para comprobar.

1. En Obsidian: **Manage vaults…** → **Open folder as vault** → la carpeta `starter` de este lab (`bootcamp/week-12-css_snippets_y_temas/2-practicas/lab-01-primer-snippet/starter`). Abre la nota **Saturno**: los títulos tienen el color por defecto de Obsidian. Mira cómo se ve para compararla luego.

2. Mira qué hay en disco antes de tocar nada:
   ```bash
   ls starter/.obsidian
   jq -c . starter/.obsidian/appearance.json
   ```
   Salida:
   ```text
   app.json  appearance.json
   {"theme":"obsidian"}
   ```
   No hay carpeta `snippets` y `appearance.json` no menciona ningún snippet.

3. En Obsidian: **Settings → Appearance**, baja hasta **CSS snippets** y pulsa **Open snippets folder** (el icono de carpeta). Se abre el explorador de archivos en `.obsidian/snippets`. Comprueba que existe:
   ```bash
   ls starter/.obsidian
   ```
   Algo como:
   ```text
   app.json  appearance.json  snippets
   ```
   Si `snippets` no aparece, créala con `mkdir -p starter/.obsidian/snippets`.

4. Con tu editor de código crea `starter/.obsidian/snippets/titulos.css` con este contenido:
   ```css
   /* Títulos de las notas: un color por nivel y un h1 más grande. */
   body {
     --h1-color: #a882ff;
     --h2-color: #58a6ff;
     --h3-color: #3fb950;
     --h1-size: 2.2em;
   }
   ```

5. Comprueba que el CSS es válido, igual que el navegador lo leería:
   ```bash
   vaultcheck css starter/.obsidian/snippets/titulos.css | jq -c '{errors, declares, uses}'
   ```
   Salida:
   ```text
   {"errors":[],"declares":["--h1-color","--h1-size","--h2-color","--h3-color"],"uses":[]}
   ```
   `errors` vacío es lo que buscas. `declares` lista las cuatro variables que cambias; `uses` está vacío porque todavía no lees ninguna con `var()`.

6. En Obsidian: **Settings → Appearance → CSS snippets**, pulsa **Reload snippets** (el icono de flechas circulares). `titulos` aparece en la lista: activa su interruptor. Comprueba lo que escribió Obsidian:
   ```bash
   jq -c . starter/.obsidian/appearance.json
   ```
   Algo como (el orden de las claves puede variar):
   ```text
   {"theme":"obsidian","enabledCssSnippets":["titulos"]}
   ```
   El interruptor no guardó el CSS: guardó el **nombre del snippet sin `.css`** en una lista.

7. Vuelve a **Saturno**, en la vista de lectura y en la de edición: el título es morado y más grande, `## Datos` es azul.

8. **Cambia una variable sin reiniciar.** En `titulos.css` cambia `--h2-color: #58a6ff;` por `--h2-color: #f78166;` y guarda. Obsidian aplica el cambio al guardar. Vuelve a poner `#58a6ff`.

9. **Apaga el snippet.** Desactiva el interruptor y mira el archivo:
   ```bash
   jq -c . starter/.obsidian/appearance.json
   ```
   Algo como:
   ```text
   {"theme":"obsidian","enabledCssSnippets":[]}
   ```
   El `.css` sigue en su carpeta; lo que cambió es la lista. Vuelve a activarlo.

10. **Rómpelo a propósito.** Quita el `;` del final de la línea de `--h2-color`, guarda y mira Obsidian: el título de nivel 2 vuelve al color por defecto y, con él, el de nivel 3. No hay ningún aviso. Pregúntale al archivo:
    ```bash
    vaultcheck css starter/.obsidian/snippets/titulos.css | jq -c '{errors}'
    ```
    Algo como:
    ```text
    {"errors":["linea 5: falta ';' antes de otra declaracion -> --h2-color: #58a6ff --h3-color"]}
    ```
    Sin el `;`, el navegador lee `--h2-color` y `--h3-color` como una sola declaración sin sentido y descarta las dos. Devuelve el `;` y comprueba que `errors` vuelve a ser `[]`.

11. **Añade un comentario que sirva.** Ya tienes uno en la primera línea del archivo. Reescríbelo, si hace falta, para que diga **para qué** está el snippet; no escribas un comentario que repita una declaración (`/* color morado */`).

## Criterios de éxito

- [ ] `starter/.obsidian/snippets/titulos.css` existe y `vaultcheck css` da `"errors":[]` (paso 5).
- [ ] `appearance.json` tiene `titulos` en `enabledCssSnippets` (paso 6).
- [ ] Sabes explicar por qué desactivar un snippet no borra su archivo (paso 9).
- [ ] Sabes explicar por qué un `;` olvidado deja sin color a dos títulos y Obsidian no avisa (paso 10).

## Reto extra

Cambia el color del texto de los enlaces con `--link-color` y el del enlace al pasar el cursor con `--link-color-hover`. Busca ambos nombres en la lista de [CSS variables de enlaces](https://docs.obsidian.md/Reference/CSS+variables/Editor/Link) y comprueba con `vaultcheck css` que `declares` los lista.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Índice de labs](../README.md) | [Lab 02 — Variables propias y modo claro/oscuro](../lab-02-variables-y-modos/README.md) → |

[↑ Semana 12](../../README.md)
