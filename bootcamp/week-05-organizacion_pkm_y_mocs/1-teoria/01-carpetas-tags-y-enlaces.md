# Carpetas, tags y enlaces: tres formas de ordenar

## El problema

Con 20 notas, cualquier orden funciona. Con 500, una nota que no encuentras es una nota que no existe. Organizar un vault es decidir **cómo vas a llegar a cada nota** dentro de un año, cuando no recuerdes su nombre.

Obsidian te da tres herramientas, y cada una ordena de forma distinta:

![Comparación: las carpetas forman un árbol donde cada nota está en un solo sitio; los enlaces forman una red donde una nota se alcanza desde varias; los tags agrupan notas en conjuntos que pueden solaparse](../0-assets/01-carpetas-tags-y-enlaces.svg)

| Herramienta | Forma | Una nota puede estar en… | Buena para |
|---|---|---|---|
| **Carpeta** | Árbol | **un** solo sitio | Separar por **tipo** o por **ciclo de vida** (`inbox/`, `domain/`, `attachments/`) |
| **Tag** | Conjuntos | **varios** grupos | Agrupar por **tema** sin elegir uno solo |
| **Enlace** | Red | **muchos** caminos | Expresar **relaciones** entre ideas |

## El error de las carpetas temáticas

La tentación es crear una carpeta por tema: `planetas/`, `instrumentos/`, `técnicas/`. Funciona hasta la primera nota que pertenece a dos: ¿**Fotografía lunar** va en `técnicas/` o en `luna/`? Elijas lo que elijas, la otra mitad de las veces buscarás en el sitio equivocado. Y cada nueva carpeta te obliga a decidir antes de escribir.

Las carpetas sirven mejor para preguntas con **una sola respuesta**:

- ¿Qué **es** este archivo? Una nota, un adjunto, una plantilla.
- ¿En qué **estado** está? Recién capturado (`inbox/`) o procesado (`domain/`).
- ¿**Quién** la escribió? Tú o una fuente externa.

Los temas, que se solapan, van en tags y, sobre todo, en enlaces.

## Pocas carpetas, poco profundas

Regla práctica para `knowledge-vault`:

~~~
knowledge-vault/
├── Home.md          ← punto de entrada
├── inbox/           ← lo que todavía no procesaste
├── domain/          ← notas del dominio, sin subcarpetas
├── maps/            ← mapas de contenido (MOCs)
└── attachments/     ← imágenes y PDF
~~~

Más adelante se suman `journal/` (semana 06) y `templates/` (semana 06). Cada carpeta tiene una razón que no es un tema.

## Mover sin romper

Mover una nota **desde Obsidian** (arrastrar en **Files**, o **Move file to...** en la paleta) actualiza los enlaces que la apuntan con ruta, igual que al renombrar. Si la mueves desde la terminal o el explorador del sistema, los enlaces con ruta se rompen; los enlaces por nombre (`[[Luna]]`) siguen funcionando mientras el nombre no se repita.

## Encontrar sin carpetas

Si las carpetas no ordenan por tema, ¿cómo llegas a una nota?

1. **Quick switcher** (`Ctrl+O`): si recuerdas parte del nombre o un alias.
2. **Búsqueda** (`Ctrl+Shift+F`): si recuerdas una palabra o una property.
3. **Enlaces y MOCs** (teoría 02): si recuerdas el tema pero no la nota. Es el camino que más crece en valor con el tiempo.

## Ideas clave

- Carpeta = árbol, un sitio por nota. Tag = conjuntos. Enlace = red.
- Carpetas para tipo y estado; temas en tags y enlaces.
- Mueve siempre desde Obsidian.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Semana 05 — Organización PKM y MOCs](../README.md) | [Teoría — Mapas de contenido (MOCs)](02-mapas-de-contenido.md) → |

[↑ Semana 05](../README.md)
