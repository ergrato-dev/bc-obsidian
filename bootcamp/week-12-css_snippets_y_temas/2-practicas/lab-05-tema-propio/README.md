# Lab 05 — Un tema propio

⏱ Duración estimada: ~90 min

## Objetivo

Auditar un tema ajeno antes de activarlo, crear un tema propio (`Astro Night`) con su `manifest.json` y su `theme.css`, mover la paleta del snippet `colores` al tema y comprobar qué depende de qué.

## Contexto

- Tema, manifest, `cssTheme`, capas y revisión de un tema ajeno: [teoría 04](../../1-teoria/04-temas.md).
- `starter/` es el vault del lab 03 terminado, con tres snippets (`titulos`, `colores`, `clases`) activos, más una carpeta `themes/Tema de Ejemplo/` que alguien te ha pasado.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-12-css_snippets_y_temas/2-practicas/lab-05-tema-propio
   ```
   Los archivos CSS se editan **fuera** del contenedor, con tu editor de código (por ejemplo VS Code) sobre la misma carpeta del repositorio. El contenedor solo sirve para comprobar.

1. En Obsidian: **Manage vaults…** → **Open folder as vault** → la carpeta `starter` de este lab (`bootcamp/week-12-css_snippets_y_temas/2-practicas/lab-05-tema-propio/starter`). Abre **Settings → Appearance → Themes**: el desplegable lista `Tema de Ejemplo`. **No lo elijas todavía.**

2. **Audita el tema ajeno** antes de activarlo:
   ```bash
   ls starter/.obsidian/themes
   grep -rnE '@import|url\(\s*["'"'"']?https?:' starter/.obsidian/themes starter/.obsidian/snippets
   ```
   Salida:
   ```text
   Tema de Ejemplo
   starter/.obsidian/themes/Tema de Ejemplo/theme.css:1:@import url("https://fonts.googleapis.com/css2?family=Lora&display=swap");
   starter/.obsidian/themes/Tema de Ejemplo/theme.css:9:  content: url("http://contadores.example.com/pixel.gif");
   ```
   Dos señales: pide una fuente a un servidor externo y carga un «pixel» de un dominio de contadores cada vez que se pinta una nota. Es CSS, no ejecuta código, pero te rastrea. Descártalo:
   ```bash
   rm -r "starter/.obsidian/themes/Tema de Ejemplo"
   ```
   (sin salida)

3. **Crea la carpeta del tema y su manifest.** Con tu editor de código, `starter/.obsidian/themes/Astro Night/manifest.json`:
   ```json
   {
     "name": "Astro Night",
     "version": "1.0.0",
     "minAppVersion": "1.15.0",
     "author": "Tu nombre"
   }
   ```
   Comprueba que el `name` es el de la carpeta:
   ```bash
   ls starter/.obsidian/themes
   jq -r .name "starter/.obsidian/themes/Astro Night/manifest.json"
   ```
   Salida:
   ```text
   Astro Night
   Astro Night
   ```

4. **Mueve la paleta al tema.** El tema es la base visual; `colores.css` ya era eso. Muévelo y conserva su contenido:
   ```bash
   mv starter/.obsidian/snippets/colores.css "starter/.obsidian/themes/Astro Night/theme.css"
   vaultcheck css "starter/.obsidian/themes/Astro Night/theme.css" | jq -c '{errors, declares}'
   ```
   Salida:
   ```text
   {"errors":[],"declares":["--background-primary","--background-secondary","--file-line-width","--link-color","--vault-accent","--vault-link","--vault-ok","--vault-surface"]}
   ```
   Cambia el comentario de la primera línea del `theme.css` por uno que diga que es la base del vault.

5. **Reinicia Obsidian** (ciérralo del todo y ábrelo; el manifest solo se lee al arrancar) y, en **Settings → Appearance → Themes**, elige **Astro Night**. Después, **CSS snippets → Reload snippets**: `colores` ya no está en la lista. Mira lo que escribió Obsidian:
   ```bash
   jq -c . starter/.obsidian/appearance.json
   ```
   Algo como:
   ```text
   {"theme":"obsidian","enabledCssSnippets":["titulos","clases"],"cssTheme":"Astro Night"}
   ```
   Si `colores` sigue en `enabledCssSnippets`, es un nombre sin archivo (lab 04, fallo 5). Quítalo:
   ```bash
   jq '.enabledCssSnippets -= ["colores"]' starter/.obsidian/appearance.json > /tmp/a.json && cp /tmp/a.json starter/.obsidian/appearance.json
   ```
   (sin salida)

6. **Comprueba que nada se queda sin variable.** Los snippets `titulos` y `clases` leen `--vault-*`; ahora las declara el tema:
   ```bash
   for f in starter/.obsidian/themes/*/theme.css starter/.obsidian/snippets/*.css; do vaultcheck css "$f"; done | jq -s -r '[.[].declares[]] as $d | .[] | .file as $f | .uses[] | select(startswith("--vault-")) | select(. as $u | $d | index($u) | not) | "\($f): \(.)"'
   ```
   (sin salida)

   **Saturno** se ve igual que antes, en los dos modos.

7. **Quita el tema y mira qué se rompe.** En **Settings → Appearance → Themes**, vuelve al tema por defecto. Mira:
   ```bash
   jq -c .cssTheme starter/.obsidian/appearance.json
   ```
   Algo como: `""` (vacío). Los títulos pierden el color, el borde de la tabla desaparece y los fondos vuelven a los de Obsidian: `titulos` y `clases` usan variables que ahora nadie declara, y no hay ningún error. Vuelve a elegir **Astro Night**. Los snippets dependen del tema.

8. **Qué viaja a git.** Mira qué ignora el vault:
   ```bash
   cat starter/.gitignore
   ```
   Salida:
   ```text
   .obsidian/workspace.json
   .obsidian/workspace-mobile.json
   ```
   Solo se ignora el estado de los paneles. `appearance.json`, `themes/` y `snippets/` van a git: quien clone tu vault ve lo mismo que tú.

9. **Batería final.**
   ```bash
   for d in starter/.obsidian/themes/*/; do jq -c '{name, version}' "$d/manifest.json"; done
   test "$(jq -r .cssTheme starter/.obsidian/appearance.json)" = "$(ls starter/.obsidian/themes)" && echo "tema activo: coincide con su carpeta"
   ls starter/.obsidian/snippets
   ```
   Salida:
   ```text
   {"name":"Astro Night","version":"1.0.0"}
   tema activo: coincide con su carpeta
   clases.css  titulos.css
   ```

## Criterios de éxito

- [ ] `Tema de Ejemplo` auditado y borrado, y sabes citar las dos líneas que lo delatan (paso 2).
- [ ] `Astro Night` tiene `manifest.json` con `name` igual al de su carpeta y `theme.css` sin errores (pasos 3 y 4).
- [ ] `cssTheme` de `appearance.json` es `Astro Night` y el comando del paso 6 no imprime nada (pasos 5 y 6).
- [ ] Sabes explicar por qué quitar el tema deja los snippets sin color y sin aviso (paso 7).

## Reto extra

Haz que el tema defina una fuente de texto con `--font-text-theme` usando solo fuentes del sistema (`Georgia, serif`) y comprueba con el comando del paso 2 que el tema no pide nada a internet. Después sube `version` a `1.0.1` en el manifest y comprueba que Obsidian no lo refleja hasta que lo reinicias.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 04 — Depurar un CSS roto](../lab-04-css-roto/README.md) | [Proyecto — Tema propio del vault con CSS snippets](../../3-proyecto/README.md) → |

[↑ Semana 12](../../README.md)
