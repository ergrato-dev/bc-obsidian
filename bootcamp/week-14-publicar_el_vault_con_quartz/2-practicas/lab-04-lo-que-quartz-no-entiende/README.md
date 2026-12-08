# Lab 04 — Lo que Quartz no entiende

⏱ Duración estimada: ~90 min

## Objetivo

Encontrar en el sitio lo que no se tradujo (consultas de Dataview y Tasks sin ejecutar, campos inline, enlaces a notas privadas), decidir qué hacer con cada caso y comprobar que Quartz sí dibuja las bases y los lienzos. Terminas con un sitio sin consultas a medias ni enlaces rotos.

## Contexto

- Qué se traduce y qué no, y las cuatro salidas posibles: [teoría 04](../../1-teoria/04-lo-que-quartz-entiende-y-lo-que-no.md).
- `starter/` es el vault del lab 3 ya con `explicit-publish` y `publish: true` en las notas públicas, más material nuevo: un **Panel del dominio** con consultas de Dataview, una nota de **Tareas** con consultas de Tasks, un `.base` (`Catálogo del dominio`), un `.canvas` (`Cielo y equipo`), un callout propio (`observation`) en **Luna** y un enlace de **Pléyades** al diario.

## Instrucciones

0. Abre la terminal del laboratorio, deja la ruta, haz la copia y define el comando de compilación:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   L=bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-04-lo-que-quartz-no-entiende
   cp -a $L/starter $L/trabajo
   B="./scripts/quartz.sh build $L/trabajo --config $L/trabajo/publish/quartz.config.yaml --out $L/sitio"
   ```
   (sin salida)

   Abre `trabajo` como vault en Obsidian (**Manage vaults…** → **Open folder as vault**). Si instalas Dataview y Tasks ves los paneles funcionando; sin ellos, el código en bruto. No hace falta: lo que importa es lo que pasa en el sitio.

1. **Compila y lee el aviso:**
   ```bash
   $B 2>&1 | grep -E 'Found|Filtered|ℹ|Emitted'
   ```
   Salida, algo como:
   ```text
   Found 13 input files from `/tmp/tmp.WQMSDlyzok` in 17ms
   Filtered out 1 files in 115μs
   Emitted 248 files to `/bc-obsidian/bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-04-lo-que-quartz-no-entiende/sitio` in 3s
   ℹ [links] 1 link in 1 page points to pages that are not on the site: domain/pleyades → 2026-12-08
   ```
   Quartz compiló **sin error**, pero el aviso `ℹ` te dice que una nota publicada (`Pléyades`) enlaza a una que no está en el sitio (`2026-12-08`, del diario, que `ignorePatterns` deja fuera). Los otros problemas no los avisa nadie.

2. **Busca las consultas sin ejecutar.** Quartz las deja como bloques de código con el nombre del lenguaje:
   ```bash
   grep -rlE 'data-language="(dataview|dataviewjs|tasks)"' $L/sitio --include=*.html | sed "s|$L/sitio/||" | sort
   ```
   Salida:
   ```text
   domain/jupiter.html
   maps/cielo-y-equipo.canvas.html
   maps/panel-del-dominio.html
   maps/tareas.html
   ```
   Cuatro páginas. Mira la de Júpiter más de cerca: qué lenguaje tiene su bloque y qué pasó con el campo inline:
   ```bash
   grep -o 'data-language="[a-z]*"' $L/sitio/domain/jupiter.html | sort -u
   grep -o 'best_month[^<]*' $L/sitio/domain/jupiter.html
   ```
   Salida:
   ```text
   data-language="dataviewjs"
   best_month:: enero].
   ```
   La visita ve tu JavaScript como texto, y el campo inline como `best_month:: enero]`, con la clave a la vista. El lienzo (`cielo-y-equipo.canvas.html`) sale en la lista porque **muestra el contenido** de la nota de Júpiter.

3. **Busca los enlaces rotos del sitio:**
   ```bash
   grep -rlE 'class="[^"]*internal[^"]*broken' $L/sitio --include=*.html | sed "s|$L/sitio/||" | sort
   vaultcheck site-links $L/sitio; echo "exit=$?"
   ```
   Salida:
   ```text
   domain/pleyades.html
   maps/cielo-y-equipo.canvas.html
   2026-12-08  <- 2 página(s), p. ej. domain/pleyades.html
   exit=1
   ```
   Dos formas de mirar lo mismo: Quartz marca el enlace con la clase `broken` (a la persona que visita le sale un enlace que no lleva a nada) y `vaultcheck site-links` confirma que el archivo no existe. Otra vez aparece el lienzo, porque contiene la nota de Pléyades.

4. **Arréglalo, caso por caso.** Cada uno usa una de las salidas de la teoría. Trabaja en `trabajo/`:

   **a) Enlace a una nota privada → texto.** En **Pléyades**, cambia `[[2026-12-08|última noche]]` por `última noche`. Quien visita el sitio no necesita saber que existe un diario.

   **b) Consulta DataviewJS y campo inline → contenido estático.** En **Júpiter**, borra el encabezado `## Noches en el diario` y el bloque `dataviewjs` que lo sigue, y cambia `[best_month:: enero]` por `enero`. Comprueba en disco cómo termina la nota:
   ```bash
   tail -4 $L/trabajo/domain/Júpiter.md
   ```
   Salida:
   ```text
   Con un [[Telescopio refractor]] de 80 mm aparecen las bandas de nubes ecuatoriales.

   En oposición está más cerca y más brillante; este invierno, el mejor momento es enero.

   ```
   Pierdes la consulta y conservas el dato. (Si quieres seguir usando el campo en Obsidian, la alternativa es dejar `[best_month:: enero]` en una nota que no publiques.)

   **c) Paneles que son herramientas tuyas → no publicar.** `Panel del dominio` y `Tareas` solo tienen sentido con Dataview y Tasks. En ambos cambia `publish: true` por `publish: false`, y en **Home** borra las dos líneas que los enlazan (`- [[Panel del dominio]]…` y `- [[Tareas]]…`). Si dejas el enlace, volverías a tener un enlace roto.

