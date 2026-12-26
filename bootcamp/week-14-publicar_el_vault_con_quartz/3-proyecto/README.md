# Proyecto Semana 14 — Sitio estático del vault publicado con Quartz

⏱ Duración estimada: 4 h

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Declara el uso de IA.** Tu entrega incluye un archivo `USO-IA.md`, también si no usaste IA. Sin él
> no se evalúa. Copia la [plantilla](../../../docs/plantillas/USO-IA.md) y lee la [política de uso de IA](../../../docs/uso-de-ia.md).
<!-- uso-ia:fin -->

## Objetivo

Que tu `knowledge-vault` tenga una **cara pública**: un sitio estático compilado con Quartz 5.3.1, con una configuración tuya y versionada, que publica solo las notas que decidiste (y ninguna fuga), no muestra consultas a medias ni enlaces rotos, y se despliega con un flujo de GitHub Actions de versiones fijadas. Lo compruebas todo en tu equipo, sin subir nada.

## Contexto

- Partes del vault de la semana 13, **con su repositorio git**: la publicación es una parte más de su historia.
- Los labs usaron astronomía; tu proyecto usa tu dominio. Decide tú qué es público: un sitio con todo lo que había en el vault no cuenta como decisión.
- Quartz y el flujo van con las versiones fijadas del bootcamp (`docs/stack-versions.md`). No cambies ninguna.

## Requisitos

| # | Requisito | Lo comprueba |
|---|---|---|
| 1 | El vault de la semana 13 está completo: 21 notas o más en `domain/` con `type`, `status` y `created`, sin enlaces rotos | autograding |
| 2 | `publish/quartz.config.yaml` es YAML válido, con título propio, `locale` en español y `baseUrl` de dominio (sin `https://`) | autograding |
| 3 | Estadísticas apagadas (`analytics: null`) y fuentes servidas por tu sitio (`selfHosted` y `cdnCaching: false`), sin nada de Google Fonts en las páginas | autograding |
| 4 | `explicit-publish` activado, `publishAssets: referenced` e `ignorePatterns` con `journal`, `inbox`, `templates`, `.obsidian` y `publish` | autograding |
| 5 | Home es la portada del sitio (`permalink: index`) y el sitio compila con `index.html` en la raíz | autograding |
| 6 | Ninguna nota sin `publish: true` está en el sitio; ninguna carpeta privada sale; ningún token ni clave privada en el sitio | autograding |
| 7 | Al menos 15 notas de `domain/` publicadas | autograding |
| 8 | Ninguna consulta `dataview`, `dataviewjs` o `tasks` sin ejecutar en las páginas | autograding |
| 9 | Ningún enlace roto en el sitio, ni a notas no publicadas | autograding |
| 10 | `sitemap.xml` usa tu `baseUrl` | autograding |
| 11 | Flujo de GitHub Actions con permisos mínimos, versiones exactas, pnpm y lockfile; `publish/` trae el lockfile de Quartz 5.3.1 | autograding |
| 12 | Configuración, lockfile y flujo están en git, sin cambios pendientes y con commits `tipo: texto` | autograding |
| 13 | Home pública coherente, decisiones de publicación razonadas y adaptación de lo que Quartz no traduce sin perder información | instructor |

## Paso a paso

### Paso 0 — Traer tu vault de la semana 13

En la raíz del repositorio, en la terminal de tu equipo:
```bash
cp -a bootcamp/week-13-git_y_sync_autohospedado/3-proyecto/starter/. bootcamp/week-14-publicar_el_vault_con_quartz/3-proyecto/starter/
rm bootcamp/week-14-publicar_el_vault_con_quartz/3-proyecto/starter/.github/workflows/.gitkeep
```
(sin salida)

El `.` final copia también las carpetas ocultas: `.git/` (tu historia de la semana 13), `.obsidian/` y `.gitignore`. Sobrescribe el `Home.md` del starter con el tuyo y conserva `publish/quartz.config.yaml` y `.github/`, que son nuevos. Todo lo siguiente ocurre **en el laboratorio**:
```bash
docker compose run --rm lab
```
Dentro del contenedor:
```bash
V=bootcamp/week-14-publicar_el_vault_con_quartz/3-proyecto/starter
git -C $V log --oneline | wc -l
git -C $V status --short
vaultcheck notes $V --folder domain
```
Algo como (los números dependen de tu historia y de tu dominio):
```text
7
?? .github/
?? publish/
23
```
Tu historial ya existe, git ve las dos carpetas nuevas y tienes tus notas. Abre `bootcamp/week-14-publicar_el_vault_con_quartz/3-proyecto/starter` como vault en Obsidian (**Manage vaults…** → **Open folder as vault**).

