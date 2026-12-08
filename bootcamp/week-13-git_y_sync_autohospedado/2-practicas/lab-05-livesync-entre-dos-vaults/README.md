# Lab 05 — LiveSync entre dos vaults

⏱ Duración estimada: ~90 min

## Objetivo

Instalar **Self-hosted LiveSync** en dos copias del mismo vault (un «portátil» y un «móvil»), conectarlas al CouchDB del lab 04 con cifrado de extremo a extremo y comprobar que una nota escrita en una aparece en la otra. Por el camino: dejar la contraseña fuera de git **antes** de que exista, y diagnosticar un fallo de CORS.

## Contexto

- Cómo funciona el plugin y qué hay que configurar en el servidor: [teoría 03](../../1-teoria/03-sync-autohospedado-con-couchdb.md). Cuándo usarlo con git: [teoría 04](../../1-teoria/04-elegir-una-estrategia.md).
- `starter/` es el vault de astronomía con un `.gitignore` que solo deja fuera el código de los plugins. **No** protege la contraseña de LiveSync: lo arreglas tú en el paso 2.
- Los nombres de los ajustes de LiveSync cambian entre versiones. Este lab usa la **1.0.50**, que es la que instala `scripts/instalar-plugin.sh`. Donde ves **Algo como**, los nombres exactos pueden variar: busca lo equivalente.

## Instrucciones

0. **Servidor.** En la terminal de tu equipo, en la raíz del repositorio, arranca CouchDB (si lo dejaste parado en el lab 04):
   ```bash
   docker compose --profile sync up -d --build couchdb
   ```
   Abre la **terminal del laboratorio** (`docker compose run --rm lab`) y, dentro:
   ```bash
   cd bootcamp/week-13-git_y_sync_autohospedado/2-practicas/lab-05-livesync-entre-dos-vaults
   mkdir trabajo
   ```

1. **Dos dispositivos, un plugin.** Copia el vault dos veces e instala LiveSync en cada una con la versión fijada (el script comprueba el SHA-256 de cada archivo):
   ```bash
   cp -a starter trabajo/portatil
   cp -a starter trabajo/movil
   /bc-obsidian/scripts/instalar-plugin.sh obsidian-livesync trabajo/portatil
   /bc-obsidian/scripts/instalar-plugin.sh obsidian-livesync trabajo/movil
   ```
   Cada instalación imprime:
   ```text
   Descargando obsidian-livesync 1.0.50 de github.com/vrtmrz/obsidian-livesync
   main.js: OK
   manifest.json: OK
   styles.css: OK
   Instalado en trabajo/portatil/.obsidian/plugins/obsidian-livesync
   ```
   Comprueba que quedó activado en la lista:
   ```bash
   cat trabajo/portatil/.obsidian/community-plugins.json
   ```
   Salida:
   ```text
   [
     "obsidian-livesync"
   ]
   ```

2. **La contraseña fuera de git, antes de que exista.** Convierte el portátil en repositorio y pregunta si git ignoraría el archivo donde LiveSync guardará su configuración (todavía no existe, pero la regla vale igual):
   ```bash
   cd trabajo/portatil
   git init -b main
   git config user.name "Ana Prueba"
   git config user.email "ana@example.com"
   git check-ignore -v .obsidian/plugins/obsidian-livesync/data.json
   ```
   (sin salida: **ninguna regla lo ignora**; un `git add -A` lo subiría). Añade la regla al final de `.gitignore` con tu editor:
   ```text
   # Configuración de LiveSync: contiene la contraseña de CouchDB y la frase de paso.
   .obsidian/plugins/obsidian-livesync/data.json
   ```
   Vuelve a preguntar:
   ```bash
   git check-ignore -v .obsidian/plugins/obsidian-livesync/data.json
   ```
   Salida (el número de línea depende de dónde la escribiste):
   ```text
   .gitignore:9:.obsidian/plugins/obsidian-livesync/data.json	.obsidian/plugins/obsidian-livesync/data.json
   ```
   Haz lo mismo en el móvil: copia las dos líneas a `trabajo/movil/.gitignore` (no hace falta que sea un repositorio; el móvil no hace commits). Vuelve a la carpeta del lab (`cd ../..`).