5. **Recompila y repite las tres comprobaciones:**
   ```bash
   $B 2>&1 | grep -E 'Found|Filtered|ℹ'
   grep -rlE 'data-language="(dataview|dataviewjs|tasks)"' $L/sitio --include=*.html | wc -l
   grep -rlE 'class="[^"]*internal[^"]*broken' $L/sitio --include=*.html | wc -l
   vaultcheck site-links $L/sitio --strict; echo "exit=$?"
   ```
   Salida, algo como:
   ```text
   Found 13 input files from `/tmp/tmp.CFfhSL1s83` in 14ms
   Filtered out 3 files in 154μs
   0
   0
   exit=0
   ```
   Ya no hay aviso `ℹ`, ni consultas a medias, ni enlaces rotos (esta vez con `--strict`, que además comprueba que existan los `#encabezados`). `Filtered out 3` son `Marte` y las dos notas que acabas de despublicar.

6. **Lo que sí funciona: bases y lienzos.** Ni el `.base` ni el `.canvas` pueden llevar `publish: true` (no tienen frontmatter), pero **Home** los enlaza. Mira qué salió en `maps/`:
   ```bash
   ls $L/sitio/maps | grep -v og-image
   ```
   Algo como (las páginas con acento o mayúsculas son redirecciones):
   ```text
   Catálogo-del-dominio.base.html
   Cielo-y-equipo.canvas.html
   Mapa-del-cielo.html
   catalogo-del-dominio.base.html
   catálogo-del-dominio.base.html
   cielo-y-equipo.canvas.html
   index.html
   mapa-del-cielo.html
   ```
   La base se dibuja como una tabla con una fila por nota publicada de `domain/` (más la cabecera):
   ```bash
   grep -o '<tr' $L/sitio/maps/catalogo-del-dominio.base.html | wc -l
   ```
   Salida:
   ```text
   9
   ```
   Es una cabecera y las 8 notas publicadas: `Marte` no está, porque la base lee del sitio, no de tu vault. Prueba lo contrario: borra de **Home** la línea que enlaza `[[Catálogo del dominio.base]]`, recompila y mira:
   ```bash
   $B > /dev/null 2>&1
   ls $L/sitio/maps | grep -c catalogo
   ```
   Salida:
   ```text
   0
   ```
   Sin ninguna página publicada que lo enlace, la base no sale. Devuelve la línea a Home.

7. **Callouts, resaltados y comentarios.** Abre **Luna** y comprueba cómo salieron:
   ```bash
   grep -o 'data-callout="[a-z]*"' $L/sitio/domain/luna.html | sort -u
   grep -c 'Pendiente: añadir' $L/sitio/domain/luna.html
   grep -o '<mark' $L/sitio/domain/luna.html | wc -l
   ```
   Salida:
   ```text
   data-callout="observation"
   data-callout="tip"
   0
   1
   ```
   El callout propio `observation` **sí sale** (con el estilo genérico, porque el CSS que le diste en la semana 12 no viaja), el `%% comentario %%` **no** (0 apariciones) y el `==resaltado==` se convierte en `<mark>`.

8. **Servidor.** En una terminal **de tu equipo**, en la raíz del repositorio, mira el resultado:
   ```bash
   docker compose --profile site run --rm --service-ports site bootcamp/week-14-publicar_el_vault_con_quartz/2-practicas/lab-04-lo-que-quartz-no-entiende/sitio
   ```
   En http://localhost:8080 abre **Cielo y equipo** (el lienzo con sus flechas) y **Catálogo del dominio** (la tabla; prueba a ordenar por una columna). Para parar, `Ctrl+C`.

## Criterios de éxito

- [ ] Antes de arreglar, el paso 2 lista 4 páginas con consultas y el paso 3, 2 con enlaces rotos.
- [ ] Después (paso 5), las dos búsquedas dan 0 y `vaultcheck site-links $L/sitio --strict` sale con 0.
- [ ] `Panel del dominio` y `Tareas` tienen `publish: false` y ninguna página publicada los enlaza (paso 4c).
- [ ] La tabla de la base tiene 9 `<tr` (paso 6).
- [ ] Sabes decir qué salida de la teoría elegiste para cada caso y por qué.

## Reto extra

El campo inline sigue existiendo en otras notas del vault (por ejemplo `best_month:: noviembre` si lo hubieras usado más). Escribe un comando con `vaultcheck fields` que liste en qué notas **publicadas** quedan campos inline y compáralo con `vaultcheck publish-state`.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 03 — Qué se publica y qué no](../lab-03-que-se-publica/README.md) | [Lab 05 — Publicar](../lab-05-publicar/README.md) → |

[↑ Semana 14](../../README.md)