### Paso 1 — Compilar sin configurar y ver qué se cuela

```bash
./scripts/quartz.sh setup
./scripts/quartz.sh build $V --out $V/../sitio 2>&1 | grep -E 'Found|Filtered|Emitted'
```
Salida, algo como (el `setup` imprime `Quartz v5.3.1 listo en trabajo/quartz`):
```text
Found 41 input files from `/tmp/tmp.sTnh0yGe3p` in 31ms
Filtered out 0 files in 142μs
Emitted 330 files to `/bc-obsidian/bootcamp/week-14-publicar_el_vault_con_quartz/3-proyecto/sitio` in 4s
```
Esta compilación usa la configuración **por defecto** (todavía no hay una tuya). Mira qué carpetas del vault llegaron al índice de búsqueda:
```bash
jq -r '.[].filePath' $V/../sitio/static/contentIndex.json | grep -v '^tags/' | cut -d/ -f1 | sort | uniq -c
ls $V/../sitio/index.html
```
Algo como:
```text
      1 Home.md
     21 domain
      6 journal
      6 maps
ls: cannot access 'bootcamp/week-14-publicar_el_vault_con_quartz/3-proyecto/starter/../sitio/index.html': No such file or directory
```
Tu diario ya está en el sitio, y la raíz no tiene página. Apunta en un papel qué carpetas y qué archivos **no** quieres ver ahí: es la lista del paso 3.

### Paso 2 — Tu configuración

Abre `starter/publish/quartz.config.yaml` con tu editor de código y sustituye todo su contenido por esto, cambiando lo marcado con `<…>`:
```yaml
# Configuración de Quartz 5.3.1 para este vault. Solo lo que difiere de la de Quartz.
extends: default
configuration:
  pageTitle: <título de tu sitio, sobre tu dominio>
  pageTitleSuffix: " · <frase corta>"
  locale: es-ES
  # Sin https:// ni barra final; con el nombre del repositorio si usas GitHub Pages sin dominio propio.
  baseUrl: <tu-cuenta>.github.io/<tu-repositorio>
  # El valor por defecto activa Plausible: sin esta línea el sitio mide a sus visitas.
  analytics: null
  slugs:
    stripDiacritics: true
  # selfHosted descarga las fuentes al compilar; cdnCaching: false quita el enlace a Google Fonts.
  fonts:
    fontOrigin: selfHosted
  theme:
    cdnCaching: false
```
Comprueba el YAML con `jq` (cada línea de la salida debe tener el valor que escribiste):
```bash
vaultcheck yaml $V/publish/quartz.config.yaml | jq -c '.configuration | {pageTitle, locale, baseUrl, analytics, fonts, theme}'
```
Algo como:
```text
{"pageTitle":"Astronomía observacional","locale":"es-ES","baseUrl":"usuario.github.io/astronomia","analytics":null,"fonts":{"fontOrigin":"selfHosted"},"theme":{"cdnCaching":false}}
```

### Paso 3 — Qué se publica

1. **Carpetas.** Al final de `configuration` añade `publishAssets` e `ignorePatterns`, con tu lista del paso 1. Recuerda que **reemplaza** la de Quartz, y que `publish` evita que la propia configuración se copie al sitio:
   ```yaml
     publishAssets: referenced
     ignorePatterns:
       - private
       - templates
       - .obsidian
       - publish
       - journal
       - inbox
       - scripts
       - views
   ```
2. **Notas.** Al final del archivo, a la altura de `configuration`, activa la lista de permitidos:
   ```yaml
   plugins:
     - source: "@quartz-community/explicit-publish"
       enabled: true
   ```
3. **Portada.** Home es tu nota interna de vault; convierte su contenido en una presentación **pública** de tu dominio (qué es, por dónde empezar, qué no se publica) y quítale lo que habla del vault por dentro (plugins, sincronización, atajos). Empieza el archivo con:
   ```markdown
   ---
   title: <el mismo título del sitio>
   permalink: index
   publish: true
   ---
   ```
