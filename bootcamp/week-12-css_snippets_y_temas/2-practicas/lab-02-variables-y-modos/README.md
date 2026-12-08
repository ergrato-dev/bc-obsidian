# Lab 02 — Variables propias y modo claro/oscuro

⏱ Duración estimada: ~90 min

## Objetivo

Crear una paleta de colores propia con variables `--vault-*`, darle un valor distinto al modo oscuro y al claro, hacer que `titulos.css` la lea con `var()` y comprobar el contraste del texto con una cuenta, no a ojo.

## Contexto

- Variables, `var()`, `.theme-dark` y `.theme-light`: [teoría 02](../../1-teoria/02-variables-y-modos.md).
- `starter/` es el vault del lab 01 terminado: `titulos.css` con los colores escritos a mano y activado.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-12-css_snippets_y_temas/2-practicas/lab-02-variables-y-modos
   ```
   Los archivos CSS se editan **fuera** del contenedor, con tu editor de código (por ejemplo VS Code) sobre la misma carpeta del repositorio. El contenedor solo sirve para comprobar.

1. En Obsidian: **Manage vaults…** → **Open folder as vault** → la carpeta `starter` de este lab (`bootcamp/week-12-css_snippets_y_temas/2-practicas/lab-02-variables-y-modos/starter`). Confirma el punto de partida:
   ```bash
   jq -c .enabledCssSnippets starter/.obsidian/appearance.json
   ```
   Salida:
   ```text
   ["titulos"]
   ```

2. Crea `starter/.obsidian/snippets/colores.css` con la paleta. Los colores de acento van en `body`, que sirve a los dos modos:
   ```css
   /* Paleta del vault: se define una vez y los demás archivos la usan con var(). */
   body {
     --vault-accent: #a882ff;
     --vault-link: #58a6ff;
     --vault-ok: #3fb950;
     --link-color: var(--vault-link);
     --file-line-width: 760px;
   }
   ```

3. Añade al final los dos modos. Cada uno da valor a **las mismas** variables:
   ```css
   .theme-dark {
     --vault-surface: #161b22;
     --background-primary: #0d1117;
     --background-secondary: var(--vault-surface);
   }

   .theme-light {
     --vault-surface: #eef1f5;
     --background-primary: #ffffff;
     --background-secondary: var(--vault-surface);
   }
   ```

4. Comprueba el archivo:
   ```bash
   vaultcheck css starter/.obsidian/snippets/colores.css | jq -c '{errors, declares, uses}'
   ```
   Salida:
   ```text
   {"errors":[],"declares":["--background-primary","--background-secondary","--file-line-width","--link-color","--vault-accent","--vault-link","--vault-ok","--vault-surface"],"uses":["--vault-link","--vault-surface"]}
   ```
   `declares` trae tus tres colores, `--vault-surface` (que declaras en los dos modos) y cuatro variables de Obsidian que reajustas. `uses` lista las que lees con `var()`.

5. **Settings → Appearance → CSS snippets → Reload snippets** y activa `colores`. Mira `appearance.json`:
   ```bash
   jq -c .enabledCssSnippets starter/.obsidian/appearance.json
   ```
   Algo como:
   ```text
   ["titulos","colores"]
   ```
   El fondo de la nota cambia a `#0d1117` y los enlaces son azules.

6. **Pruébalos en los dos modos.** **Settings → Appearance → Base color scheme**: elige **Light**; el fondo debe ser blanco y el panel lateral gris claro (`#eef1f5`). Vuelve a **Dark**. Mira qué guardó Obsidian:
   ```bash
   jq -c .theme starter/.obsidian/appearance.json
   ```
   Algo como: `"obsidian"` en oscuro (con **Light** verás otro valor, `"moonstone"`, y con **Adapt to system**, `"system"`).

7. **Haz que los títulos lean la paleta.** En `titulos.css` cambia los tres colores para que usen variables:
   ```css
   body {
     --h1-color: var(--vault-accent);
     --h2-color: var(--vault-link);
     --h3-color: var(--vault-ok);
     --h1-size: 2.2em;
   }
   ```
   Y comprueba que `titulos.css` ahora lee tres variables y que todas existen en algún archivo:
   ```bash
   vaultcheck css starter/.obsidian/snippets/titulos.css | jq -c '{errors, declares, uses}'
   vaultcheck css starter/.obsidian/snippets/*.css | jq -s -r '[.[].declares[]] as $d | .[] | .file as $f | .uses[] | select(startswith("--vault-")) | select(. as $u | $d | index($u) | not) | "\($f): \(.)"'
   ```
   Salida:
   ```text
   {"errors":[],"declares":["--h1-color","--h1-size","--h2-color","--h3-color"],"uses":["--vault-accent","--vault-link","--vault-ok"]}
   ```
   El segundo comando no imprime nada: cada variable `--vault-*` que se usa está declarada. Guárdalo, lo usarás en el lab 04.

8. **Cambia el acento en un solo sitio.** En `colores.css` pon `--vault-accent: #f78166;`, guarda: el título de nivel 1 cambia a naranja sin tocar `titulos.css`. Esa es la utilidad de una paleta. Devuelve `#a882ff`.

9. **Mide el contraste.** WCAG AA pide **4.5** o más para texto normal. El texto por defecto de Obsidian es `#dadada` en oscuro y `#222222` en claro; el script de la raíz calcula la relación:
   ```bash
   ../../../../scripts/contraste.sh '#dadada' '#0d1117'
   ../../../../scripts/contraste.sh '#222222' '#ffffff'
   ../../../../scripts/contraste.sh '#666666' '#161b22'
   ```
   Salida:
   ```text
   13.5
   15.9
   3
   ```
   Tus dos fondos superan de sobra 4.5. El tercero, un gris `#666666` sobre `--vault-surface` en oscuro, se queda en **3**: no lo uses para texto, aunque a ti te parezca elegante.

10. **Acento desde la interfaz.** **Settings → Appearance → Accent color**: elige un color. Mira dónde queda:
    ```bash
    jq -c .accentColor starter/.obsidian/appearance.json
    ```
    Algo como: `"#a882ff"` (el color que hayas elegido). Es un ajuste del vault que no está en ningún `.css`.

## Criterios de éxito

- [ ] `colores.css` válido, con `.theme-dark` y `.theme-light` que dan valor a `--background-primary` (pasos 3 y 4).
- [ ] `titulos.css` lee `--vault-accent`, `--vault-link` y `--vault-ok`, y el segundo comando del paso 7 no imprime nada.
- [ ] Probaste el vault en **Dark** y en **Light** y el texto se lee en los dos (paso 6).
- [ ] Sabes por qué un gris `#666666` sobre `#161b22` no es un buen color de texto (paso 9).

## Reto extra

Cambia el acento solo con `--accent-h` (un número de 0 a 360) en lugar de un hex, y mira cómo cambia el color de la interfaz sin tocar su luminosidad. Después, intenta lo mismo con `--accent-s`.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 01 — Tu primer snippet](../lab-01-primer-snippet/README.md) | [Lab 03 — Selectores, cssclasses y callouts propios](../lab-03-selectores-y-clases/README.md) → |

[↑ Semana 12](../../README.md)
