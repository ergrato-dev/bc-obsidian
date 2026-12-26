# Proyecto Semana 13 — Vault versionado con Git y sincronizado con CouchDB

⏱ Duración estimada: 4 h

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Declara el uso de IA.** Tu entrega incluye un archivo `USO-IA.md`, también si no usaste IA. Sin él
> no se evalúa. Copia la [plantilla](../../../docs/plantillas/USO-IA.md) y lee la [política de uso de IA](../../../docs/uso-de-ia.md).
<!-- uso-ia:fin -->

## Objetivo

Que tu `knowledge-vault` tenga **historia** (git, con commits que cuentan lo que hiciste, una rama fusionada y una versión etiquetada), **una copia que se puede restaurar** (un remoto del que clonas un vault completo) y **sincronización entre dispositivos** (Self-hosted LiveSync contra tu CouchDB, cifrada de extremo a extremo), sin que la contraseña llegue nunca a un commit.

## Contexto

- Antes de abrir nada, decide **qué dispositivos** tendrá tu vault de verdad (el portátil y qué más: el móvil, otro equipo) y **cuál es el principal**, el único donde harás commits. Apúntalo: va a Home.
- La contraseña de CouchDB y la frase de paso de LiveSync son **tuyas**: no copies las de los labs. Guarda la frase en un gestor de contraseñas, no en el vault.
- Los labs usaron astronomía; tu proyecto usa tu dominio. Un historial que copia los mensajes de los labs («Júpiter», «Saturno») no cuenta para la calidad.

## Requisitos

| # | Requisito | Lo comprueba |
|---|---|---|
| 1 | Home.md viene de la semana 12 | autograding |
| 2 | La carpeta del vault es un repositorio git con rama `main` | autograding |
| 3 | `.gitignore` deja fuera `workspace.json`, `.trash/`, el código de los plugins y `data.json` de LiveSync | autograding |
| 4 | `data.json` de LiveSync nunca estuvo en git, en ninguna rama | autograding |
| 5 | Al menos 6 commits con mensaje `tipo: texto` y sin cambios pendientes | autograding |
| 6 | Una rama fusionada con un commit de fusión, sin ramas sin fusionar | autograding |
| 7 | Una etiqueta anotada `vN.N` | autograding |
| 8 | `origin` tiene la misma punta de `main` y las etiquetas; un clon nuevo es un vault completo y sin enlaces rotos | autograding |
| 9 | Ninguna nota con marcas de conflicto; todos los frontmatter válidos | autograding |
| 10 | Self-hosted LiveSync 1.0.50 instalado y activado, con los cuatro plugins anteriores | autograding |
| 11 | LiveSync en modo **LiveSync**, con cifrado de extremo a extremo y una base elegida | autograding |
| 12 | Al menos 21 notas en `domain/` con `type`, `status` y `created`; sin enlaces rotos | autograding |
| 13 | El historial cuenta lo que hiciste, Home explica la estrategia y la elección tiene razones | instructor |

## Paso a paso

### Paso 0 — Traer tu vault de la semana 12

En la raíz del repositorio, en la terminal de tu equipo:
```bash
cp -a bootcamp/week-12-css_snippets_y_temas/3-proyecto/starter/Home.md \
      bootcamp/week-12-css_snippets_y_temas/3-proyecto/starter/domain \
      bootcamp/week-12-css_snippets_y_temas/3-proyecto/starter/maps \
      bootcamp/week-12-css_snippets_y_temas/3-proyecto/starter/attachments \
      bootcamp/week-12-css_snippets_y_temas/3-proyecto/starter/inbox \
      bootcamp/week-12-css_snippets_y_temas/3-proyecto/starter/journal \
      bootcamp/week-12-css_snippets_y_temas/3-proyecto/starter/templates \
      bootcamp/week-12-css_snippets_y_temas/3-proyecto/starter/scripts \
      bootcamp/week-12-css_snippets_y_temas/3-proyecto/starter/views \
      bootcamp/week-13-git_y_sync_autohospedado/3-proyecto/starter/
cp -a bootcamp/week-12-css_snippets_y_temas/3-proyecto/starter/.obsidian/*.json bootcamp/week-12-css_snippets_y_temas/3-proyecto/starter/.obsidian/themes bootcamp/week-12-css_snippets_y_temas/3-proyecto/starter/.obsidian/snippets bootcamp/week-13-git_y_sync_autohospedado/3-proyecto/starter/.obsidian/
for p in dataview templater-obsidian obsidian-tasks-plugin quickadd; do
  mkdir -p bootcamp/week-13-git_y_sync_autohospedado/3-proyecto/starter/.obsidian/plugins/$p
  cp bootcamp/week-12-css_snippets_y_temas/3-proyecto/starter/.obsidian/plugins/$p/data.json bootcamp/week-13-git_y_sync_autohospedado/3-proyecto/starter/.obsidian/plugins/$p/
done
```
(sin salida)