3. **Activa el plugin en el portátil.** En Obsidian: **Manage vaults…** → **Open folder as vault** → `trabajo/portatil` (`bootcamp/week-13-git_y_sync_autohospedado/2-practicas/lab-05-livesync-entre-dos-vaults/trabajo/portatil`). Obsidian te pregunta si confías en el autor del vault: **Trust author and enable plugins**. Después ve a **Settings → Community plugins** y comprueba que **Self-hosted LiveSync** está en la lista y con el interruptor activado. Si aparece **Turn on community plugins**, púlsalo.

4. **Configura la conexión.** Abre **Settings → Self-hosted LiveSync** (en la lista de la izquierda, bajo **Community plugins**). El plugin tiene varias pestañas y una de ellas es la configuración remota. Algo como **Remote Configuration**. Rellena, con el tipo de servidor **CouchDB**:

   | Ajuste | Valor |
   |---|---|
   | **URI** | `http://localhost:5984` |
   | **Username** | `admin` |
   | **Password** | `lab-clave-local` |
   | **Database name** | `lab-vault` |
   | **End-to-end encryption** | activado |
   | **Passphrase** | una frase de al menos 12 caracteres, la que quieras; apúntala: la usarás en el móvil |

   Pulsa el botón de prueba (algo como **Test database connection**) y después el de comprobar y arreglar la configuración del servidor (algo como **Check database configuration**). Deberías ver que la conexión funciona y que no hay nada que arreglar (`livesync.ini` ya lo hizo). Después, en la pestaña de sincronización (algo como **Sync Settings**), elige el modo **LiveSync**.

   Si ahora aparece un botón para crear la base de datos del servidor con lo que tienes en este vault (algo como **Rebuild everything** o **Overwrite server data with local**), este es el dispositivo que **sube**: púlsalo **aquí y solo aquí**.

5. **Lo que acaba de escribir el plugin.** En la terminal del laboratorio:
   ```bash
   jq 'keys | map(select(test("couchDB|encrypt|liveSync|passphrase")))' trabajo/portatil/.obsidian/plugins/obsidian-livesync/data.json
   ```
   Algo como (las claves exactas dependen de la versión):
   ```text
   [
     "couchDB_DBNAME",
     "couchDB_PASSWORD",
     "couchDB_URI",
     "couchDB_USER",
     "encrypt",
     "liveSync",
     "passphrase"
   ]
   ```
   Ahí está tu contraseña, en texto. Esa es la razón del paso 2. Comprueba que git no la ve:
   ```bash
   cd trabajo/portatil
   git status --short .obsidian
   git add -A
   git ls-files .obsidian
   cd ../..
   ```
   Salida de `git ls-files`:
   ```text
   .obsidian/app.json
   .obsidian/appearance.json
   .obsidian/community-plugins.json
   .obsidian/plugins/obsidian-livesync/manifest.json
   ```
   `data.json`, `main.js` y `styles.css` **no** están. En algunas versiones el plugin guarda las claves cifradas (`encryptedCouchDBConnection` en vez de `couchDB_URI`): si ves eso, también vale, y no cambia nada de lo que sigue.

6. **Rómpelo: CORS.** Desde la terminal del laboratorio, cambia en el servidor los orígenes permitidos para que ya no incluyan Obsidian:
   ```bash
   U=http://couchdb:5984
   A="-u admin:lab-clave-local"
   curl -s $A -X PUT $U/_node/_local/_config/cors/origins -d '"http://localhost"'
   echo
   ```
   CouchDB devuelve el **valor anterior**:
   ```text
   "app://obsidian.md,capacitor://localhost,http://localhost"
   ```
   En Obsidian, repite la prueba de conexión del paso 4. Algo como: falla con un error de red (**Failed to fetch**, o algo sobre CORS), **aunque el servidor está encendido y la contraseña es correcta**. Ese es el síntoma: no dice «CORS». Diagnostícalo como en el lab 04:
   ```bash
   curl -s -I $A -H 'Origin: app://obsidian.md' $U/ | grep -ci 'access-control-allow'
   ```
   Salida:
   ```text
   0
   ```
   Cero cabeceras `Access-Control-Allow-*` para el origen de Obsidian: el navegador interno de Obsidian bloquea la respuesta. Repara el servidor:
   ```bash
   curl -s $A -X PUT $U/_node/_local/_config/cors/origins -d '"app://obsidian.md,capacitor://localhost,http://localhost"'
   echo
   curl -s -I $A -H 'Origin: app://obsidian.md' $U/ | grep -i 'access-control-allow'
   ```
   Salida:
   ```text
   "http://localhost"
   Access-Control-Allow-Credentials: true
   Access-Control-Allow-Origin: app://obsidian.md
   ```
   Repite la prueba en Obsidian: vuelve a funcionar.

