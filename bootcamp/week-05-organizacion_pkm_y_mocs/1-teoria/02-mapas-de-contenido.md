# Mapas de contenido (MOCs)

## Qué es un MOC

Un **MOC** (*Map of Content*, mapa de contenido) es una nota cuyo trabajo es **enlazar otras notas** y explicar cómo se relacionan. Es el índice de un tema, pero escrito por ti: agrupa, ordena y comenta.

![Un MOC en el centro enlaza a varias notas del dominio agrupadas por secciones; Home enlaza a los MOCs; algunas notas aparecen en dos MOCs distintos](../0-assets/02-anatomia-de-un-moc.svg)

~~~markdown
---
type: moc
---
# Mapa — Observar el sistema solar

Lo que puedes ver sin salir de casa, de lo más fácil a lo más exigente.

## Con los ojos y binoculares
- [[Luna]]: el primer objetivo; mejor cerca del cuarto creciente.
- [[Júpiter]]: sus lunas se ven con [[Binoculares 10x50]].

## Con telescopio
- [[Saturno]]: los anillos aparecen desde 30 aumentos.

## Preguntas abiertas
- ¿Merece la pena un filtro para [[Marte]]?
~~~

## MOC frente a carpeta frente a tag

| | Carpeta `planetas/` | Tag `#topic/planets` | MOC **Sistema solar** |
|---|---|---|---|
| Una nota en varios | No | Sí | Sí |
| Orden | Alfabético | El del buscador | **El que tú decides** |
| Contexto | Ninguno | Ninguno | **Una frase por enlace** |
| Mantenimiento | Mover archivos | Editar tags | Editar una nota |

Un MOC es más trabajo que un tag, y por eso aporta más: la frase junto a cada enlace dice **por qué** está ahí.

## Cuándo crear uno

- Cuando un tema reúne **más de 5–7 notas** y ya no recuerdas todas.
- Cuando notas que vuelves a buscar las mismas notas juntas.
- **No** antes: un MOC con dos enlaces es burocracia.

## Cómo construirlo

1. Busca las candidatas: `tag:#topic/planets`, o mira los backlinks de una nota central.
2. Crea la nota en `maps/` con `type: moc`.
3. Agrupa los enlaces en secciones con sentido (por dificultad, por orden de lectura, por subtema).
4. Añade **una frase** a cada enlace.
5. Enlaza el MOC desde `Home`, y desde las notas del tema si ayuda (`Parte de [[Mapa del sistema solar]]`).

## Home como MOC de MOCs

`Home` es el mapa de nivel superior: no enlaza todas las notas, enlaza los **MOCs**, y cada MOC enlaza sus notas. Así hay un camino corto (Home → MOC → nota) hacia cualquier nota del vault, sin depender de recordar su nombre.

## MOCs y búsquedas embebidas

Un bloque `query` al final de un MOC muestra **todas** las notas del tema, enlazadas o no:

~~~markdown
```query
tag:#topic/planets -file:"Mapa del sistema solar"
```
~~~

La lista escrita a mano es el mapa; la búsqueda es el recordatorio: si una nota sale abajo y no está arriba, te falta ordenarla.

## Ideas clave

- Un MOC enlaza notas de un tema, con orden y una frase de contexto por enlace.
- Una nota puede estar en varios MOCs; en una sola carpeta.
- Home enlaza MOCs; los MOCs enlazan notas.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Carpetas, tags y enlaces: tres formas de ordenar](01-carpetas-tags-y-enlaces.md) | [Teoría — Métodos PKM: Zettelkasten, PARA y los tuyos](03-metodos-pkm.md) → |

[↑ Semana 05](../README.md)
