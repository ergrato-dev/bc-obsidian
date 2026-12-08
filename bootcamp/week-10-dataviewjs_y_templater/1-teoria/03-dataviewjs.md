# DataviewJS: consultas en JavaScript

## Cuándo DQL se queda corto

DQL responde bien a "dame estas notas, filtradas y ordenadas". Falla cuando la respuesta necesita un cálculo entre notas: el porcentaje de notas terminadas de cada tipo, la última noche en que miraste cada objeto, un párrafo distinto si no hay resultados. Para eso Dataview ofrece **DataviewJS**: la misma información del índice, pero manejada con JavaScript.

![El índice de Dataview alimenta dos caminos: DQL, con cláusulas fijas FROM, WHERE, SORT y una forma de dibujar, y DataviewJS, donde dv.pages devuelve un DataArray que transformas con where, sort, groupBy y map y dibujas con dv.table, dv.list o dv.paragraph](../0-assets/04-dql-frente-a-dataviewjs.svg)

## Activarlo, sabiendo qué activas

DataviewJS viene apagado. Se activa en **Settings → Dataview → Enable JavaScript queries**, y Dataview lo guarda en su `data.json`:

```json
"enableDataviewJs": true
```

Un bloque `dataviewjs` es código que se ejecuta **al abrir la nota**, sin preguntar, con acceso a todo el vault. En tu vault, con código que escribiste tú, es razonable. Antes de abrir un vault ajeno con DataviewJS activado, busca sus bloques: `grep -rn '```dataviewjs' VAULT`.

## El bloque `dataviewjs`

````markdown
```dataviewjs
const notes = dv.pages('"domain"').where(p => p.status === "draft");
dv.list(notes.file.link);
```
````

Dentro del bloque existe la variable `dv`, la API de Dataview. Tres grupos de funciones:

| Grupo | Funciones | Para qué |
|---|---|---|
| Consultar | `dv.pages(fuente)`, `dv.page(ruta)`, `dv.current()` | Obtener notas del índice |
| Dibujar | `dv.table(cabeceras, filas)`, `dv.list(valores)`, `dv.taskList(tareas)` | Las mismas vistas que `TABLE`, `LIST` y `TASK` |
| Escribir | `dv.header(nivel, texto)`, `dv.paragraph(texto)`, `dv.span(texto)` | Texto libre entre los resultados |

`dv.pages` recibe la misma fuente que `FROM`, como **texto**: `dv.pages('"domain"')` para una carpeta (comillas dobles dentro de las simples), `dv.pages("#topic/deep-sky")` para un tag. Sin comillas, `dv.pages(domain)` busca una variable de JavaScript que no existe y el bloque falla.

`dv.current()` es la nota donde está el bloque: el `this` de DQL.

## DataArray

`dv.pages` devuelve un **DataArray**: una lista de notas con métodos que se encadenan.

| Método | Equivale en DQL a | Ejemplo |
|---|---|---|
| `.where(p => ...)` | `WHERE` | `.where(p => p.type === "object")` |
| `.sort(p => ..., "desc")` | `SORT` | `.sort(p => p.created, "desc")` |
| `.limit(n)` | `LIMIT` | `.limit(5)` |
| `.groupBy(p => ...)` | `GROUP BY` | Cada grupo tiene `key` y `rows` |
| `.map(p => ...)` | Las columnas de `TABLE` | `.map(p => [p.file.link, p.status])` |
| `.length` | `length(rows)` | Cuántas notas hay |

`p => ...` es una **función flecha**: para cada nota `p`, calcula lo que va a la derecha. Cada nota tiene los mismos campos que en DQL: `p.status`, `p.file.link`, `p.file.outlinks`.

Un DataArray deja leer un campo de todas sus notas a la vez: `notes.file.link` es la lista de enlaces de todas, sin `map`.

## La misma tabla, dos veces

````markdown
```dataview
TABLE status, created FROM "domain" WHERE type = "object" SORT created DESC
```

```dataviewjs
const objects = dv.pages('"domain"')
  .where(p => p.type === "object")
  .sort(p => p.created, "desc");
dv.table(["Objeto", "Estado", "Creada"], objects.map(p => [p.file.link, p.status, p.created]));
```
````

Tres diferencias:

1. En DQL la primera columna (el enlace) sale sola; en `dv.table` la escribes tú, y también las cabeceras.
2. Cada fila de `dv.table` es una lista `[a, b, c]` con un valor por cabecera.
3. JavaScript compara con `===`. Un solo `=` **asigna**: `p.type = "object"` convierte todas las notas en objetos durante la consulta y las deja pasar a todas.

Si DQL lo resuelve, usa DQL: es más corto y no ejecuta código. DataviewJS es para lo que DQL no alcanza.

## Lo que DQL no hace

````markdown
```dataviewjs
for (const g of dv.pages('"domain"').groupBy(p => p.type)) {
  const done = g.rows.where(p => p.status === "done").length;
  dv.header(3, `${g.key}: ${done} de ${g.rows.length}`);
  if (done < g.rows.length) dv.list(g.rows.where(p => p.status !== "done").file.link);
}
```
````

Un encabezado por tipo con su recuento, y la lista solo si queda algo pendiente. `` `texto ${valor}` `` es una **plantilla de texto** de JavaScript: mete el valor dentro del texto.

## Consultas inline en JavaScript

Igual que `= expresión` en DQL, `$= código` escribe un valor dentro de una frase:

```markdown
Llevo `$= dv.pages('"journal"').length` noches en el diario.
```

Necesita otro interruptor: **Settings → Dataview → Enable inline JavaScript queries** (`"enableInlineDataviewJs": true`).

## Cuando falla

Un error de JavaScript se muestra en lugar del resultado, con el mensaje del navegador, algo como `Evaluation Error: ReferenceError: domain is not defined`. Lee la última parte: qué nombre no existe o qué no es una función. Un bloque que no llama a ninguna función de dibujo no muestra nada y no da error.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Plantillas que preguntan y deciden](02-plantillas-que-preguntan.md) | [Teoría — Scripts de usuario y vistas reutilizables](04-scripts-y-vistas.md) → |

[↑ Semana 10](../README.md)
