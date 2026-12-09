# Autograding

Cada semana trae un `checks.json` con comprobaciones automáticas del proyecto semanal. `scripts/verificar-semana.sh NN` las ejecuta dentro del laboratorio Docker y da 60 de los 100 puntos de **Producto** (los otros 40 los pone el instructor revisando calidad).

No hace falta tener Obsidian abierto: los checks leen los archivos del vault, igual que Obsidian.

## Contrato de `checks.json`

```json
{
  "semana": "03",
  "titulo": "Enlaces internos y backlinks",
  "checks": [
    {
      "id": "sin-enlaces-rotos",
      "descripcion": "Ningún enlace interno apunta a una nota que no existe",
      "cmd": "vaultcheck broken-links {proyecto}",
      "assert": "exit0",
      "pista": "3-proyecto/README.md, Paso a paso, paso 4"
    }
  ]
}
```

| Campo | Qué es |
|---|---|
| `id` | Identificador corto en kebab-case, único en la semana |
| `descripcion` | Lo que se comprueba, en una frase que entienda el estudiante |
| `cmd` | Comando bash. Admite los marcadores de abajo |
| `assert` | `exit0`, `exit!=0`, `exit=N`, `stdout~RE` o `stdout!~RE` (RE: regex extendida de `grep -E`) |
| `pista` | Dónde se arregla: archivo, sección y paso |

### Marcadores de `cmd`

| Marcador | Se sustituye por |
|---|---|
| `{proyecto}` | `bootcamp/week-NN-*/3-proyecto/starter` (o `solucion` con `ENTREGA=solucion`) |
| `{semana}` | `bootcamp/week-NN-*` |
| `{raiz}` | raíz del repositorio |

### `vaultcheck`

Función disponible en todo `cmd` y comando del laboratorio (`docker compose run --rm lab`, luego `vaultcheck --help`). Lee el vault como Obsidian: ignora carpetas que empiezan por punto, resuelve `[[enlaces]]` por nombre o por ruta y salta bloques de código y comentarios `%% %%`. Código: `scripts/vaultcheck/vaultcheck.py`.

| Subcomando | Sale con 0 si… | Imprime |
|---|---|---|
| `notes VAULT [--folder F]` | siempre | número de notas `.md` |
| `broken-links VAULT [--strict]` | ningún enlace roto (`--strict`: también `#encabezado` y `#^bloque`) | los enlaces rotos |
| `links VAULT NOTA` | siempre | destinos de los enlaces de NOTA |
| `backlinks VAULT NOTA [--min N]` | al menos N notas enlazan a NOTA | esas notas |
| `orphans VAULT` | ninguna nota sin enlaces de entrada ni de salida | las huérfanas |
| `prop VAULT NOTA CLAVE` | la property existe | su valor en JSON |
| `require-props VAULT --keys a,b [--folder F]` | toda nota (de F) tiene esas properties no vacías | las que fallan |
| `frontmatter VAULT` | todo frontmatter es YAML válido | los inválidos |
| `tags VAULT [--note NOTA]` | siempre | tags, uno por línea, en minúsculas |
| `toml ARCHIVO...` | todos son TOML válido | cada archivo como JSON, para leerlo con `jq` (`pyproject.toml`, semana 15) |
| `yaml ARCHIVO...` | todos son YAML válido | cada archivo como JSON, para leerlo con `jq` (los `.base`) |
| `blocks VAULT [--lang L] [--folder F]` | siempre | un JSON por línea por cada bloque de código (`file`, `lang`, `code`), para `jq -s` |
| `fields VAULT [--folder F]` | hay al menos un campo inline | `nota<TAB>clave` por cada campo inline de Dataview (`clave:: valor`) |
| `css ARCHIVO...` | todos son CSS sin errores de sintaxis (llaves, comillas, `;` entre declaraciones, comentarios) | cada archivo como JSON en una línea: `errors`, `rules` (selector y props), `declares` y `uses` (variables `--x`), `classes` e `imports`; para `jq` |
| `cssclasses VAULT` | alguna nota usa la property `cssclasses` | `nota<TAB>clase` por cada clase |
| `site-links SITIO [--strict]` | ningún enlace interno roto en un sitio HTML generado (`404.html` se omite; `--strict`: también los `#fragmentos`) | cada destino que falta y cuántas páginas lo enlazan (semana 14) |
| `cache VAULT` | siempre | en JSON, lo que el MetadataCache de Obsidian sabe de cada nota: `files` (por ruta: `frontmatter`, `links`, `embeds`, `frontmatterLinks`, `tags` del texto con `#`, `headings` con nivel; cada clave solo si la nota la tiene, sin posiciones), `resolvedLinks` y `unresolvedLinks` (semana 17) |
| `publish-state VAULT` | siempre | `nota<TAB>true` o `false`: si tiene `publish: true` (semana 14) |
| `tasks VAULT [--filter F] [--folder D]` | siempre | un JSON por línea por cada casilla `- [ ]` fuera de bloques de código (`file`, `line`, `status`, `text` y los campos de Tasks que reconoce al final de la línea: `due`, `scheduled`, `start`, `created`, `done`, `cancelled`, `recurrence`, `priority`; `invalid` lista las fechas imposibles). Con `--filter`, solo las que contienen el filtro global |

