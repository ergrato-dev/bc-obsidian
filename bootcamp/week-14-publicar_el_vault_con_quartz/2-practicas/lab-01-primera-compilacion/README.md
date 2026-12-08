# Lab 01 — Tu primera compilación

⏱ Duración estimada: ~90 min

## Objetivo

Instalar Quartz 5.3.1 en el laboratorio, compilar un vault de astronomía con la configuración por defecto, leer la carpeta que sale y arreglar lo primero que falla: la portada. Verás el sitio en el navegador y lo comprobarás desde la terminal.

## Contexto

- Qué es Quartz y cómo transforma un vault: [teoría 01](../../1-teoria/01-del-vault-a-un-sitio-estatico.md). Cómo se instala y por qué sin npm: [teoría 02](../../1-teoria/02-instalar-y-configurar-quartz.md).
- `starter/` es un vault pequeño de astronomía: 8 notas en `domain/`, un mapa, un diario, una plantilla y una imagen. Trabajas sobre una **copia** llamada `trabajo/`, que git ignora en el repositorio del bootcamp.
- Esta semana la imagen del laboratorio cambió (trae Node y pnpm): hay que reconstruirla una vez.

## Instrucciones

0. En la terminal de tu equipo, en la raíz del repositorio, reconstruye el laboratorio y entra:
   ```bash
   docker compose build
   docker compose run --rm lab
   ```
   La primera tarda un par de minutos. Dentro del contenedor, deja la ruta del lab en una variable (la usarás en todos los pasos; si cierras la terminal, vuelve a escribirla):
   ```bash
   L=bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-01-primera-compilacion
   ```
   (sin salida)

1. Comprueba las herramientas del laboratorio:
   ```bash
   node -v
   pnpm -v
   ```
   Salida:
   ```text
   v24.22.3
   11.28.12
   ```
   Son las versiones fijadas en `docs/stack-versions.md`: la imagen comprueba el SHA-256 de cada una al construirse.

2. Haz la copia de trabajo y ábrela en Obsidian:
   ```bash
   cp -a $L/starter $L/trabajo
   ```
   (sin salida)

   En Obsidian: **Manage vaults…** → **Open folder as vault** → la carpeta `trabajo` de este lab (`bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-01-primera-compilacion/trabajo`). Abre **Júpiter**: al final tiene un bloque `dataviewjs` y en el texto hay un campo `[best_month:: enero]`. Sin el plugin Dataview ves el código en bruto; recuerda que está ahí, volverás a él en el lab 4.

3. Instala Quartz:
   ```bash
   ./scripts/quartz.sh setup
   ```
   Salida (tarda unos 10 segundos):
   ```text
   Quartz v5.3.1 listo en trabajo/quartz
   ```
   Comprueba que es exactamente el código que fija el bootcamp:
   ```bash
   git -C trabajo/quartz rev-parse HEAD
   ```
   Salida:
   ```text
   5a740b3ae06569c5d67a911fcd58cb1353db8110
   ```
   Ese commit es el de la etiqueta `v5.3.1`. Si el script ve otro, no instala nada. Quartz queda en `trabajo/quartz`, fuera del vault.

4. Compila el vault con la configuración por defecto:
   ```bash
   ./scripts/quartz.sh build $L/trabajo --out $L/sitio
   ```
   Salida, algo como (cambia la carpeta temporal y los tiempos):
   ```text
    Quartz v5.3.1

   Cleaned output directory `/bc-obsidian/bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-01-primera-compilacion/sitio` in 434μs
   Found 11 input files from `/tmp/tmp.tNkEbQs9nM` in 13ms
   Parsing input files using 1 threads

   Warning: couldn't find git repository for /tmp/tmp.tNkEbQs9nM; notes outside a git repository get no git dates
   Parsed 11 Markdown files in 176ms
   Filtered out 0 files in 103μs
   Emitting files
   Emitted 217 files to `/bc-obsidian/bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-01-primera-compilacion/sitio` in 2s
   Done processing 11 files in 2s
   ```
   Léela línea a línea: encontró **11 notas** (es el recorrido de la teoría: buscar, parsear, filtrar, emitir), no filtró ninguna y escribió 217 archivos. El aviso de git lo entenderás en el paso 8. El script compila una **copia** del vault fuera del repositorio (la carpeta `/tmp/tmp.…`) porque Quartz respeta los `.gitignore` y `trabajo/` está ignorado.

5. Mira lo que salió:
   ```bash
   ls $L/sitio
   ```
   Algo como:
   ```text
   404.html  CNAME  Home.html  attachments  component-de71d3c7.css  domain  favicon.ico
   home-og-image.webp  home.html  index-900824c8.css  index.xml  journal  m45.html  maps
   postscript-b35e19a1.js  prescript-5f9730b1.js  siete-hermanas.html  sitemap.xml  static  tags
   ```
   Fíjate en dos cosas: `m45.html` y `siete-hermanas.html` salen de los `aliases` de **Pléyades**, y hay una carpeta `journal`. Cuenta las páginas y lista lo que contiene el índice de búsqueda:
   ```bash
   find $L/sitio -name '*.html' | wc -l
   jq 'length' $L/sitio/static/contentIndex.json
   jq -r 'keys[]' $L/sitio/static/contentIndex.json | grep -E 'journal|templates'
   ```
   Salida:
   ```text
   33
   20
   journal/2026-12-08
   journal/index
   ```
   Tu **diario** está en el sitio y no hay ninguna plantilla: `templates` es una de las tres carpetas que Quartz ignora por defecto, `journal` no. Lo arreglas en el lab 3.