Reinstala el código de los cuatro plugins en la terminal del laboratorio (`docker compose run --rm lab`):
```bash
cd bootcamp/week-13-git_y_sync_autohospedado/3-proyecto
for p in dataview templater-obsidian obsidian-tasks-plugin quickadd; do ../../../scripts/instalar-plugin.sh $p starter | tail -1; done
```
Salida: cuatro líneas `Instalado en starter/.obsidian/plugins/...`.

Todos los comandos de git de esta semana los ejecutas **en la terminal del laboratorio**, en `bootcamp/week-13-git_y_sync_autohospedado/3-proyecto/starter`. Allí la ruta del vault es `/bc-obsidian/…`, la misma que verá el autograding.

Abre como vault `bootcamp/week-13-git_y_sync_autohospedado/3-proyecto/starter` y confía en los plugins.

### Paso 1 — El repositorio

En el laboratorio, dentro de `starter`:
```bash
cd /bc-obsidian/bootcamp/week-13-git_y_sync_autohospedado/3-proyecto/starter
git init -b main
git config user.name "Tu nombre"
git config user.email "tu-correo@example.com"
git config core.quotepath false
git config pull.rebase false
git rev-parse --show-toplevel
```
Salida de la última orden:
```text
/bc-obsidian/bootcamp/week-13-git_y_sync_autohospedado/3-proyecto/starter
```
Debe terminar en `starter`. Si imprime `/bc-obsidian` a secas, git está usando el repositorio del bootcamp, no el del vault: la carpeta `.git` no se creó donde debía. **Todavía no hagas `git add`.**

El correo que escribas va a **todos tus commits para siempre**. Usa uno que te dé igual que se vea.

### Paso 2 — El `.gitignore`, antes que el primer commit

El `.gitignore` del starter solo cubre las ventanas y el código de los plugins. Ábrelo y sustituye la línea `TODO` por las reglas que faltan: la papelera local (`.trash/`), `.DS_Store` y **el archivo donde LiveSync guardará la contraseña**:
```text
.obsidian/plugins/obsidian-livesync/data.json
```
Comprueba las cinco rutas que importan, con la regla que las ignora:
```bash
for p in .obsidian/workspace.json .obsidian/workspace-mobile.json .trash/nota.md .obsidian/plugins/quickadd/main.js .obsidian/plugins/obsidian-livesync/data.json; do git check-ignore -v "$p"; done
```
Algo como (los números de línea dependen de cómo escribas el archivo):
```text
.gitignore:1:.obsidian/workspace.json	.obsidian/workspace.json
.gitignore:2:.obsidian/workspace-mobile.json	.obsidian/workspace-mobile.json
.gitignore:7:.trash/	.trash/nota.md
.gitignore:5:.obsidian/plugins/*/main.js	.obsidian/plugins/quickadd/main.js
.gitignore:9:.obsidian/plugins/obsidian-livesync/data.json	.obsidian/plugins/obsidian-livesync/data.json
```
Cinco líneas: las cinco rutas están ignoradas. Si falta una, ese archivo llegaría a git.

### Paso 3 — Un historial que se pueda leer

Commitea tu vault en **bloques por tema**, no en uno solo: un commit por cosa que lo justifique. Un reparto posible, con tus propios mensajes (el tipo va en inglés y el resto, en español):
```bash
git add .gitignore .obsidian/app.json .obsidian/core-plugins.json .obsidian/daily-notes.json .obsidian/templates.json .obsidian/types.json .obsidian/workspaces.json attachments inbox
git commit -m "chore: esqueleto del vault y reglas de git"
git add domain
git commit -m "feat: notas del dominio"
git add maps
git commit -m "feat: mapas, canvas y catálogo"
git add journal templates scripts views
git commit -m "feat: diario, plantillas y vistas"
git add .obsidian/community-plugins.json .obsidian/plugins
git commit -m "feat: plugins de la comunidad"
git add .obsidian/appearance.json .obsidian/themes .obsidian/snippets
git commit -m "feat: tema y snippets propios"
git add Home.md
git commit -m "docs: Home presenta el vault"
```
Algunos de esos archivos (`core-plugins.json`, `workspaces.json`…) solo existen si los creó tu configuración de la semana 06: si `git add` se queja de uno que no tienes, quítalo de la lista. Mira el resultado:
```bash
git log --oneline
git status --short
```
Algo como:
```text
0231e69 docs: Home presenta el vault
0e3dfda feat: tema y snippets propios
2d15f8f feat: plugins de la comunidad
b9b6d7b feat: diario, plantillas y vistas
2a4566d feat: mapas, canvas y catálogo
6de6eee feat: notas del dominio
c3a7a2f chore: esqueleto del vault y reglas de git
```
`git status --short` no imprime nada: ya nada queda sin commit. Si imprime algo, o falta incluirlo o falta ignorarlo: decide cuál.