Desde la semana 14, `scripts/quartz.sh cached VAULT` compila el vault con Quartz una sola vez por contenido (guarda el sitio en `trabajo/sitio-check/`) e imprime la carpeta: los checks lo usan con `d=$({raiz}/scripts/quartz.sh cached {proyecto})`. Para los JSON de `.obsidian/` y los `.canvas` se usa `jq` directamente; los `.base` pasan antes por `vaultcheck yaml`.

Desde la semana 15:

- `scripts/postgres.sh temp` crea una base PostgreSQL vacía dentro del contenedor (un clúster en `/tmp/pg-temp`, una base nueva por llamada) e imprime su DSN, sin usuario ni contraseña: solo acepta conexiones por socket. La usan los checks del esquema y de las pruebas.
- `scripts/vaultapi.sh cached VAULT` instala `VAULT/api` con `uv sync --frozen`, lo indexa en una base temporal y deja la API escuchando en `127.0.0.1`, una vez por contenido del vault. Imprime una carpeta con `url`, `dsn` y `key` (la `API_KEY` de esa instancia): `d=$({raiz}/scripts/vaultapi.sh cached {proyecto}) && u=$(cat "$d/url")`.
- `scripts/postgres.sh serve` y `scripts/vaultapi.sh serve VAULT` son los puntos de entrada de los servicios `db` y `api` de `compose.yaml` (perfil `api`), para usar la API desde el navegador.

Desde la semana 16:

- `scripts/plugin.sh cached VAULT` copia `VAULT/.obsidian/plugins/vault-companion` sin `node_modules`, `main.js` ni `data.json` a `trabajo/plugin-check/`, la instala con `pnpm install --frozen-lockfile` y la compila con `pnpm build`, una vez por contenido. Imprime la carpeta compilada, o sale con 1 y las últimas líneas del error: `p=$({raiz}/scripts/plugin.sh cached {proyecto})`.
- `node scripts/plugin-harness.cjs PLUGIN VAULT info|run ID|set NOMBRE VALOR` carga `PLUGIN/main.js` en Node con un módulo `obsidian` falso (el vault se lee de `VAULT`, nada se escribe), llama a `onload()` e imprime un JSON: con `info`, comandos (id, nombre, tipo de callback), iconos, pestañas y ajustes; con `run`, lo que hizo un comando (notas y carpetas creadas, notas abiertas, texto insertado, portapapeles, avisos); con `set`, lo que guardó `saveData` al cambiar un ajuste. `--file RUTA` simula una nota activa y `--data JSON` sustituye a `data.json`. Lo que el plugin escribe con `console` sale por stderr. Solo imita la API que usa el bootcamp.

Desde la semana 17, el harness añade:

- `app.metadataCache` con los datos de `vaultcheck cache VAULT`, leídos la primera vez que el plugin lo usa (por eso funciona solo en el laboratorio), `getAllTags`, y `app.fileManager` (`processFrontMatter`, `renameFile`, `trashFile`). Lo que hacen sale en `frontmatter`, `renamed` (con `api`: `fileManager.renameFile` o `vault.rename`) y `trashed`, solo si el plugin los usa.
- Eventos: `on` de `vault`, `metadataCache` y `workspace` devuelve una referencia; `info` lista `events` (`source`, `name`, `registered`: si pasó por `registerEvent`).
- Vistas: `info` lista los tipos de `registerView` en `views`; `run` añade `leaves` (`type`, `side`, `revealed`) si el plugin abrió hojas, y `--repeat N` ejecuta el comando N veces. `view TIPO` abre la vista en una hoja de la barra derecha y devuelve `type`, `display`, `icon` y `lines` (el texto visible en orden, `[{tag, text}]`); `--switch RUTA` activa otra nota y lanza `file-open` y `active-leaf-change` (`afterSwitch`), y `--frontmatter JSON` mezcla ese JSON en el frontmatter de la nota activa y lanza `changed` (`afterChange`). Un `innerHTML` asignado sale en `innerHTML`.

Desde la semana 19:

- Los checks `mutante-*` copian `src/` y `package.json` del plugin compilado a una carpeta temporal, renombran `src/logic.ts` a `logic.orig.ts` y ponen en su lugar un archivo de `3-proyecto/mutantes/`, que reexporta el original y cambia una sola función por una versión con un error. Pasan si `node --test` **falla** (y si antes pasa con el código del estudiante). Los mutantes son públicos: el estudiante los ejecuta con el bucle del paso 3 del proyecto.
- `vaultcheck yaml` lee `on:` de un flujo de GitHub Actions como el booleano *true*: en jq, `.true` (o `.on // .true`).

## Reglas para escribir checks

1. **El `checks.json` se escribe antes que el contenido** de la semana: define qué produce el proyecto.
2. Cada check falla con el `starter/` sin tocar y pasa con la solución de referencia.
3. Un check comprueba una sola cosa y su pista apunta al paso exacto del proyecto que la produce.
4. Nada depende del dominio del estudiante: se comprueban estructura, cantidades y formato, nunca textos concretos de su tema.

## Soluciones de referencia

Viven en el repo privado `ergrato-dev/bc-instructor`, en `bc-obsidian/week-NN-slug/3-proyecto/solucion/`. Para validarlas:

```bash
cp -a ../bc-instructor/bc-obsidian/week-NN-slug/3-proyecto/solucion bootcamp/week-NN-slug/3-proyecto/
ENTREGA=solucion ./scripts/verificar-semana.sh NN
rm -rf bootcamp/week-NN-slug/3-proyecto/solucion
```

El último paso es obligatorio: ninguna solución se queda en este repositorio.
