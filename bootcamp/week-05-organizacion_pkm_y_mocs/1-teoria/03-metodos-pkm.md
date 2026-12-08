# Métodos PKM: Zettelkasten, PARA y los tuyos

**PKM** (*Personal Knowledge Management*) es el nombre genérico para los métodos de organizar lo que aprendes. No hay uno correcto: hay ideas de cada método que resuelven problemas concretos. Conocerlas te permite **justificar** tu estructura en lugar de copiar la de otra persona.

## Zettelkasten: notas atómicas y enlazadas

Método del sociólogo Niklas Luhmann, que escribió decenas de libros a partir de un fichero de unas 90 000 fichas. Sus ideas útiles en Obsidian:

- **Notas atómicas**: una idea por nota. Si una nota trata dos ideas, divídela. Una nota atómica se enlaza con precisión; una nota larga obliga a enlazar a un encabezado.
- **Con tus palabras**: la nota no copia la fuente, la explica. Si no puedes escribirla, todavía no la entendiste.
- **Enlazar al crear**: cada nota nueva se conecta con al menos una existente, explicando la relación. Una nota sin enlaces se pierde.
- **Título que afirma**: "Los binoculares 10x50 muestran las lunas de Júpiter" dice más que "Binoculares". (En el bootcamp los títulos son nombres de concepto, más fáciles de enlazar; es una decisión, no una regla.)

El riesgo: dividir de más. Una nota de dos líneas que no se entiende sola no es atómica, es un fragmento.

## PARA: organizar por accionabilidad

Método de Tiago Forte. Cuatro carpetas según **para qué** usas la información:

| Carpeta | Contiene | Ejemplo |
|---|---|---|
| **Projects** | Trabajo con objetivo y fecha | "Preparar la noche de Perseidas" |
| **Areas** | Responsabilidades sin fecha de fin | "Mantenimiento del telescopio" |
| **Resources** | Temas de interés | Notas sobre planetas |
| **Archive** | Lo inactivo de las otras tres | Proyectos terminados |

Funciona bien para **trabajo** con entregas. Para un vault de conocimiento de un dominio, casi todo cae en Resources y la estructura no ayuda.

## Ideas de otros métodos

- **MOCs** (de *Linking Your Thinking*, de Nick Milo): teoría 02.
- **Inbox** (de *Getting Things Done*, de David Allen): capturar rápido en un solo sitio y procesar después (teoría 04).
- **Notas de fuente frente a notas propias**: separar lo que dice un libro de lo que tú piensas sobre él.

## La estructura de `knowledge-vault`

| Decisión | Idea de origen | Problema que resuelve |
|---|---|---|
| `inbox/` para capturar | GTD | Capturar sin decidir dónde va |
| `domain/` plano, sin subcarpetas | Zettelkasten | No elegir un tema único por nota |
| Una idea por nota en `domain/` | Zettelkasten | Enlaces precisos |
| `maps/` con MOCs | LYT | Llegar a una nota por su tema |
| `type`, `status`, tags | (bootcamp) | Filtrar y consultar |

No adoptes un método entero por moda. Para cada carpeta y cada convención, escribe **qué problema resuelve**. Si no lo sabes, probablemente sobra.

## Señales de que la estructura falla

- Dudas a menudo dónde va una nota nueva.
- Encuentras notas duplicadas sobre lo mismo.
- El inbox crece y nunca baja.
- Hay carpetas con una o dos notas.

Cualquiera de estas es motivo para simplificar, no para añadir carpetas.

## Ideas clave

- Zettelkasten: una idea por nota, con tus palabras, enlazada al crearla.
- PARA: ordena por accionabilidad; útil para proyectos, menos para un dominio.
- Cada pieza de tu estructura tiene que resolver un problema que puedas nombrar.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Mapas de contenido (MOCs)](02-mapas-de-contenido.md) | [Teoría — Inbox y adjuntos](04-inbox-y-adjuntos.md) → |

[↑ Semana 05](../README.md)