### Paso 4 — LiveSync y una rama para la documentación

Primero la rama de documentación, que sale de `main`:
```bash
git switch -c docs/sincronizacion
```
En Obsidian, al final de **Home** escribe una sección `## Copias y sincronización` que explique, con tus palabras: qué va a git y qué no y por qué, qué hace LiveSync y qué hace git, cuál es tu dispositivo principal y qué regla sigues para no mezclar mecanismos. Commitea:
```bash
git commit -am "docs: explica la estrategia de copias y sincronización"
git switch main
```
Ahora, **en `main`**, instala LiveSync con la versión fijada y apunta en Home una línea sobre ello (**al final del archivo**: es lo que provocará un conflicto en el paso 5):
```bash
cd /bc-obsidian/bootcamp/week-13-git_y_sync_autohospedado/3-proyecto
../../../scripts/instalar-plugin.sh obsidian-livesync starter | tail -1
cd starter
```
Salida de `instalar-plugin.sh`:
```text
Instalado en starter/.obsidian/plugins/obsidian-livesync
```
Añade al final de `Home.md` la línea `Sincronización con Self-hosted LiveSync 1.0.50.` y commitea. Comprueba antes qué entra:
```bash
git add -A
git status --short
```
Algo como:
```text
M  .obsidian/community-plugins.json
A  .obsidian/plugins/obsidian-livesync/manifest.json
M  Home.md
```
Solo tres cambios: **el `manifest.json`, la lista de plugins y Home**. Si aparece `main.js`, `styles.css` o `data.json`, el `.gitignore` del paso 2 falló: arréglalo antes de seguir (`git restore --staged ruta` los saca de la preparación). Commitea:
```bash
git commit -m "feat: instala Self-hosted LiveSync"
```

### Paso 5 — Fusionar, resolver el conflicto y etiquetar

Las dos ramas añadieron cosas al **final de Home**: git no sabe cuál va primero.
```bash
git merge --no-ff -m "Merge branch 'docs/sincronizacion'" docs/sincronizacion
```
Salida:
```text
Auto-merging Home.md
CONFLICT (content): Merge conflict in Home.md
Automatic merge failed; fix conflicts and then commit the result.
```
Abre `Home.md` con tu editor: verás las marcas `<<<<<<<`, `=======` y `>>>>>>>` alrededor de tu línea de LiveSync y de la sección de la rama. **Deja ambas cosas**: primero la sección completa, y la línea de LiveSync dentro o debajo, como tenga sentido. Borra las tres marcas. Comprueba:
```bash
grep -nE '^(<<<<<<<|=======|>>>>>>>)' Home.md
vaultcheck frontmatter .
```
Salida de `grep`: (sin salida). Salida de `vaultcheck`:
```text
frontmatter valido en todas las notas
```
Cierra la fusión, borra la rama (ya está dentro de `main`) y etiqueta la versión:
```bash
git add Home.md
git commit -m "Merge branch 'docs/sincronizacion'"
git branch -d docs/sincronizacion
git tag -a v13.0 -m "Vault versionado y sincronizado"
git log --oneline --graph | head -5
```
Algo como:
```text
*   80a229f Merge branch 'docs/sincronizacion'
|\  
| * 3213f2c docs: explica la estrategia de copias y sincronización
* | f092e98 feat: instala Self-hosted LiveSync
|/  
```

### Paso 6 — El remoto y la prueba de restauración

El remoto es un repositorio *bare* **fuera** de `starter/` (y que git ignora en el repositorio del bootcamp):
```bash
git init --bare -b main ../remote.git
git remote add origin /bc-obsidian/bootcamp/week-13-git_y_sync_autohospedado/3-proyecto/remote.git
git push -u origin main --tags
```
Salida de `push` (resumida):
```text
To /bc-obsidian/bootcamp/week-13-git_y_sync_autohospedado/3-proyecto/remote.git
 * [new branch]      main -> main
 * [new tag]         v13.0 -> v13.0
branch 'main' set up to track 'origin/main'.
```
**Una copia no probada no es una copia.** Restáurala en una carpeta nueva y mira qué trae:
```bash
git clone ../remote.git /tmp/restauracion
vaultcheck notes /tmp/restauracion
vaultcheck broken-links /tmp/restauracion --strict
ls /tmp/restauracion/.obsidian/plugins
rm -rf /tmp/restauracion
```
Algo como (cambia el número de notas):
```text
27
sin enlaces rotos
dataview  obsidian-livesync  obsidian-tasks-plugin  quickadd  templater-obsidian
```
Hay un detalle que quizá no esperabas: en el clon **faltan el código de los plugins y `data.json`**. Es lo que querías: el vault se recupera entero y los plugins se reinstalan con `instalar-plugin.sh`. Cuando clones en un dispositivo nuevo, tendrás que volver a escribir la contraseña y la frase de paso de LiveSync: eso es el precio de no tenerlas en git.