4. **Marca las notas.** Añade `publish: true` a las notas que decidiste publicar (`domain/`, los mapas…). Para todas las de `domain/` a la vez, desde el laboratorio:
   ```bash
   find $V/domain -name '*.md' -print0 | xargs -0 sed -i '1a publish: true'
   ```
   Funciona porque cada nota empieza con `---`. Si algunas **no** deben salir (borradores, notas personales), exclúyelas con `! -name 'Nombre.md'` o quítales después la línea. Comprueba cuántas quedan:
   ```bash
   vaultcheck publish-state $V | awk -F'\t' '{print $2}' | sort | uniq -c
   ```
   Algo como:
   ```text
         9 false
        29 true
   ```
5. **Compila y cruza listas.** Las notas del índice de búsqueda no pueden incluir ninguna `false`:
   ```bash
   ./scripts/quartz.sh build $V --config $V/publish/quartz.config.yaml --out $V/../sitio 2>&1 | grep -E 'Found|Filtered|ℹ'
   jq -r '.[].filePath' $V/../sitio/static/contentIndex.json | sort -u > /tmp/en-sitio.txt
   vaultcheck publish-state $V | awk -F'\t' '$2 == "false" {print $1}' | sort -u | comm -12 - /tmp/en-sitio.txt
   ls $V/../sitio | grep -E '^(journal|inbox|templates|scripts|views)$'
   ls $V/../sitio/index.html
   ```
   Salida, algo como:
   ```text
   Found 33 input files from `/tmp/tmp.9kXq1LwZ0c` in 24ms
   Filtered out 4 files in 160μs
   bootcamp/week-14-publicar_el_vault_con_quartz/3-proyecto/starter/../sitio/index.html
   ```
   El `comm` y el `ls | grep` no imprimen nada: ninguna nota `false` ni ninguna carpeta privada está en el sitio, y la portada ya existe. Si aparece `ℹ [links]`, sigue con el paso 4.

### Paso 4 — Lo que Quartz no traduce

1. Busca las consultas sin ejecutar y los enlaces rotos del sitio, con las mismas búsquedas del lab 4:
   ```bash
   grep -rlE 'data-language="(dataview|dataviewjs|tasks)"' $V/../sitio --include=*.html | sed "s|$V/../sitio/||" | sort
   grep -rlE 'class="[^"]*internal[^"]*broken' $V/../sitio --include=*.html | sed "s|$V/../sitio/||" | sort
   vaultcheck site-links $V/../sitio --strict
   ```
   Algo como:
   ```text
   domain/jupiter.html
   maps/panel-del-dominio.html
   domain/pleyades.html
   2026-12-08  <- 1 página(s), p. ej. domain/pleyades.html
   ```
   Las tres búsquedas deben quedar vacías.
2. Para cada resultado elige una de las cuatro salidas de la [teoría 04](../1-teoria/04-lo-que-quartz-entiende-y-lo-que-no.md): no publicar la nota (`publish: false` y quitar los enlaces que le llegan), sustituir la consulta por contenido estático, dejar solo el resultado, o aceptar la diferencia. **No** borres información de tu dominio solo para pasar la comprobación.
3. Recompila y repite hasta que las tres búsquedas del punto 1 no impriman nada.

### Paso 5 — El flujo de publicación

1. Copia el lockfile de Quartz al vault, como en el lab 5:
   ```bash
   cp lab/quartz/pnpm-lock.yaml lab/quartz/pnpm-workspace.yaml $V/publish/
   ```
   (sin salida)
2. Crea `starter/.github/workflows/publish.yml` con tu editor de código y copia este contenido **sin cambiar ninguna versión**:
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
3. Compruébalo igual que en el lab 5:
   ```bash
   W=$V/.github/workflows/publish.yml
   vaultcheck yaml $W | jq -c '.permissions'
   vaultcheck yaml $W | jq -e '[.jobs[].steps[]?.uses // empty] | all(test("@v[0-9]+\\.[0-9]+\\.[0-9]+$"))'
   cmp $V/publish/pnpm-lock.yaml lab/quartz/pnpm-lock.yaml && echo "lockfile igual"
   ```
   Salida:
   ```text
   {"contents":"read","pages":"write","id-token":"write"}
   true
   lockfile igual
   ```

