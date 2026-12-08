# Lab 02 — Configurar el sitio

⏱ Duración estimada: ~90 min

## Objetivo

Escribir `publish/quartz.config.yaml` y comprobar en el HTML generado que cada ajuste hizo lo que dice: título e idioma propios, `baseUrl` correcto, estadísticas desactivadas y fuentes servidas por tu sitio. Verás también qué pasa cuando `baseUrl` o el YAML están mal.

## Contexto

- Los ajustes y los valores por defecto que sorprenden: [teoría 02](../../1-teoria/02-instalar-y-configurar-quartz.md).
- `starter/` es el vault del lab 1 ya con la portada arreglada (`permalink: index`), **sin** configuración. Quartz debe estar instalado (`./scripts/quartz.sh setup`, lab 1 paso 3); si trabajas en una terminal nueva, el script lo instala solo al compilar.
- La configuración vive **dentro del vault**, en `publish/`, y se pasa a Quartz con `--config`. Así viaja con el vault y entra en git.

## Instrucciones

0. Abre la terminal del laboratorio desde la raíz del repositorio, deja la ruta en una variable y haz la copia de trabajo:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   L=bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-02-configuracion
   cp -a $L/starter $L/trabajo
   ```
   (sin salida)

   En Obsidian: **Manage vaults…** → **Open folder as vault** → `bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-02-configuracion/trabajo`.

1. **Mira lo que Quartz hace por defecto.** Quartz trae su configuración completa en `quartz.config.default.yaml`. Busca los ajustes de esta lección:
   ```bash
   grep -nE '^  (pageTitle|locale|baseUrl):|provider: plausible|fontOrigin|cdnCaching' trabajo/quartz/quartz.config.default.yaml
   ```
   Salida:
   ```text
   3:  pageTitle: Quartz 5
   9:    provider: plausible
   10:  locale: en-US
   11:  baseUrl: quartz.jzhao.xyz
   17:    fontOrigin: googleFonts
   18:    cdnCaching: true
   ```
   Seis valores que no son tuyos: el título de Quartz, un servicio de estadísticas, inglés de Estados Unidos, la dirección del sitio de Quartz y las fuentes desde Google.

2. **Compila sin configuración y mide el problema:**
   ```bash
   ./scripts/quartz.sh build $L/trabajo --out $L/sitio > /dev/null 2>&1
   grep -rlI plausible $L/sitio | wc -l
   grep -rl 'fonts.googleapis.com/css' $L/sitio --include=*.html | wc -l
   grep -o '<html lang="[^"]*"' $L/sitio/index.html
   grep -m1 -o '<loc>[^<]*' $L/sitio/sitemap.xml
   ```
   Salida:
   ```text
   1
   21
   <html lang="en"
   <loc>https://quartz.jzhao.xyz/
   ```
   Un script de Plausible en el sitio, 21 páginas que piden sus fuentes a Google, la página marcada como inglés y un mapa del sitio que apunta al sitio de Quartz.

3. **Escribe tu configuración.** Crea la carpeta y el archivo con tu editor de código (no con Obsidian, que no edita YAML): `trabajo/publish/quartz.config.yaml`. Copia este contenido:
   ```yaml
   # Configuración de Quartz 5.3.1 para este vault.
   # Solo lo que difiere de la configuración por defecto de Quartz.
   extends: default
   configuration:
     pageTitle: Astronomía observacional
     pageTitleSuffix: " · observar el cielo"
     locale: es-ES
     # Sin https:// ni barra final. En GitHub Pages sin dominio propio lleva el nombre del repositorio.
     baseUrl: usuario.github.io/astronomia
     # El valor por defecto activa Plausible: sin esta línea el sitio mide a sus visitas.
     analytics: null
     slugs:
       stripDiacritics: true
     # selfHosted descarga las fuentes al compilar; cdnCaching: false quita el enlace a Google Fonts.
     fonts:
       fontOrigin: selfHosted
     theme:
       cdnCaching: false
     # Esta lista reemplaza la de Quartz: repite private, templates y .obsidian.
     # publish evita que la propia configuración se copie al sitio.
     ignorePatterns:
       - private
       - templates
       - .obsidian
       - publish
   ```
   Léelo con la teoría delante: `extends: default` conserva todo lo demás; `baseUrl` es un ejemplo (en el lab 5 pondrás el tuyo); `analytics: null` apaga las estadísticas; `stripDiacritics` pone `jupiter` en vez de `júpiter` en las direcciones.

4. **Valida el YAML antes de compilar.** `vaultcheck yaml` lo lee como lo haría cualquier programa y lo imprime como JSON, que puedes consultar con `jq`:
   ```bash
   vaultcheck yaml $L/trabajo/publish/quartz.config.yaml | jq -c '.configuration | {pageTitle, locale, baseUrl, analytics, fonts, theme}'
   ```
   Salida:
   ```text
   {"pageTitle":"Astronomía observacional","locale":"es-ES","baseUrl":"usuario.github.io/astronomia","analytics":null,"fonts":{"fontOrigin":"selfHosted"},"theme":{"cdnCaching":false}}
   ```
   Si te equivocas de sangría, el comando te lo dice con la línea (lo verás en el paso 8).

5. **Compila con tu configuración y repite las medidas del paso 2:**
   ```bash
   ./scripts/quartz.sh build $L/trabajo --config $L/trabajo/publish/quartz.config.yaml --out $L/sitio 2>&1 | tail -2
   grep -rlI plausible $L/sitio | wc -l
   grep -rl 'fonts.googleapis.com/css' $L/sitio --include=*.html | wc -l
   grep -o '<title>[^<]*' $L/sitio/index.html | head -1
   grep -o '<html lang="[^"]*"' $L/sitio/index.html
   grep -m1 -o '<loc>[^<]*' $L/sitio/sitemap.xml
   ```
   Salida, algo como (los tiempos cambian):
   ```text
   Emitted 237 files to `/bc-obsidian/bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-02-configuracion/sitio` in 3s
   Done processing 11 files in 3s
   0
   0
   <title>Astronomía observacional · observar el cielo
   <html lang="es"
   <loc>https://usuario.github.io/astronomia/
   ```
   Las fuentes ahora viajan con el sitio:
   ```bash
   ls $L/sitio/static/fonts | wc -l
   ```
   Salida:
   ```text
   9
   ```

6. **Direcciones sin acentos.** Mira las notas de `domain/` cuyo nombre empieza por J:
   ```bash
   ls $L/sitio/domain | grep -i '^j'
   ```
   Algo como:
   ```text
   Júpiter.html
   jupiter-og-image.webp
   jupiter.html
   júpiter.html
   ```
   La página real es `jupiter.html`. Los otros dos son **redirecciones** que Quartz deja para que las direcciones antiguas (con acento) sigan funcionando:
   ```bash
   grep -o 'http-equiv="refresh"[^>]*' $L/sitio/domain/júpiter.html
   ```
   Salida:
   ```text
   http-equiv="refresh" content="0; url=../domain/jupiter"
   ```

7. **Error intencionado: `baseUrl` con protocolo.** Cambia en tu configuración la línea de `baseUrl` por esta y recompila a una carpeta temporal:
   ```yaml
     baseUrl: https://usuario.github.io/astronomia/
   ```
   ```bash
   ./scripts/quartz.sh build $L/trabajo --config $L/trabajo/publish/quartz.config.yaml --out /tmp/prueba > /dev/null 2>&1
   grep -m1 -o '<loc>[^<]*' /tmp/prueba/sitemap.xml
   cat /tmp/prueba/CNAME; echo
   ```
   Salida:
   ```text
   <loc>https://https://usuario.github.io/astronomia/
   https
   ```
   Quartz **no** avisa: el sitio compila, y el mapa del sitio lleva `https://https://` y el archivo `CNAME` (el que usa GitHub Pages para tu dominio) dice solo `https`. Es el tipo de fallo que solo ves si miras la salida. Devuelve la línea a `baseUrl: usuario.github.io/astronomia`.

