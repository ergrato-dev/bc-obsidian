# Conexiones, grupos y color

Un canvas con tarjetas sueltas es una mesa desordenada. Tres herramientas lo convierten en un mapa que se lee: las conexiones dicen cómo se relacionan dos cosas, los grupos dicen qué va junto y el color dice de qué clase es cada cosa.

## Conexiones

Una **conexión** (en el JSON, *edge*) es una línea entre dos tarjetas.

1. Pasa el ratón por un borde de una tarjeta hasta que aparece un círculo relleno.
2. Arrástralo hasta el borde de otra tarjeta y suelta.
Cada conexión sale de un **lado** de una tarjeta (`top`, `right`, `bottom` o `left`) y llega a un lado de otra. El lado solo cambia el dibujo, no el significado.

### Etiquetas

Una línea sin etiqueta dice "estas dos cosas tienen que ver". Una etiqueta dice **cómo**: doble clic sobre la línea, escribe y pulsa `Escape`. Compara:

- Telescopio refractor → Júpiter
- Telescopio refractor → Júpiter, con la etiqueta *bandas de nubes*

La segunda versión es conocimiento: qué deja ver ese instrumento de ese objeto. Una buena etiqueta es corta (dos a cinco palabras) y se lee como una frase entre las dos tarjetas: *el refractor muestra bandas de nubes en Júpiter*.

### Dirección

Por defecto, la línea lleva una flecha en el extremo de destino. Selecciona la conexión → **Line direction** en la barra que aparece encima:

| Opción | Dibujo | Úsala cuando… |
|---|---|---|
| **Nondirectional** | Sin flechas | La relación es simétrica: *se confunde con* |
| **Unidirectional** | Una flecha | Una cosa lleva a otra: *permite ver*, *se mide con* |
| **Bidirectional** | Dos flechas | Las dos se influyen: *compiten por la misma noche* |

Decide una lectura para tus flechas y escríbela en una tarjeta de texto del propio canvas. Si en un mapa la flecha significa "permite ver" y en otro "es parte de", nadie (ni tú en tres meses) sabrá leerlos.

Para quitar una conexión: clic derecho sobre la línea → **Remove**.

## Grupos

Un **grupo** es un rectángulo con nombre que enmarca tarjetas. Selecciona varias tarjetas → clic derecho → **Create group**; doble clic en el nombre para cambiarlo y `Enter` para guardarlo.

Al mover un grupo se mueven las tarjetas que tiene dentro. Pero en el archivo el grupo **no guarda una lista de tarjetas**: es otro rectángulo con coordenadas, y una tarjeta está dentro porque su rectángulo cae dentro del suyo (teoría 03). Si sacas una tarjeta arrastrándola, deja de estar en el grupo sin que nada más cambie.

En un lienzo grande, `Ctrl+P` → **Canvas: Jump to group** salta a un grupo por su nombre.

Los grupos de un canvas se parecen a las secciones de un MOC: "Instrumentos", "Objetos", "Preparar la noche". Si una nota encaja en dos grupos, ponla en el principal y conéctala con el otro.

## Color

Selecciona tarjetas, grupos o conexiones → **Set color** (icono de paleta) en la barra de selección. Hay seis colores, que en el archivo se guardan como un número:

| Número | Color |
|---|---|
| `"1"` | Rojo |
| `"2"` | Naranja |
| `"3"` | Amarillo |
| `"4"` | Verde |
| `"5"` | Cian |
| `"6"` | Morado |

El tono exacto lo pone el tema de Obsidian: el archivo solo dice "color 2". El color tiene sentido cuando significa algo, igual que un tag: naranja para instrumentos, cian para objetos, amarillo para preguntas abiertas. Pon la leyenda en una tarjeta de texto. Seis colores sin leyenda son decoración.

## Un mapa que se lee

Algunas reglas que hacen legible un canvas:

- **Un título y una leyenda** en tarjetas de texto: qué cuenta el mapa y cómo se leen sus flechas y colores.
- **Una dirección de lectura**: de izquierda a derecha o de arriba abajo, por ejemplo del instrumento al objeto.
- **Conexiones cortas y sin cruces** en lo posible: mueve las tarjetas antes que añadir más líneas.
- **Menos es más**: si todo está conectado con todo, no se ve nada. Las conexiones de un canvas eligen; los enlaces de las notas lo cubren todo.

En la barra de selección, **Align** alinea y reparte las tarjetas seleccionadas (**Arrange in a column**, **Distribute vertical spacing**…). Para mover sin que la tarjeta salte a la rejilla, mantén `Space` mientras arrastras.

## Ideas clave

- Una conexión une lados de dos tarjetas; su etiqueta dice cómo se relacionan y su dirección, en qué sentido.
- Un grupo es un rectángulo con nombre: contiene lo que cae dentro de su área, no una lista.
- Los colores se guardan del `"1"` al `"6"` y valen lo que diga tu leyenda.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Canvas: un lienzo de tarjetas](01-canvas.md) | [Teoría — El formato JSON Canvas](03-json-canvas.md) → |

[↑ Semana 07](../README.md)
