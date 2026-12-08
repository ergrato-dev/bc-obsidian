# Plantillas que preguntan y deciden

## Preguntar al crear la nota

Hay datos que una plantilla no puede adivinar: el tema de un objeto, la apertura de un instrumento. `tp.system` abre un cuadro en Obsidian y espera la respuesta.

| Función | Qué muestra | Devuelve |
|---|---|---|
| `tp.system.prompt(texto, valor_por_defecto)` | Un campo de texto | Lo que escribes |
| `tp.system.suggester(textos, valores)` | Una lista para elegir | El **valor** de la opción elegida |

```markdown
aperture_mm: <% await tp.system.prompt("Apertura en mm", "80") %>
tags:
  - <% await tp.system.suggester(["Sistema solar", "Cielo profundo"], ["topic/solar-system", "topic/deep-sky"]) %>
```

En `suggester`, la primera lista es lo que lees y la segunda lo que se escribe: eliges "Cielo profundo" y la nota recibe `topic/deep-sky`. Así la persona elige en español y el tag queda en inglés y bien escrito.

Las dos funciones son **asíncronas**: tardan lo que tardes en responder. Escríbelas siempre con `await` delante, que le dice a Templater que espere la respuesta antes de seguir.

Si cierras el cuadro con `Esc`, la función devuelve `null` y la nota recibe el texto `null`. Con un tercer argumento `true` (`throw_on_cancel`), cancelar detiene la plantilla y no se escribe nada.

## Comandos de ejecución

Para usar una respuesta en dos sitios, guárdala en una variable con un comando de ejecución, `<%* ... %>`, y escríbela después con interpolaciones:

```markdown
<%* const topic = await tp.system.suggester(["Sistema solar", "Cielo profundo"], ["topic/solar-system", "topic/deep-sky"]) -%>
---
tags:
  - <% topic %>
---
# <% tp.file.title %>
```

Las variables de un `<%* %>` valen en todos los comandos que vienen después en la misma plantilla. Dentro de `<%* %>` también puedes decidir:

```markdown
<%* if (tp.file.folder() === "journal") { -%>
Escrita en el diario.
<%* } -%>
```

El texto entre los dos comandos solo se escribe si se cumple la condición.

Un comando de ejecución no escribe nada, pero **sí deja su salto de línea**. El guion antes del cierre, `-%>`, borra el salto de línea que sigue al comando. Sin él, la plantilla de arriba empezaría con una línea vacía, el `---` ya no estaría en la primera línea y Obsidian no leería el frontmatter. `<%-` borra el salto anterior; `_%>` y `<%_`, todos los espacios y saltos seguidos.

Para escribir desde un comando de ejecución, añade texto a `tR`, la variable donde Templater va acumulando el resultado: `<%* tR += "texto" %>`.

## Mover y renombrar

`tp.file.rename(nombre)` y `tp.file.move(ruta)` actúan sobre la nota que se está creando. Las dos son asíncronas y se usan con `await` dentro de `<%* %>`:

```markdown
<%*
if (tp.file.title.startsWith("Untitled")) {
  await tp.file.rename(await tp.system.prompt("Título de la nota"));
}
-%>
```

Con esto, `Ctrl+N` crea `Untitled.md` y la plantilla te pide el título antes de escribir nada. `tp.file.move("domain/" + tp.file.title)` lleva la nota a `domain/` sin tocar el explorador; la ruta va sin `.md`.

## Plantillas automáticas por carpeta

**Settings → Templater → Trigger Templater on new file creation** hace que Templater mire cada archivo nuevo:

- Si el archivo **trae contenido** (por ejemplo, la plantilla que copia el core plugin Daily notes), ejecuta los comandos que encuentre en él.
- Si está **vacío**, busca una regla según el **Template matching mode**. En **Folder templates**, cada regla une una carpeta y una plantilla: toda nota nueva en `inbox/` recibe `templates/Inbox.md`. Gana la carpeta más profunda que coincida.

![Al crear un archivo vacío en inbox/, Templater busca la regla de su carpeta e inserta la plantilla; si el archivo ya trae texto, como una daily note, ejecuta los comandos que contiene](../0-assets/03-al-crear-un-archivo.svg)

Las daily notes funcionan así: Daily notes copia `templates/Daily.md` en la nota nueva y Templater, con el interruptor activado, ejecuta sus comandos. Ese interruptor no viaja con el vault (teoría 01): en cada equipo nuevo tienes que activarlo.

Las notas de `templates/` nunca disparan nada: Templater no ejecuta una plantilla mientras la escribes.

## La fecha correcta en una daily note

`tp.date.now()` es la fecha de **hoy**. Si creas la daily note de ayer desde el calendario, o la de mañana para planear, `created` sale con la fecha equivocada. En una daily note la fecha está en el título:

```markdown
created: <% tp.file.title %>
```

Y para un día relativo a esa nota, `tp.date.now` con referencia: `<% tp.date.now("YYYY-MM-DD", -1, tp.file.title, "YYYY-MM-DD") %>` es el día anterior.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Templater: plantillas que ejecutan código](01-templater.md) | [Teoría — DataviewJS: consultas en JavaScript](03-dataviewjs.md) → |

[↑ Semana 10](../README.md)