### Paso 7 — Configurar LiveSync

En la terminal de tu equipo (raíz del repositorio), arranca CouchDB:
```bash
docker compose --profile sync up -d --build couchdb
```
En Obsidian, con el vault del proyecto abierto, **Settings → Community plugins** y activa **Self-hosted LiveSync**. Abre **Settings → Self-hosted LiveSync** y configura la conexión como en el [lab 05](../2-practicas/lab-05-livesync-entre-dos-vaults/README.md#instrucciones), pero con **tus** valores: base de datos `knowledge-vault`, una frase de paso nueva y modo **LiveSync**. Este es el dispositivo principal: es el que **sube** (**Rebuild**) la primera vez.

Comprueba en disco, en la terminal del laboratorio:
```bash
jq '{liveSync, encrypt, couchDB_DBNAME}' .obsidian/plugins/obsidian-livesync/data.json
```
Algo como (con la versión 1.0.50 las claves pueden estar cifradas y no verse):
```text
{
  "liveSync": true,
  "encrypt": true,
  "couchDB_DBNAME": "knowledge-vault"
}
```
Y que git no la ve:
```bash
git status --short
```
Salida: (sin salida). `data.json` existe, pero no aparece ni como `??`: el `.gitignore` del paso 2 hace su trabajo.

Si tienes un segundo dispositivo (o una copia del vault en otra carpeta, como en el lab 05), configúralo ahora con la misma base y la misma frase, pero **trayendo** lo del servidor, no subiendo.

### Paso 8 — Verificar y entregar

Comprueba que tu vault sigue cumpliendo lo de las semanas anteriores:
```bash
vaultcheck notes . --folder domain
vaultcheck broken-links . --strict
```
Salida: un número igual o mayor que 21 y `sin enlaces rotos`. Sal de `starter` y ejecuta el autograding desde la raíz:
```bash
cd /bc-obsidian
./scripts/verificar-semana.sh 13
```
Salida con todo bien:
```text
Semana 13 — Git y sync autohospedado

  ✅ Home.md viene de la semana 12, sin marcadores TODO
  ✅ Los cuatro plugins anteriores y obsidian-livesync están activados en community-plugins.json
  ✅ La carpeta del vault es la raíz de un repositorio git y su rama es main
  ✅ .gitignore deja fuera workspace.json, .trash/, el código de los plugins y data.json de LiveSync
  ✅ data.json de LiveSync nunca estuvo en git, en ninguna rama
  ✅ Al menos 6 commits y todos con mensaje tipo feat:, fix:, docs:, chore: o refactor: (un Revert de git también vale)
  ✅ No quedan cambios sin commit
  ✅ Hay un commit de fusión y ninguna rama queda sin fusionar en main
  ✅ Hay una etiqueta anotada vN.N (por ejemplo v13.0)
  ✅ origin existe y tiene la misma punta de main y las etiquetas
  ✅ Un clon nuevo del remoto es un vault completo: 21 notas o más y sin enlaces rotos
  ✅ Ninguna nota conserva marcadores de conflicto y todos los frontmatter son YAML válido
  ✅ El plugin obsidian-livesync está en la versión fijada, 1.0.50
  ✅ LiveSync está en modo LiveSync, con cifrado de extremo a extremo y una base de datos elegida
  ✅ domain/ tiene al menos 21 notas con type, status y created
  ✅ Ningún enlace interno roto, tampoco a encabezados ni bloques

16/16 comprobaciones superadas.
```
Si algo falla, su pista dice en qué paso se arregla. Cada commit nuevo que hagas después de hacer `push` hace fallar el check del remoto: vuelve a hacer `git push`.

## Entrega

La carpeta `starter/` con su `.git` (el remoto `remote.git` va a su lado, pero no se sube al repositorio del bootcamp) y tu sección **Copias y sincronización** en Home. Las respuestas de Conocimiento van en `respuestas-semana-13.md` fuera del vault.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 05 — LiveSync entre dos vaults](../2-practicas/lab-05-livesync-entre-dos-vaults/README.md) | [Rúbrica de evaluación](../rubrica-evaluacion.md) → |

[↑ Semana 13](../README.md)
