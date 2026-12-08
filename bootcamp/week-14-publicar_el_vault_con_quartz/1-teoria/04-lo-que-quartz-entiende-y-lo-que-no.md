# Lo que Quartz entiende y lo que no

Quartz no es Obsidian. Lee **archivos** y los convierte; no ejecuta plugins. Todo lo que en tu vault depende de un plugin de la comunidad cambia al publicar. Esta lección es el mapa de lo que se traduce bien y lo que debes reescribir.

## Lo que se publica tal como lo escribes

| En el vault | En el sitio |
|---|---|
| `[[Enlace]]`, `[[Nota#Encabezado]]`, `[[Nota\|alias]]` | Enlace a la página; funciona también con acentos |
| Alias en el frontmatter (`aliases: [M45]`) | Una dirección extra que redirige a la nota |
| Embeds de imágenes y de notas (`![[luna.png]]`) | Se insertan |
| Callouts (`> [!tip]`) | Con el estilo del tipo, si Quartz lo conoce |
| `==resaltado==`, `%% comentario %%`, notas al pie, matemáticas, Mermaid | Resaltado; el comentario **no** sale; el resto se pinta |
| Tags (`#topic/deep-sky`) | Una página por tag, con la lista de notas |
| Archivos `.base` y `.canvas` | Una página con la tabla o el lienzo, si una nota publicada los enlaza |
| Backlinks, grafo, búsqueda, vista previa al pasar el ratón | Funciones propias de Quartz, activadas por defecto |

Los `.base` y `.canvas` son un caso curioso: no tienen frontmatter y no pueden llevar `publish: true`. Salen **cuando una nota publicada los enlaza**. Un `.canvas` publicado muestra el contenido de sus notas, así que un enlace roto dentro de una de ellas sale roto también en el lienzo.

## Lo que no se traduce

Quartz no ejecuta Dataview, DataviewJS, Tasks ni Templater. Lo que escribiste para ellos se queda como texto:

| En el vault | En el sitio |
|---|---|
| Bloque `\`\`\`dataview` | Un bloque de código con la consulta, sin resultados |
| Bloque `\`\`\`dataviewjs` | Un bloque de código con tu JavaScript a la vista |
| Bloque `\`\`\`tasks` | Un bloque de código con la consulta |
| Campo inline `[best_month:: enero]` | El texto literal `best_month:: enero`, corchetes aparte |
| Consulta inline `\`= this.file.name\`` | El texto de la consulta |
| Snippets CSS y tema de `.obsidian/` | No se aplican: el aspecto se declara en `quartz.config.yaml` |

Las plantillas de Templater no molestan porque `templates` está ignorada por defecto, pero los comandos `<% %>` que hayan quedado en una nota ya creada también salen en bruto. Las propiedades `cssclasses` se aplican como clases del cuerpo, pero la hoja de estilo que las define no viaja.

Fíjate en que el fallo es **silencioso**: Quartz compila sin error y el sitio sale con consultas a medias. Por eso el autograding busca esos bloques en el HTML.

## Cómo decidir qué hacer con cada caso

1. **No publicar la nota.** Un panel de Dataview es una herramienta tuya; ponle `publish: false` y quita los enlaces que le llegan desde notas públicas.
2. **Reemplazar por contenido estático.** Una consulta que lista las notas pendientes se escribe a mano como lista, o se sustituye por un `.base`, que Quartz sí dibuja.
3. **Dejar solo el resultado.** El campo inline `[best_month:: enero]` pasa a ser «el mejor momento es enero». Pierdes la consulta, no la información.
4. **Aceptar la diferencia** cuando es decorativa, como el color de un callout propio: sale con el estilo genérico.

Una norma práctica: el sitio es una **foto** de tu vault, no una vista viva. Cada vez que cambias algo, vuelve a compilar.

## Comprobar enlaces en el sitio

Obsidian comprueba enlaces del vault; `vaultcheck broken-links` hace lo mismo desde la terminal. Para el **sitio** hay otro:

```bash
vaultcheck site-links sitio --strict
```

Recorre cada `.html`, resuelve cada enlace interno y lista los que no llevan a ningún archivo (con `--strict`, también los `#fragmentos` que no existen). Sale con 1 si hay alguno. No mira `404.html`, que usa rutas absolutas pensadas para el servidor.

## Comprueba lo que has entendido

- ¿Por qué Quartz no da error cuando publicas una consulta de Dataview?
- ¿Cómo publicas un `.base` si no puede llevar `publish: true`?
- Si una nota pública enlaza a una privada, ¿qué ve la persona que visita el sitio?

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Qué se publica y qué no](03-que-se-publica-y-que-no.md) | [Teoría — Publicar y mantener](05-publicar-y-mantener.md) → |

[↑ Semana 14](../README.md)
