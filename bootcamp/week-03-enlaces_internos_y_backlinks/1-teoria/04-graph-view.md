# Graph view

## Qué muestra

El **grafo** dibuja cada nota como un punto (**nodo**) y cada enlace como una línea (**arista**). El tamaño del nodo crece con el número de enlaces que tiene. Es una vista del vault entero que no existe en ningún archivo: Obsidian la calcula a partir de los enlaces.

Hay dos grafos:

| Grafo | Cómo se abre | Qué muestra |
|---|---|---|
| **Global** | Paleta → **Graph view: Open graph view** (`Ctrl+G` / `Cmd+G`) | Todas las notas del vault |
| **Local** | Paleta → **Graph view: Open local graph** | La nota activa y las que están a N saltos de ella |

El grafo local es el más útil en el día a día: ábrelo en la barra lateral derecha y verás el vecindario de la nota que estás editando mientras escribes.

## Filtros

El icono de engranaje de la esquina del grafo abre cuatro secciones:

| Sección | Qué controla |
|---|---|
| **Filters** | Buscar (misma sintaxis que el buscador, semana 04), mostrar **Tags**, **Attachments**, **Existing files only** (oculta las notas sin crear) y **Orphans** |
| **Groups** | Colores por consulta: `path:domain` en morado, `tag:#concepto` en azul… |
| **Display** | Flechas de dirección, tamaño de nodos y aristas, texto |
| **Forces** | Cómo se atraen y repelen los nodos (estética) |

En el grafo local aparece además **Depth**: cuántos saltos desde la nota activa (1 = solo las notas enlazadas directamente).

Los ajustes del grafo global se guardan en `.obsidian/graph.json`. Por ejemplo, un grupo de color:

~~~json
{
  "colorGroups": [
    { "query": "path:domain", "color": { "a": 1, "rgb": 11043583 } }
  ],
  "showOrphans": true
}
~~~

`rgb` es el color como un número entero (`11043583` = `0xA882FF`, el morado de Obsidian).

## Para qué sirve (y para qué no)

El grafo es bueno para **detectar formas**:

- **Nodos grandes**: tus conceptos centrales. Si un concepto que crees central es un punto pequeño, le faltan enlaces.
- **Islas**: grupos de notas que se enlazan entre sí pero no con el resto. Puede ser un tema aparte o un hueco de enlaces.
- **Huérfanas**: puntos sueltos sin ninguna línea.
- **Nodos grises**: enlaces a notas que no existen todavía.

No sirve para **leer** ni para **navegar** un vault grande: con cientos de notas es una nube. Para moverte, usa los enlaces, los backlinks y el quick switcher.

## Ideas clave

- Nodos = notas, aristas = enlaces; el tamaño crece con los enlaces.
- El grafo local muestra el vecindario de la nota activa.
- Úsalo para diagnosticar (huérfanas, islas, conceptos poco enlazados), no para navegar.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Backlinks y menciones](03-backlinks-y-menciones.md) | [Índice de labs](../2-practicas/README.md) → |

[↑ Semana 03](../README.md)