### Paso 6 — Commits y verificación

Dentro del laboratorio, haz **un commit por tema** en tu repositorio (mensajes `tipo: texto` sobre tu dominio, no los de los labs):
```bash
cd /bc-obsidian/bootcamp/week-14-publicar_el_vault_con_quartz/3-proyecto/starter
git add publish/quartz.config.yaml
git commit -m "feat: configuración de Quartz para el sitio"
git add Home.md domain maps
git commit -m "docs: portada pública y notas con publish true"
git add publish/pnpm-lock.yaml publish/pnpm-workspace.yaml .github
git commit -m "chore: flujo de publicación en GitHub Pages"
git status --short
cd /bc-obsidian
```
Los `git add` de arriba son un ejemplo: añade lo que hayas tocado (notas despublicadas, adaptaciones del paso 4…) en commits que cuenten qué hiciste. `git status --short` no debe imprimir nada.

Verifica:
```bash
./scripts/verificar-semana.sh 14
```
Salida esperada, con las 27 comprobaciones en verde:
```text
Semana 14 — Publicar el vault con Quartz

  ✅ Home.md se publica como portada del sitio (permalink: index) y no tiene marcadores TODO
  ✅ domain/ tiene al menos 21 notas con type, status y created
  ✅ Ningún enlace interno roto en el vault, tampoco a encabezados ni bloques
  ✅ publish/quartz.config.yaml es YAML válido y ya no tiene marcadores TODO
  ✅ El sitio tiene título propio y locale en español
  ✅ baseUrl es un dominio (con ruta si hace falta), sin https:// y distinto del de Quartz
  ✅ analytics está desactivado explícitamente (null)
  ✅ Las fuentes no se piden a Google en cada visita (selfHosted o local, y sin CDN de Google)
  ✅ El plugin explicit-publish está activado: solo sale lo que lleva publish: true
  ✅ publishAssets es referenced: solo salen las imágenes que usa una nota publicada
  ✅ ignorePatterns deja fuera journal, inbox, templates, .obsidian y publish
  ✅ El vault compila con Quartz y el sitio tiene portada en la raíz (index.html)
  ✅ Ninguna nota sin publish: true aparece en el sitio
  ✅ El sitio no tiene journal, inbox, templates, scripts, views ni .obsidian
  ✅ El sitio publica al menos 15 notas de domain/
  ✅ Ninguna página ni archivo del sitio contiene un token ni una clave privada
  ✅ Ninguna página publicada muestra consultas dataview, dataviewjs o tasks sin ejecutar
  ✅ El sitio no tiene enlaces rotos ni enlaces a notas no publicadas
  ✅ Las páginas no cargan nada de Google Fonts
  ✅ sitemap.xml usa el baseUrl de tu configuración
  ✅ Hay un flujo de GitHub Actions que sube el sitio y lo despliega en Pages con permisos mínimos
  ✅ Cada action, Node, pnpm y Quartz están fijados a una versión exacta, sin latest ni ramas
  ✅ El flujo instala con pnpm y el lockfile, nunca con npm
  ✅ publish/ trae el pnpm-lock.yaml y el pnpm-workspace.yaml de Quartz 5.3.1 sin cambios
  ✅ La configuración, el lockfile y el flujo están en git
  ✅ No quedan cambios sin commit
  ✅ Todos los commits tienen mensaje tipo feat:, fix:, docs:, chore: o refactor: (un Revert de git también vale)

27/27 comprobaciones superadas.
```
Si alguna falla, su pista dice en qué paso se arregla. El resto de la nota (los 40 puntos de calidad) lo revisa el instructor sobre tu sitio compilado: [rúbrica](../rubrica-evaluacion.md).

## Entrega

- El repositorio del vault (`3-proyecto/starter`) con la configuración, el flujo y el historial.
- El sitio compilado no se entrega: lo regenera quien corrige con `./scripts/quartz.sh build`.
- Un párrafo al final de tu **Home** (sección «Sobre este sitio») que explique qué se publica, qué no y por qué.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 05 — Publicar](../2-practicas/lab-05-publicar/README.md) | [Rúbrica de evaluación](../rubrica-evaluacion.md) → |

[↑ Semana 14](../README.md)
