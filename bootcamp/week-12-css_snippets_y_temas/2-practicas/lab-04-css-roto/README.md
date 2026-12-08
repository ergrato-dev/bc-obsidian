# Lab 04 — Depurar un CSS roto

⏱ Duración estimada: ~90 min

## Objetivo

Encontrar y arreglar ocho fallos de un vault con snippets que no se aplican. Ninguno da un error visible: los títulos pierden el color, las tablas no tienen borde y los snippets simplemente no hacen nada.

## Contexto

- Sintaxis y activación: [teoría 01](../../1-teoria/01-css-en-obsidian.md). Variables: [teoría 02](../../1-teoria/02-variables-y-modos.md). Selectores y `cssclasses`: [teoría 03](../../1-teoria/03-selectores-clases-y-callouts.md).
- `starter/` es el vault del lab 03 con ocho fallos metidos a propósito, repartidos entre los snippets, `appearance.json` y una nota.
- Método: **primero un comando que enseñe el fallo en el disco, después el arreglo, después el mismo comando sin salida**. Los diagnósticos están en los pasos 3 a 10 y, al final, los vuelves a correr todos juntos.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-12-css_snippets_y_temas/2-practicas/lab-04-css-roto
   ```
   Los archivos CSS se editan **fuera** del contenedor, con tu editor de código (por ejemplo VS Code) sobre la misma carpeta del repositorio. El contenedor solo sirve para comprobar.

1. En Obsidian: **Manage vaults…** → **Open folder as vault** → la carpeta `starter` de este lab (`bootcamp/week-12-css_snippets_y_temas/2-practicas/lab-04-css-roto/starter`). Mira la nota **Saturno**: los títulos son los de Obsidian y la tabla no tiene borde. Todo lo que verás desaparecer o no aplicarse tiene una causa que se ve en el disco.

2. Mira qué hay:
   ```bash
   ls starter/.obsidian/snippets
   jq -c .enabledCssSnippets starter/.obsidian/appearance.json
   ```
   Salida:
   ```text
   clases.css.txt  colores.css  fichas.css  fuentes.css  titulos.css
   ["titulos","colors","fichas","fuentes"]
   ```

### Parte A — La sintaxis

3. **Fallos 1 y 2.** Errores que `vaultcheck` ve:
   ```bash
   for f in starter/.obsidian/snippets/*.css; do vaultcheck css "$f" | jq -r '.file as $f | .errors[] | "\($f): \(.)"'; done
   ```
   Salida:
   ```text
   starter/.obsidian/snippets/colores.css: linea 4: falta ';' antes de otra declaracion -> --vault-accent: #a882ff --vaul
   starter/.obsidian/snippets/fichas.css: linea 1: falta cerrar la regla '.ficha table' con '}'
   ```
   En `colores.css` falta el `;` tras `--vault-accent: #a882ff`: `--vault-accent` y `--vault-link` se leen como una sola declaración. En `fichas.css` la regla `.ficha table` no se cierra, así que la regla siguiente (`.ficha th`) queda **dentro** de ella y no se aplica nunca. Pon el `;` y la `}`.

4. **Fallo 3.** Una variable mal escrita:
   ```bash
   vaultcheck css starter/.obsidian/snippets/*.css | jq -s -r '[.[].declares[]] as $d | .[] | .file as $f | .uses[] | select(startswith("--vault-")) | select(. as $u | $d | index($u) | not) | "\($f): \(.)"'
   ```
   Salida (el primer arreglo ya hizo desaparecer `--vault-link` de la lista; sin él, saldría una línea más):
   ```text
   starter/.obsidian/snippets/colores.css: --vault-lnk
   ```
   `--link-color: var(--vault-lnk)` lee una variable que nadie declara: el enlace no cambia de color y no hay error. Corrígela a `--vault-link`.

5. **Fallo 4.** Selectores que nunca se cumplen:
   ```bash
   vaultcheck css starter/.obsidian/snippets/*.css | jq -r '.file as $f | .rules[].selector | select(test("^\\.(dark|light)\\b")) | "\($f): \(.)"'
   ```
   Salida:
   ```text
   starter/.obsidian/snippets/colores.css: .dark
   starter/.obsidian/snippets/colores.css: .light
   ```
   Obsidian pone en `body` las clases `theme-dark` y `theme-light`, no `dark` ni `light`. Con esos selectores los fondos de cada modo no se aplican. Cámbialos a `.theme-dark` y `.theme-light`.

### Parte B — La activación y los archivos

6. **Fallo 5.** Un nombre de la lista sin archivo:
   ```bash
   jq -r '.enabledCssSnippets[]' starter/.obsidian/appearance.json | while read s; do test -f "starter/.obsidian/snippets/$s.css" || echo "falta $s.css"; done
   ```
   Salida:
   ```text
   falta colors.css
   ```
   `colors` no es `colores`: Obsidian no avisa, no carga nada. Arregla el nombre en `appearance.json` (con el interruptor de **Settings → Appearance → CSS snippets** o a mano, con Obsidian cerrado).

7. **Fallo 6.** Un archivo que Obsidian no ve:
   ```bash
   ls starter/.obsidian/snippets | grep -v '\.css$'
   ```
   Salida:
   ```text
   clases.css.txt
   ```
   Obsidian solo lista los `.css`: renómbralo a `clases.css` con `mv`, pulsa **Reload snippets** y actívalo (queda en la lista del paso 6).

8. **Fallo 7.** Un recurso de internet:
   ```bash
   grep -nE '@import|url\(\s*["'"'"']?https?:' starter/.obsidian/snippets/*.css
   ```
   Salida:
   ```text
   starter/.obsidian/snippets/fuentes.css:1:@import url("https://fonts.googleapis.com/css2?family=Lora&display=swap");
   ```
   Cada vez que se pinta una nota, Obsidian pide esa fuente a un servidor ajeno: sin conexión no carga, y con ella avisas de que abres tu vault. En un vault local-first, usa una fuente que ya tengas: borra el `@import` y cambia `"Lora", serif` por `Georgia, serif`.

### Parte C — La nota

9. **Fallo 8.** Una clase sin regla:
   ```bash
   vaultcheck cssclasses starter | cut -f2 | sort -u | while read c; do vaultcheck css starter/.obsidian/snippets/*.css | jq -e -s --arg c "$c" 'any(.[].classes[]; . == $c)' >/dev/null || echo "sin regla: $c"; done
   ```
   Salida:
   ```text
   sin regla: fichas
   ```
   La nota **Saturno** dice `cssclasses: [fichas]` y el CSS define `.ficha`. Corrige la nota (la property, no el CSS: `ficha` es el nombre que usan las demás).

10. **Activa lo que falte.** Con los fallos arreglados, asegúrate de que los cinco snippets (`titulos`, `colores`, `clases`, `fichas`, `fuentes`) están activos en **Settings → Appearance → CSS snippets**. Comprueba en **Dark** y en **Light** que **Saturno** tiene títulos de color, fondo propio y una tabla con borde.

11. **Batería final.** Repite los diagnósticos de los pasos 3 a 9 (`vaultcheck css` por archivo, variables, selectores, nombres, extensión, recursos y clases). Deben dar **todos sin salida**. Y comprueba el estado:
    ```bash
    cat starter/.obsidian/snippets/fuentes.css
    jq -c .enabledCssSnippets starter/.obsidian/appearance.json
    ```
    Salida:
    ```text
    body {
      --font-text-theme: Georgia, serif;
    }
    ["titulos","colores","clases","fichas","fuentes"]
    ```

## Criterios de éxito

- [ ] Los ocho fallos están arreglados y la batería del paso 11 no imprime nada.
- [ ] Sabes explicar por qué una `}` olvidada en `fichas.css` deja sin efecto la regla siguiente (paso 3).
- [ ] Sabes explicar por qué `colors` en `enabledCssSnippets` y `clases.css.txt` no dan error (pasos 6 y 7).
- [ ] Sabes por qué el `@import` de una fuente remota no encaja en un vault local-first (paso 8).

## Reto extra

Escribe un noveno diagnóstico que avise de un snippet con comentario sin cerrar (`/* ...`). Pista: `vaultcheck css` ya lo detecta y `errors` lo cuenta. Pruébalo añadiendo `/* sin cerrar` al final de un snippet de prueba y comprueba que `jq -r '.errors[]'` lo muestra.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 03 — Selectores, cssclasses y callouts propios](../lab-03-selectores-y-clases/README.md) | [Lab 05 — Un tema propio](../lab-05-tema-propio/README.md) → |

[↑ Semana 12](../../README.md)
