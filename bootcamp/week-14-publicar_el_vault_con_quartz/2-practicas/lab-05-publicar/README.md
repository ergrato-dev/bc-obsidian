# Lab 05 — Publicar

⏱ Duración estimada: ~90 min

## Objetivo

Dejar el sitio listo para publicarse: `baseUrl` coherente con la dirección real, sitemap y RSS comprobados, un flujo de GitHub Actions con versiones fijadas y permisos mínimos, y una batería de comprobaciones que ejecutas antes de subir nada. Aquí no se despliega a internet; todo lo que el flujo haría lo compruebas en tu equipo.

## Contexto

- Hosting, `baseUrl`, el flujo de Actions y cómo actualizar Quartz: [teoría 05](../../1-teoria/05-publicar-y-mantener.md).
- `starter/` es el vault del lab 4 terminado: sin consultas a medias, sin enlaces rotos, con `explicit-publish`. Le falta el flujo de publicación.
- El flujo de GitHub Actions **no se puede ejecutar** en el laboratorio: lo escribes, lo validas con `vaultcheck yaml` y `jq` y comparas con lo que hace `scripts/quartz.sh`, que son los mismos pasos.

## Instrucciones

0. Abre la terminal del laboratorio, deja la ruta, haz la copia y define el comando de compilación:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   L=bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-05-publicar
   cp -a $L/starter $L/trabajo
   B="./scripts/quartz.sh build $L/trabajo --config $L/trabajo/publish/quartz.config.yaml --out $L/sitio"
   $B > /dev/null 2>&1; echo "exit=$?"
   ```
   Salida:
   ```text
   exit=0
   ```
   Abre `trabajo` como vault en Obsidian (**Manage vaults…** → **Open folder as vault**).

1. **El mapa del sitio y el RSS.** Quartz los genera con `baseUrl`; cuéntalos y lee la cabecera del RSS:
   ```bash
   grep -c '<loc>' $L/sitio/sitemap.xml
   grep -c '<item>' $L/sitio/index.xml
   sed -n '4,6p' $L/sitio/index.xml
   grep -c 'quartz.jzhao.xyz' $L/sitio/sitemap.xml
   ```
   Salida:
   ```text
   20
   10
         <title>Astronomía observacional</title>
         <link>https://usuario.github.io/astronomia</link>
         <description>Últimas 10 notas on Astronomía observacional</description>
   0
   ```
   El sitemap lista 20 direcciones (las notas y las páginas de carpeta y de tag), el RSS las **10 más recientes**, y ninguno nombra el sitio de Quartz.

2. **Tu `baseUrl` de verdad.** El del starter (`usuario.github.io/astronomia`) es un ejemplo. Si publicarás en GitHub Pages desde tu repositorio `mi-vault` de la cuenta `mi-cuenta`, la dirección es `mi-cuenta.github.io/mi-vault`. Cámbialo en `trabajo/publish/quartz.config.yaml` por el tuyo (o déjalo si solo practicas), recompila y comprueba que todo lo derivado lo siguió:
   ```bash
   $B > /dev/null 2>&1
   grep -m1 -o '<loc>[^<]*' $L/sitio/sitemap.xml
   cat $L/sitio/CNAME; echo
   ```
   Con el ejemplo, la salida es:
   ```text
   <loc>https://usuario.github.io/astronomia/
   usuario.github.io
   ```
   `CNAME` lleva solo el dominio, sin la ruta. Con un dominio propio (`astro.example.com`) tendría ese nombre, y GitHub Pages lo usa para saber qué dominio servir.

3. **Pruébalo como lo vería un visitante.** En una terminal **de tu equipo**, en la raíz del repositorio:
   ```bash
   docker compose --profile site run --rm --service-ports site bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-05-publicar/sitio
   ```
   Salida:
   ```text
   Sirviendo bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-05-publicar/sitio en http://localhost:8080  (Ctrl+C para parar)
   ```
   En otra terminal **de tu equipo**:
   ```bash
   for u in / /domain/jupiter /domain/saturno.html /domain/nada /static/contentIndex.json /maps/catalogo-del-dominio.base; do printf '%s ' "$u"; curl -s -o /dev/null -w '%{http_code}\n' "http://localhost:8080$u"; done
   ```
   Salida:
   ```text
   / 200
   /domain/jupiter 200
   /domain/saturno.html 200
   /domain/nada 404
   /static/contentIndex.json 200
   /maps/catalogo-del-dominio.base 200
   ```
   Quartz escribe `jupiter.html` pero enlaza `/domain/jupiter`; un servidor tiene que resolver la segunda en la primera (Pages y Cloudflare lo hacen, y el servidor del laboratorio también). `/domain/nada` devuelve 404 de verdad, con la página `404.html` de tu sitio. Abre http://localhost:8080/domain/nada en el navegador para verla. Para el servidor con `Ctrl+C`.

4. **El flujo de publicación.** Crea `trabajo/.github/workflows/publish.yml` con tu editor de código (la carpeta `.github` empieza por punto: Obsidian no la muestra, y Quartz tampoco la publica). Copia este contenido, que son los mismos pasos que `scripts/quartz.sh` pero para el servidor de GitHub:
   ```yaml
   name: Publicar el sitio

   on:
     push:
       branches: [main]
     workflow_dispatch:

   # Permisos mínimos: leer el repositorio y publicar en Pages.
   permissions:
     contents: read
     pages: write
     id-token: write

   # Una publicación a la vez; no se cancela la que está en curso.
   concurrency:
     group: pages
     cancel-in-progress: false

   jobs:
     build:
       runs-on: ubuntu-24.04
       steps:
         - uses: actions/checkout@v6.1.0
           with:
             fetch-depth: 0 # Quartz saca las fechas de las notas del historial de git
         - uses: actions/setup-node@v7.1.0
           with:
             node-version: 24.22.3
         - uses: pnpm/action-setup@v6.1.0
           with:
             version: 11.28.12
         - name: Instalar Quartz 5.3.1
           run: |
             git clone -q -c advice.detachedHead=false --depth 1 --branch v5.3.1 https://github.com/jackyzha0/quartz.git "$RUNNER_TEMP/quartz"
             test "$(git -C "$RUNNER_TEMP/quartz" rev-parse HEAD)" = 5a740b3ae06569c5d67a911fcd58cb1353db8110
             cp publish/pnpm-lock.yaml publish/pnpm-workspace.yaml "$RUNNER_TEMP/quartz/"
             cd "$RUNNER_TEMP/quartz" && pnpm install --frozen-lockfile
         - name: Compilar el vault
           run: |
             cd "$RUNNER_TEMP/quartz"
             pnpm quartz build -d "$GITHUB_WORKSPACE" -C "$GITHUB_WORKSPACE/publish/quartz.config.yaml" -o "$RUNNER_TEMP/sitio"
         - uses: actions/upload-pages-artifact@v4.0.0
           with:
             path: ${{ runner.temp }}/sitio

     deploy:
       needs: build
       runs-on: ubuntu-24.04
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       steps:
         - id: deployment
           uses: actions/deploy-pages@v5.0.0
   ```
   Lee las decisiones una a una con la teoría 05 delante: permisos mínimos, `concurrency`, `fetch-depth: 0`, el commit de Quartz comprobado, `--frozen-lockfile`. El flujo copia dos archivos desde `publish/` del vault: el lockfile y el `pnpm-workspace.yaml`. Cópialos tú desde el laboratorio:
   ```bash
   cp lab/quartz/pnpm-lock.yaml lab/quartz/pnpm-workspace.yaml $L/trabajo/publish/
   $B > /dev/null 2>&1; echo "exit=$?"
   find $L/sitio \( -name '*.yml' -o -name 'pnpm-*' \) | wc -l
   ```
   Salida:
   ```text
   exit=0
   0
   ```
   El sitio compila igual y ni el flujo ni el lockfile salen publicados (`publish` está en `ignorePatterns` y las carpetas con punto no se leen).

5. **Valida el flujo sin ejecutarlo.** `vaultcheck yaml` lo lee y `jq` pregunta:
   ```bash
   W=$L/trabajo/.github/workflows/publish.yml
   vaultcheck yaml $W | jq -c '.permissions'
   vaultcheck yaml $W | jq -r '.jobs[].steps[]?.uses // empty'
   ```
   Salida:
   ```text
   {"contents":"read","pages":"write","id-token":"write"}
   actions/checkout@v6.1.0
   actions/setup-node@v7.1.0
   pnpm/action-setup@v6.1.0
   actions/upload-pages-artifact@v4.0.0
   actions/deploy-pages@v5.0.0
   ```
   Cinco actions, cada una con una versión exacta. Comprueba que **todas** lo están, que se instala con el lockfile y que no hay npm:
   ```bash
   vaultcheck yaml $W | jq -e '[.jobs[].steps[]?.uses // empty] | all(test("@v[0-9]+\\.[0-9]+\\.[0-9]+$"))'
   grep -c 'pnpm install --frozen-lockfile' $W
   grep -cE '(^|[^a-z])(npm|npx) ' $W
   ```
   Salida:
   ```text
   true
   1
   0
   ```

6. **Error intencionado: una versión suelta.** Cambia `actions/checkout@v6.1.0` por `actions/checkout@main` y repite la comprobación:
   ```bash
   sed -i 's#actions/checkout@v6.1.0#actions/checkout@main#' $W
   vaultcheck yaml $W | jq -e '[.jobs[].steps[]?.uses // empty] | all(test("@v[0-9]+\\.[0-9]+\\.[0-9]+$"))'; echo "exit=$?"
   vaultcheck yaml $W | jq -r '.jobs[].steps[]?.uses // empty' | grep -v '@v[0-9]*\.[0-9]*\.[0-9]*$'
   ```
   Salida:
   ```text
   false
   exit=1
   actions/checkout@main
   ```
   Con `@main`, mañana el flujo ejecutaría código que nadie ha revisado. Restaura `@v6.1.0`.

7. **¿Hay una versión más nueva de Quartz?** Mira las últimas publicadas y calcula si te servirían según la regla del bootcamp (7 días o más, y no la última):
   ```bash
   curl -s https://api.github.com/repos/jackyzha0/quartz/releases | jq -r '.[0:4][] | "\(.tag_name) \(.published_at)"'
   ```
   Algo como (cambia con el tiempo):
   ```text
   v5.5.0 2026-12-05T19:46:28Z
   v5.4.2 2026-12-01T01:08:42Z
   v5.4.1 2026-11-30T21:52:02Z
   v5.4.0 2026-11-30T11:04:10Z
   ```
   Al escribir el bootcamp (8 de diciembre de 2026) la última era la 5.5.0, con 3 días: no cumple. La 5.4.2 tiene 7 días: sí cumpliría, pero **no** se adopta por el simple hecho de existir; cambiar de versión exige regenerar el lockfile y repasar el flujo (teoría 05). Anota qué cambiarías y en cuántos archivos: `scripts/quartz.sh`, `publish.yml`, `docs/stack-versions.md` y el lockfile.

8. **Lista final.** Con el sitio compilado, ejecuta las comprobaciones que harías antes de dar un push:
   ```bash
   $B > /dev/null 2>&1
   vaultcheck site-links $L/sitio --strict; echo "exit=$?"
   grep -c 'quartz.jzhao.xyz' $L/sitio/sitemap.xml
   grep -rlI plausible $L/sitio | wc -l
   grep -rl 'fonts.googleapis.com/css' $L/sitio --include=*.html | wc -l
   ```
   Salida:
   ```text
   exit=0
   0
   0
   0
   ```
   Sin enlaces rotos, sin la dirección de Quartz, sin estadísticas de terceros y sin Google Fonts.

9. **Qué harías al subirlo de verdad.** No lo ejecutes ahora: pasa por la interfaz de GitHub en tu repositorio. Algo como: **Settings → Pages → Build and deployment → Source → GitHub Actions**; después un `git push` a `main` lanza el flujo y la pestaña **Actions** muestra los dos trabajos, `build` y `deploy`. Anota cómo comprobarías que lo publicado es lo que esperas (pista: una ventana privada y `curl` contra la dirección real).

## Criterios de éxito

- [ ] `grep -c '<loc>' $L/sitio/sitemap.xml` da 20 y el RSS tiene 10 `<item>` (paso 1).
- [ ] El servidor responde 200 en `/`, `/domain/jupiter` y `/static/contentIndex.json`, y 404 en `/domain/nada` (paso 3).
- [ ] El flujo declara `contents: read`, `pages: write` e `id-token: write` y las cinco actions con versión exacta (paso 5).
- [ ] Con `@main` la comprobación sale con 1 y señala la action (paso 6).
- [ ] La lista final da `exit=0` y tres ceros (paso 8).

## Reto extra

El flujo y `scripts/quartz.sh` repiten la etiqueta y el commit de Quartz en dos sitios. ¿Qué podría salir mal si cambias uno y no el otro? Escribe un comando con `grep -o` que extraiga el commit de ambos archivos y los compare.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 04 — Lo que Quartz no entiende](../lab-04-lo-que-quartz-no-entiende/README.md) | [Proyecto — Sitio estático del vault publicado con Quartz](../../3-proyecto/README.md) → |

[↑ Semana 14](../../README.md)