7. **El segundo dispositivo.** Abre una ventana nueva de Obsidian: **Manage vaults…** → **Open folder as vault** → `trabajo/movil`. Confía en el autor y configura LiveSync igual que en el paso 4: **misma URI, mismo usuario, misma contraseña, misma base `lab-vault`, misma frase de paso**. Pero este dispositivo **no sube**: tiene que **traer** lo del servidor. Algo como: cuando el plugin te ofrezca elegir, pulsa **Fetch** (o **Apply and fetch**), **nunca** **Rebuild** ni **Overwrite**: eso sobrescribiría el servidor con lo que tenga este dispositivo. Si la frase de paso no coincide, no se descifra nada.

8. **Prueba de fuego.** En la ventana del portátil, abre **Home** y escribe al final `- Escrito en el portátil`. En la del móvil, **Home** debe mostrar la línea en unos segundos. Comprueba en disco, desde la terminal del laboratorio:
   ```bash
   tail -n 1 trabajo/portatil/Home.md trabajo/movil/Home.md
   ```
   Algo como:
   ```text
   ==> trabajo/portatil/Home.md <==
   - Escrito en el portátil

   ==> trabajo/movil/Home.md <==
   - Escrito en el portátil
   ```
   Haz ahora lo contrario: escribe `- Escrito en el móvil` en el móvil y míralo en el portátil.

9. **Lo que ve el servidor.** Pregunta a CouchDB qué guarda:
   ```bash
   curl -s $A $U/lab-vault | jq -c '{db_name,doc_count}'
   curl -s $A "$U/lab-vault/_all_docs?limit=3&include_docs=true" | jq -c '.rows[0].doc | keys'
   ```
   Algo como: la base `lab-vault` existe y tiene decenas de documentos. Los documentos de contenido no se pueden leer: con cifrado de extremo a extremo, el servidor guarda bytes sin sentido (campos como `data` con texto ilegible). Eso es lo que quieres que vea alguien que robe tu servidor.

10. **Commit.** En el portátil, el vault es un repositorio. Guarda una foto de lo ocurrido:
    ```bash
    cd trabajo/portatil
    git status --short
    git commit -m "chore: configura LiveSync y primera sincronización"
    git log --oneline
    ```
    Algo como:
    ```text
    [main (root-commit) 1c4e8a2] chore: configura LiveSync y primera sincronización
     (…)
    1c4e8a2 chore: configura LiveSync y primera sincronización
    ```
    LiveSync movió las notas y git guardó una foto con historia. Hacen cosas distintas.

11. **Para pensar:** apaga el servidor (`docker compose --profile sync stop couchdb` en la terminal de tu equipo) y edita **Home** en los dos vaults sin conexión. Vuelve a arrancarlo (`… up -d couchdb`). ¿Qué pasa con las dos ediciones? Si la misma línea cambió en los dos, ¿qué crees que muestra LiveSync? Compara con lo que viste en el lab 04.

## Criterios de éxito

- [ ] `git check-ignore -v .obsidian/plugins/obsidian-livesync/data.json` nombra tu regla, y `data.json` no está en `git ls-files` (pasos 2 y 5).
- [ ] `data.json` del portátil tiene `liveSync` y `encrypt` activados y una base de datos elegida (paso 5).
- [ ] Una línea escrita en un vault aparece en el otro en las dos direcciones (paso 8).
- [ ] Provocaste y reparaste el fallo de CORS y sabes decir qué síntoma da (paso 6).
- [ ] Sabes explicar qué dispositivo debe subir y cuál traer en la primera sincronización, y qué pasa si lo haces al revés.

## Reto extra

Cambia en el móvil la frase de paso por otra distinta y vuelve a sincronizar. ¿Qué ve el móvil? ¿Qué ha pasado con los datos del servidor? Vuelve a poner la frase correcta. Este es el experimento que te enseña por qué **no se pierde la frase de paso**.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 04 — Tu propio CouchDB](../lab-04-couchdb-en-docker/README.md) | [Proyecto — Vault versionado con Git y sincronizado con CouchDB](../../3-proyecto/README.md) → |

[↑ Semana 13](../../README.md)