8. **Error intencionado: sangría.** Quita los dos espacios de la línea `locale: es-ES` y valida:
   ```bash
   vaultcheck yaml $L/trabajo/publish/quartz.config.yaml | tail -3
   ```
   Algo como:
   ```text
   YAML invalido: mapping values are not allowed here
     in "bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-02-configuracion/trabajo/publish/quartz.config.yaml", line 6, column 10
   ```
   Quartz también falla con un volcado largo que termina en `[ELIFECYCLE] Command failed with exit code 1.`; el mensaje de `vaultcheck` es más corto. Restaura la sangría.

9. **Comprueba que la configuración no se publica.** Mira si algún `.yaml` salió en el sitio:
   ```bash
   ./scripts/quartz.sh build $L/trabajo --config $L/trabajo/publish/quartz.config.yaml --out $L/sitio > /dev/null 2>&1
   find $L/sitio -name '*.yaml' | wc -l
   ```
   Salida:
   ```text
   0
   ```
   Es por `- publish` en `ignorePatterns`. Bórralo, recompila y repite el `find`: verás `.../publish/quartz.config.yaml` dentro del sitio. Vuelve a ponerlo.

## Criterios de éxito

- [ ] El JSON del paso 4 muestra `analytics` en `null`, `fontOrigin` en `selfHosted` y `cdnCaching` en `false`.
- [ ] Tras el paso 5, `plausible` y `fonts.googleapis.com/css` dan 0 y la página sale con `lang="es"` y el título con tu sufijo.
- [ ] `sitemap.xml` empieza con `https://usuario.github.io/astronomia/` (paso 5).
- [ ] `ls $L/sitio/static/fonts | wc -l` da un número mayor que 0 (paso 5).
- [ ] Sabes explicar qué le pasa a `sitemap.xml` y a `CNAME` si `baseUrl` lleva `https://` (paso 7).
- [ ] `find $L/sitio -name '*.yaml' | wc -l` da 0 (paso 9).

## Reto extra

Cambia el color de los enlaces. Dentro de `theme` (junto a `cdnCaching: false`) añade:
```yaml
    colors:
      lightMode:
        secondary: "#7c4dff"
```
Recompila y busca el valor con `grep -rlI '7c4dff' $L/sitio`: aparece en la hoja de estilos `index-….css`, como `--secondary:#7c4dff`. ¿Qué tendrías que añadir para que el modo oscuro también cambie?

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 01 — Tu primera compilación](../lab-01-primera-compilacion/README.md) | [Lab 03 — Qué se publica y qué no](../lab-03-que-se-publica/README.md) → |

[↑ Semana 14](../../README.md)
