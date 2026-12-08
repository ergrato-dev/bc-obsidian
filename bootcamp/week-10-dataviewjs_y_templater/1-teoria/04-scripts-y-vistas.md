# Scripts de usuario y vistas reutilizables

## El problema de copiar código

Si cinco notas tienen el mismo bloque `dataviewjs` de doce líneas y encuentras un error, lo arreglas cinco veces. Si cinco plantillas calculan lo mismo con `<%* %>`, igual. Templater y Dataview resuelven esto de la misma manera: el código va a un archivo `.js` y las notas o plantillas lo llaman por su nombre.

## Funciones de usuario de Templater

1. **Settings → Templater → User scripts folder**: una carpeta del vault, por ejemplo `scripts`. Se guarda en `data.json` como `"user_scripts_folder": "scripts"`.
2. En esa carpeta, un archivo `.js` por función. Obsidian solo crea notas `.md`: los `.js` se crean desde la terminal o un editor de código.
3. El archivo exporta una función con `module.exports`:

```js
// scripts/moon_phase.js
module.exports = function (date) {
  // ... calcula y devuelve un texto
  return "cuarto creciente";
};
```

4. En una plantilla se llama como `tp.user.` + nombre del archivo sin `.js`:

```markdown
Luna: [moon_phase:: <% tp.user.moon_phase(tp.file.title) %>]
```

El script no recibe `tp`: si lo necesita, pásaselo como argumento, `tp.user.algo(tp)`. Templater vuelve a leer la carpeta cada vez que ejecuta una plantilla: un cambio en el script vale desde la siguiente plantilla que insertes.

`module.exports` es la forma de **CommonJS**, el sistema de módulos que usa Templater: lo que asignas ahí es lo que se ve desde fuera; el resto del archivo es privado.

## Vistas de Dataview

`dv.view(ruta, input)` carga un archivo JavaScript y lo ejecuta como si estuviera dentro del bloque:

````markdown
```dataviewjs
await dv.view("views/nights", { limit: 5 })
```
````

- La ruta es desde la raíz del vault y sin `.js`. Dataview busca `views/nights.js` o `views/nights/view.js`.
- Con la forma de carpeta puedes añadir `views/nights/view.css`, que Dataview carga junto a la vista.
- Dentro del archivo existen `dv` (la API) e `input` (el segundo argumento). `dv.current()` es la nota que llama, no el archivo de la vista: por eso la misma vista muestra datos distintos en cada nota.
- `dv.view` es asíncrona: va con `await`.
- Las carpetas que empiezan por punto no sirven: Obsidian no las indexa.

```js
// views/nights/view.js
const here = dv.current().file.path;
const nights = dv.pages('"journal"')
  .where(p => p.file.outlinks.some(l => l.path === here))
  .sort(p => p.file.day, "desc");
dv.table(["Noche", "Seeing"], nights.limit(input?.limit ?? 10).map(p => [p.file.link, p.seeing]));
```

`input?.limit ?? 10` usa el límite que pasa la nota y, si no pasa ninguno, 10.

## Dónde viven

| Carpeta | Qué contiene | La lee |
|---|---|---|
| `templates/` | Plantillas `.md` | Templater |
| `scripts/` | Funciones `.js` de `tp.user` | Templater, en cada plantilla |
| `views/` | Vistas `.js` (y `.css`) de `dv.view` | Dataview, al abrir la nota |

Mantén `scripts/` y `views/` separadas: Templater carga **todos** los `.js` de su carpeta como funciones, y una vista no es una función que exporta nada.

Estos archivos son tuyos, no de un plugin: van a git, a diferencia del `main.js` de los plugins. Son la parte de tu vault que es código.

## El mismo riesgo, en tu carpeta

Un script de usuario se ejecuta con el acceso de Templater; una vista, con el de Dataview. En escritorio, los dos pueden usar `require("fs")` y leer o borrar archivos fuera del vault. Por eso:

- No copies un `.js` que no entiendas línea a línea.
- Antes de abrir un vault ajeno, mira qué hay en sus carpetas de scripts: `find VAULT -name '*.js' -not -path '*/.obsidian/*'`.
- Ese vault no te ejecuta nada sin tu permiso: los plugins arrancan en Restricted mode y los interruptores de Templater que ejecutan solos no viajan con él (teoría 01). DataviewJS sí viaja en `data.json`; si lo apagas en ese vault antes de abrir sus notas, sus bloques se quedan en texto.

## Cuándo extraer

No extraigas a la primera. Un bloque que vive en una sola nota se queda en la nota: es más fácil de leer allí. Cuando lo copies por segunda vez, pásalo a `views/`. Lo mismo con las plantillas: un cálculo que aparece en una sola plantilla puede vivir en su `<%* %>`; cuando lo necesita otra, va a `scripts/`.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — DataviewJS: consultas en JavaScript](03-dataviewjs.md) | [Índice de labs](../2-practicas/README.md) → |

[↑ Semana 10](../README.md)
