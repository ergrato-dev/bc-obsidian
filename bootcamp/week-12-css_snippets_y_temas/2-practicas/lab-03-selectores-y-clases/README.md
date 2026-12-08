# Lab 03 — Selectores, cssclasses y callouts propios

⏱ Duración estimada: ~90 min

## Objetivo

Estilar las notas de ficha con `cssclasses`, definir un callout propio (`observation`) y dar color a los tags jerárquicos, averiguando cada selector con las herramientas de desarrollo en lugar de adivinarlo.

## Contexto

- Selectores, `cssclasses`, callouts propios y tags por prefijo: [teoría 03](../../1-teoria/03-selectores-clases-y-callouts.md).
- `starter/` es el vault del lab 02 terminado: `titulos.css` y `colores.css` activados. `Saturno` y `Luna` ya traen `cssclasses: [ficha]` y un callout `> [!observation]`; todavía no hay CSS que los estile.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-12-css_snippets_y_temas/2-practicas/lab-03-selectores-y-clases
   ```
   Los archivos CSS se editan **fuera** del contenedor, con tu editor de código (por ejemplo VS Code) sobre la misma carpeta del repositorio. El contenedor solo sirve para comprobar.

1. En Obsidian: **Manage vaults…** → **Open folder as vault** → la carpeta `starter` de este lab (`bootcamp/week-12-css_snippets_y_temas/2-practicas/lab-03-selectores-y-clases/starter`). Abre **Saturno** en la vista de lectura: el callout `observation` se ve con el estilo por defecto, porque Obsidian no conoce ese tipo.

2. **Averigua el selector de la tabla.** Con la nota abierta, pulsa `Ctrl+Shift+I` (`Cmd+Option+I` en macOS), ve a **Elements** y usa el icono de selector de elemento para pinchar la tabla de `## Datos`. Busca en el HTML el elemento `table` y, por encima, el contenedor de la nota: debes ver la clase `ficha` entre las clases del contenedor. Algo como: `<div class="markdown-preview-view markdown-rendered ficha ...">`. Cierra las herramientas.

3. Crea `starter/.obsidian/snippets/clases.css` con la primera regla:
   ```css
   /* Estilos propios: una clase para las fichas, un callout nuevo y los tags por tipo. */
   .ficha table {
     width: 100%;
     border-left: 4px solid var(--vault-accent);
   }
   ```
   Compruébalo, y mira qué clases ve `vaultcheck`:
   ```bash
   vaultcheck css starter/.obsidian/snippets/clases.css | jq -c '{errors, classes}'
   ```
   Salida:
   ```text
   {"errors":[],"classes":["ficha"]}
   ```
   **Settings → Appearance → CSS snippets → Reload snippets** y activa `clases`. La tabla de **Saturno** y la de **Luna** tienen ahora un borde morado a la izquierda.

4. **Marca una nota nueva.** Abre **Pléyades** y, en **Properties**, pulsa **Add property**; llámala `cssclasses` (Obsidian la reconoce y la guarda como lista) y escribe `ficha`. Comprueba qué notas llevan clase:
   ```bash
   vaultcheck cssclasses starter
   ```
   Salida:
   ```text
   domain/Luna.md	ficha
   domain/Pléyades.md	ficha
   domain/Saturno.md	ficha
   ```
   Su tabla también tiene ya el borde. No tocaste el CSS: solo marcaste la nota.

5. **Un callout propio.** Los callouts de las dos notas usan el tipo `observation`:
   ```bash
   grep -rn '\[!observation\]' starter --include='*.md'
   ```
   Salida:
   ```text
   starter/domain/Saturno.md:15:> [!observation] Anillos
   starter/domain/Luna.md:15:> [!observation] Terminador
   ```
   Añade al final de `clases.css`:
   ```css
   .callout[data-callout="observation"] {
     --callout-color: #a882ff;
     --callout-icon: lucide-eye;
   }
   ```
   Guarda: los dos callouts pasan a morado con un ojo. Prueba también un icono que no exista (`lucide-telescopio`): el icono no se dibuja (o cambia) y no recibes ningún error. Devuelve `lucide-eye`.

6. **Los tags por tipo.** Añade:
   ```css
   a.tag[href^="#type/"] {
     color: var(--vault-accent);
     background-color: var(--vault-surface);
   }
   ```
   El selector dice «un enlace con clase `tag` cuyo `href` empieza por `#type/`». Mira **Saturno** en la vista de lectura: la línea `Tipo: #type/object`, debajo del título, ya no tiene el tag con el color por defecto. Comprueba los selectores del archivo:
   ```bash
   vaultcheck css starter/.obsidian/snippets/clases.css | jq -r '.rules[].selector'
   ```
   Salida:
   ```text
   .ficha table
   .callout[data-callout="observation"]
   a.tag[href^="#type/"]
   ```
   Si abres **Saturno** en la vista de edición, comprueba con las herramientas de desarrollo cómo se dibuja un tag: el selector no tiene por qué servir en las dos vistas.

7. **Una errata de clase.** En **Pléyades**, cambia `ficha` por `fichas` en `cssclasses`: la tabla pierde el borde, sin aviso. Encuéntralo desde la terminal:
   ```bash
   vaultcheck cssclasses starter | cut -f2 | sort -u | while read c; do vaultcheck css starter/.obsidian/snippets/*.css | jq -e -s --arg c "$c" 'any(.[].classes[]; . == $c)' >/dev/null || echo "sin regla: $c"; done
   ```
   Salida:
   ```text
   sin regla: fichas
   ```
   Devuelve `ficha` y comprueba que no imprime nada.

8. **Dos reglas que chocan.** Añade al final de `clases.css` una regla más corta: `table { border-left: 4px solid red; }`. La tabla de las fichas sigue morada: `.ficha table` es más específica que `table`, y gana aunque `table` esté después. Borra la regla de prueba.

9. **Comprueba el resultado.**
   ```bash
   vaultcheck css starter/.obsidian/snippets/*.css | jq -r '.classes[]' | sort -u | tr '\n' ' '; echo
   jq -c . starter/.obsidian/appearance.json
   ```
   Algo como:
   ```text
   callout ficha tag theme-dark theme-light
   {"theme":"obsidian","enabledCssSnippets":["titulos","colores","clases"]}
   ```

## Criterios de éxito

- [ ] `clases.css` válido y activado, con `.ficha table`, `.callout[data-callout="observation"]` y `a.tag[href^="#type/"]` (pasos 3, 5 y 6).
- [ ] Tres notas con `cssclasses` en el paso 4, y el comando del paso 7 sin salida al terminar.
- [ ] Sabes decir qué ve `vaultcheck cssclasses` y qué no (una errata en el nombre de la clase) (paso 7).
- [ ] Sabes explicar por qué `.ficha table` gana a `table` aunque venga antes (paso 8).

## Reto extra

Haz que el callout `observation` tenga el título en negrita y un borde de 2 px con `--callout-border-width` y `--callout-title-weight`. Busca los dos nombres en la [lista de variables de callouts](https://docs.obsidian.md/Reference/CSS+variables/Editor/Callout) y comprueba con `vaultcheck css` que `declares` los lista.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 02 — Variables propias y modo claro/oscuro](../lab-02-variables-y-modos/README.md) | [Lab 04 — Depurar un CSS roto](../lab-04-css-roto/README.md) → |

[↑ Semana 12](../../README.md)