6. **La portada.** Abre `bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-01-primera-compilacion/sitio/home.html` con tu navegador: funciona, pero la dirección raíz del sitio no tiene página. Compruébalo con el comprobador de enlaces del sitio:
   ```bash
   ls $L/sitio/index.html
   vaultcheck site-links $L/sitio
   ```
   Salida:
   ```text
   ls: cannot access 'bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-01-primera-compilacion/sitio/index.html': No such file or directory
   index.html (la raíz no tiene página)  <- 20 página(s), p. ej. domain/binoculares-10x50.html
   ```
   Quartz busca una nota llamada `index` y tu portada se llama `Home`. Cada página tiene un enlace «ir al inicio» que apunta a la raíz, y esa raíz no existe. No cambies el nombre de `Home`: en Obsidian se usa y se enlaza; dile a Quartz cuál es la portada con una property.

   En Obsidian, abre **Home** y pega **al principio de la nota** (antes del primer encabezado) estas líneas; luego borra el encabezado `# Astronomía observacional` y la línea en blanco que lo sigue, porque la página ya muestra el título:
   ```markdown
   ---
   title: Astronomía observacional
   permalink: index
   ---
   ```
   Comprueba en disco cómo quedó:
   ```bash
   head -6 $L/trabajo/Home.md
   ```
   Salida:
   ```text
   ---
   title: Astronomía observacional
   permalink: index
   ---
   Vault para aprender a observar el cielo nocturno con instrumentos de aficionado: qué mirar, con qué y cuándo.

   ```
   (Obsidian también te deja escribirlas en el panel **Properties** en lugar de pegar el frontmatter; el resultado en disco es el mismo.)

7. Vuelve a compilar y repite la comprobación:
   ```bash
   ./scripts/quartz.sh build $L/trabajo --out $L/sitio 2>&1 | tail -2
   ls $L/sitio/index.html
   vaultcheck site-links $L/sitio; echo "exit=$?"
   ```
   Salida:
   ```text
   Emitted 218 files to `/bc-obsidian/bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-01-primera-compilacion/sitio` in 2s
   Done processing 11 files in 2s
   bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-01-primera-compilacion/sitio/index.html
   exit=0
   ```
   `vaultcheck site-links` no imprime nada cuando todo enlace interno llega a un archivo, y sale con 0.

8. **Las fechas vienen de git.** Quartz muestra cuándo se creó y se modificó cada nota; si no hay un repositorio, avisa (el `Warning` del paso 4). Haz que `trabajo` sea un repositorio y recompila:
   ```bash
   cd $L/trabajo
   git init -q -b main
   git config user.name "Ana Prueba"
   git config user.email "ana@example.com"
   git add -A
   git commit -qm "feat: vault de astronomía"
   cd /bc-obsidian
   ./scripts/quartz.sh build $L/trabajo --out $L/sitio 2>&1 | grep -c Warning
   ```
   Salida:
   ```text
   0
   ```
   Ya no hay avisos. Mira las fechas que Quartz puso en el mapa del sitio:
   ```bash
   grep -o '<lastmod>[^<]*' $L/sitio/sitemap.xml | head -2
   ```
   Algo como (la primera es la hora de tu commit; la segunda es el `created:` de una nota, que tiene prioridad sobre git):
   ```text
   <lastmod>2026-12-08T18:57:01.000Z
   <lastmod>2026-10-05T00:00:00.000Z
   ```

9. **Míralo en el navegador.** En otra terminal **de tu equipo** (no la del contenedor), en la raíz del repositorio:
   ```bash
   docker compose --profile site run --rm --service-ports site bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-01-primera-compilacion/sitio
   ```
   Salida:
   ```text
   Sirviendo bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-01-primera-compilacion/sitio en http://localhost:8080  (Ctrl+C para parar)
   ```
   Abre **http://localhost:8080**. Comprueba: la portada se llama «Astronomía observacional»; la columna izquierda tiene el **explorador** de carpetas y una caja de **Search**; la derecha, el **grafo** y los **backlinks**; al pasar el ratón sobre un enlace aparece una vista previa. Abre **Saturno** y busca «anillos». Para parar el servidor, `Ctrl+C`.

   Desde otra terminal de tu equipo, comprueba qué responde el servidor:
   ```bash
   curl -s -o /dev/null -w '%{http_code}\n' http://localhost:8080/domain/saturno
   curl -s -o /dev/null -w '%{http_code}\n' http://localhost:8080/domain/no-existe
   ```
   Salida:
   ```text
   200
   404
   ```

## Criterios de éxito

- [ ] `git -C trabajo/quartz rev-parse HEAD` imprime `5a740b3ae06569c5d67a911fcd58cb1353db8110` (paso 3).
- [ ] `ls $L/sitio/index.html` encuentra el archivo y `vaultcheck site-links $L/sitio` sale con 0 (paso 7).
- [ ] La compilación termina sin ningún `Warning` tras hacer `trabajo` un repositorio (paso 8).
- [ ] Ves el sitio en http://localhost:8080 con buscador, grafo y backlinks (paso 9).
- [ ] Sabes explicar por qué `journal/2026-12-08` está en el sitio y qué lo evitaría (paso 5).

## Reto extra

Abre `bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-01-primera-compilacion/sitio/domain/jupiter.html` o `júpiter.html` (según el nombre que haya salido) con `grep -o 'data-language="[a-z]*"'`. ¿Qué lenguaje muestra el bloque que escribiste para Dataview y qué ve quien visita la página?

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Índice de labs](../README.md) | [Lab 02 — Configurar el sitio](../lab-02-configuracion/README.md) → |

[↑ Semana 14](../../README.md)
