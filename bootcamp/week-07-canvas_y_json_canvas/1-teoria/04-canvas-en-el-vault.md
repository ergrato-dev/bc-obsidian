# El canvas dentro del vault

Un canvas no vive aislado: muestra notas, se enlaza desde notas y comparte carpeta con los MOC. Esta teoría cuenta cómo convive con el resto del vault y qué puede romperse.

## Rutas que Obsidian mantiene

Una tarjeta de nota guarda una ruta como `domain/Pléyades.md`. Si renombras o mueves esa nota **desde Obsidian** (clic derecho → **Rename...** o **Move file to...**), Obsidian actualiza también los `.canvas` que la muestran, igual que actualiza los `[[enlaces]]` con **Automatically update internal links** activado.

Si la renombras **por fuera** (en la terminal, con `mv`, o en el explorador de archivos del sistema), Obsidian no se entera del cambio de nombre: ve una nota que desaparece y otra que aparece. La tarjeta queda apuntando a una ruta que ya no existe y se muestra vacía, con un aviso de archivo no encontrado. Lo detectas desde la terminal comprobando que cada ruta existe:

~~~bash
jq -r '.nodes[] | select(.type == "file") | .file' "maps/Cielo.canvas" |
  while IFS= read -r f; do test -e "$f" || echo "no existe: $f"; done
~~~

La regla de la semana 03 vale igual aquí: renombra y mueve siempre desde Obsidian.

## Enlazar e incrustar un canvas

Un canvas es un archivo del vault, así que se enlaza como cualquier otro. Como no es `.md`, la extensión va en el enlace:

~~~markdown
- [[Cielo y equipo.canvas]]: el mapa visual del equipo.

![[Cielo y equipo.canvas]]
~~~

El enlace abre el canvas; el embed (`!`) lo muestra dentro de la nota, con zoom y desplazamiento. Desde **Home** o desde un MOC, un embed da a quien llega una vista de conjunto antes de la lista.

## Lo que el canvas no hace por tus notas

Las tarjetas de texto viven dentro del `.canvas`. Aunque escribas `[[Pléyades]]` en una, no aparece en los **Backlinks** de **Pléyades**, y no tiene properties: ningún panel ni búsqueda por `type` o `status` la encuentra. `vaultcheck` tampoco la lee, porque solo lee notas `.md`.

Cuando una tarjeta de texto contiene una idea que quieres conservar, conviértela en nota:

1. Clic derecho sobre la tarjeta → **Convert to file...**
2. Escribe el nombre → **Save**.

Obsidian crea la nota con el texto de la tarjeta y cambia la tarjeta a tipo `file` con la ruta nueva. A partir de ahí es una nota más: insértale la plantilla de su tipo (semana 06) para que tenga properties, llévala a `domain/` desde Obsidian y añádela a su MOC. Sus `[[enlaces]]` ya cuentan como backlinks.

La regla práctica: **el conocimiento vive en las notas; el canvas lo coloca**. Una tarjeta de texto vale para títulos, leyendas, preguntas abiertas y borradores; nunca para la única copia de una idea.

## Editar un `.canvas` a mano

Que sea JSON permite editarlo con `jq` o con un editor de texto: mover veinte tarjetas a la vez, generar un canvas desde una lista o reparar un archivo roto. Tres precauciones:

- **Cierra la pestaña del canvas en Obsidian** antes de editarlo por fuera. Si está abierto y lo tocas en Obsidian, Obsidian guarda su versión y sobrescribe la tuya.
- **Valida antes de reabrir**: `jq . archivo.canvas > /dev/null` no imprime nada si el JSON es válido. Una coma de más o de menos y Obsidian no podrá dibujarlo.
- **Ids únicos y conexiones completas**: cada `id` aparece una vez y cada `fromNode` y `toNode` existe (teoría 03).

Con `jq` no se edita "en el sitio": se escribe a un temporal y se reemplaza el original.

~~~bash
jq '(.nodes[] | select(.id == "luna") | .x) += 400' "maps/Cielo.canvas" > /tmp/c.json \
  && mv /tmp/c.json "maps/Cielo.canvas"
~~~

Cuando Obsidian vuelve a guardar el archivo, lo reescribe con su formato (tabuladores, un nodo por línea). El contenido es el mismo.

## Canvas y Git

En la semana 13 versionarás el vault con Git. Un `.canvas` es texto, así que Git guarda su historia como la de una nota. Como Obsidian escribe un nodo por línea, mover una tarjeta cambia una sola línea del archivo y el historial se lee bien. Lo que no se ve en un diff es el dibujo: para revisar un cambio grande, abre el canvas.

En **Command palette** → **Canvas: Export as image** sacas un PNG del lienzo, útil para compartirlo con quien no usa Obsidian. Esa imagen es una foto: no se actualiza cuando cambias el canvas.

## Ideas clave

- Renombrar o mover desde Obsidian actualiza las rutas de los `.canvas`; hacerlo por fuera las rompe.
- `[[X.canvas]]` enlaza y `![[X.canvas]]` incrusta: la extensión va en el enlace.
- Las tarjetas de texto no dan backlinks ni tienen properties; **Convert to file...** las convierte en notas.
- Antes de editar un `.canvas` por fuera, ciérralo en Obsidian; después, valídalo con `jq`.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — El formato JSON Canvas](03-json-canvas.md) | [Índice de labs](../2-practicas/README.md) → |

[↑ Semana 07](../README.md)
