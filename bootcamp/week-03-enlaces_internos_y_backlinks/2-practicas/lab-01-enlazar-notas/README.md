# Lab 01 — Enlazar notas

⏱ Duración estimada: ~90 min

## Objetivo

Convertir diez notas sueltas en una red: crear enlaces dentro de las frases, cambiar el texto visible, crear notas desde enlaces sin resolver y comprobar qué pasa al renombrar desde Obsidian y desde fuera.

## Contexto

- Sintaxis y resolución de enlaces en la [teoría 01](../../1-teoria/01-enlaces-internos.md).
- `starter/` tiene diez notas de astronomía en tres carpetas, sin un solo enlace. **Automatically update internal links** ya está activado.
- Comandos de `vaultcheck` que usarás: `links` (enlaces salientes de una nota), `backlinks` (quién enlaza a una nota), `broken-links` y `orphans`.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-03-enlaces_internos_y_backlinks/2-practicas/lab-01-enlazar-notas
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-03-enlaces_internos_y_backlinks/2-practicas/lab-01-enlazar-notas/starter`). Comprueba que ninguna nota está enlazada:
   ```bash
   vaultcheck orphans starter
   ```
   ```
   equipo/Binoculares 10x50.md
   equipo/Carta celeste.md
   equipo/Telescopio refractor.md
   objetos/Júpiter.md
   objetos/Luna.md
   objetos/Nebulosa de Orión.md
   objetos/Pléyades.md
   objetos/Saturno.md
   tecnicas/Contaminación lumínica.md
   tecnicas/Plan de observación.md
   ```
   Diez huérfanas: todas.

2. **Enlaces en la frase.** Abre **Plan de observación**. Selecciona la palabra `Luna` y escribe `[[`: Obsidian envuelve la selección y la convierte en `[[Luna]]`. (Otra forma: borra la palabra, escribe `[[Lu` y elige **Luna** en la lista con `Enter`.) Haz lo mismo con `Júpiter` y `Pléyades`.

3. **Texto visible distinto.** La frase dice `binoculares`, pero la nota se llama **Binoculares 10x50**. Reemplaza la palabra por `[[Binoculares 10x50|binoculares]]`: escribe `[[Bino`, elige la nota, y antes de `]]` escribe `|binoculares`. La línea queda:
   ```markdown
   Empezar por la [[Luna]] con los [[Binoculares 10x50|binoculares]], seguir con [[Júpiter]] y terminar con las [[Pléyades]].
   ```
   ```bash
   vaultcheck links starter "Plan de observación"
   ```
   ```
   objetos/Luna.md
   equipo/Binoculares 10x50.md
   objetos/Júpiter.md
   objetos/Pléyades.md
   ```
   Los enlaces no llevan carpeta, pero `vaultcheck` (igual que Obsidian) encuentra cada nota por su nombre.

4. **Backlinks.** En **Binoculares 10x50**, enlaza `Luna`, `Pléyades` y `Júpiter`. Después pregunta quién enlaza a la Luna:
   ```bash
   vaultcheck backlinks starter Luna
   ```
   ```
   equipo/Binoculares 10x50.md
   tecnicas/Plan de observación.md
   ```
   Abre **Luna** y la vista **Backlinks** de la barra derecha (paleta → **Backlinks: Show backlinks**): las mismas dos notas, con la frase donde aparece el enlace. Luna no tiene ningún enlace escrito.

5. **Un enlace a una nota que no existe.** En **Telescopio refractor**, enlaza `Saturno` y añade al final:
   ```markdown

   Ideal para separar una [[Estrella doble]].
   ```
   El enlace se ve más apagado: la nota no existe.
   ```bash
   vaultcheck broken-links starter
   ```
   ```
   equipo/Telescopio refractor.md -> Estrella doble
   ```

6. **Crear desde el enlace.** Haz clic en **Estrella doble** (en Live Preview, `Ctrl+clic`). Obsidian crea la nota y la abre. Escribe:
   ```markdown
   # Estrella doble

   Dos estrellas que se ven muy juntas en el cielo. Algunas giran una alrededor de la otra; otras solo están en la misma línea de visión.
   ```
   ¿Dónde se creó?
   ```bash
   ls starter
   ```
   ```
   'Estrella doble.md'   equipo   objetos   tecnicas
   ```
   En la raíz: este vault no tiene configurada una carpeta para notas nuevas. Muévela a `objetos/` (arrástrala en **Files**). El enlace de Telescopio refractor sigue funcionando, porque no lleva carpeta:
   ```bash
   vaultcheck broken-links starter
   ```
   ```
   sin enlaces rotos
   ```

7. **Renombrar desde Obsidian.** Renombra **Binoculares 10x50** a `Prismáticos 10x50` (clic derecho → **Rename**). Mira cómo quedó el plan:
   ```bash
   grep -o "\[\[Prism[^]]*\]\]" "starter/tecnicas/Plan de observación.md"
   ```
   ```
   [[Prismáticos 10x50|binoculares]]
   ```
   Obsidian reescribió el destino y conservó el texto visible. Vuelve a renombrarla a `Binoculares 10x50`.

8. **Renombrar desde fuera.** Ahora renombra **Saturno** desde la terminal:
   ```bash
   mv starter/objetos/Saturno.md "starter/objetos/Planeta Saturno.md"
   vaultcheck broken-links starter
   ```
   ```
   equipo/Telescopio refractor.md -> Saturno
   ```
   Obsidian ve el archivo con su nombre nuevo, pero nadie actualizó el enlace. Deshaz el cambio:
   ```bash
   mv "starter/objetos/Planeta Saturno.md" starter/objetos/Saturno.md
   vaultcheck broken-links starter
   ```
   ```
   sin enlaces rotos
   ```

9. **Formato de enlace.** En **Settings**, busca `wikilinks` y desactiva **Use [[Wikilinks]]**:
   ```bash
   jq .useMarkdownLinks starter/.obsidian/app.json
   ```
   ```
   true
   ```
   En **Plan de observación**, escribe al final `Llevar la `, después `[[Carta` y elige **Carta celeste**. Obsidian escribe un enlace Markdown, algo como `[Carta celeste](../equipo/Carta%20celeste.md)`: los espacios se codifican como `%20` y la ruta depende de **New link format**. Vuelve a activar **Use [[Wikilinks]]** y cambia ese enlace por `[[Carta celeste]]`.

10. Cuenta las huérfanas que quedan:
    ```bash
    vaultcheck orphans starter
    ```
    ```
    objetos/Nebulosa de Orión.md
    tecnicas/Contaminación lumínica.md
    ```
    Enlaza **Nebulosa de Orión** desde **Contaminación lumínica** (la frase ya la nombra) y vuelve a ejecutar el comando:
    ```
    sin notas huerfanas
    ```

## Criterios de éxito

- [ ] `vaultcheck orphans starter` imprime `sin notas huerfanas` (paso 10).
- [ ] `vaultcheck broken-links starter` imprime `sin enlaces rotos` (paso 8).
- [ ] Puedes explicar por qué renombrar desde Obsidian no rompió nada y desde la terminal sí (pasos 7 y 8).
- [ ] Usaste al menos un enlace con texto visible distinto (`|`) (paso 3).

## Reto extra

Crea una segunda nota llamada `Luna` en `tecnicas/` y escribe `[[Luna]]` en otra nota. ¿Qué te ofrece Obsidian en la lista de sugerencias? ¿Qué escribe al elegir cada una? Borra la nota al terminar.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Índice de labs](../README.md) | [Lab 02 — Encabezados y bloques](../lab-02-encabezados-y-bloques/README.md) → |

[↑ Semana 03](../../README.md)
