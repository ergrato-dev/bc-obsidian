# Lab 04 — Backlinks y menciones

⏱ Duración estimada: ~90 min

## Objetivo

Usar los paneles **Backlinks** y **Outgoing links** para encontrar menciones sin enlazar, convertir las que aportan en enlaces y dejar el vault sin notas huérfanas.

## Contexto

- Backlinks, menciones y huérfanas en la [teoría 03](../../1-teoria/03-backlinks-y-menciones.md).
- `starter/` tiene las diez notas de astronomía del lab 01, ya con algunos enlaces. Muchas notas **nombran** a otras sin enlazarlas.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-03-enlaces_internos_y_backlinks/2-practicas/lab-04-backlinks-y-menciones
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-03-enlaces_internos_y_backlinks/2-practicas/lab-04-backlinks-y-menciones/starter`). Lista las huérfanas:
   ```bash
   vaultcheck orphans starter
   ```
   ```
   equipo/Carta celeste.md
   objetos/Nebulosa de Orión.md
   objetos/Pléyades.md
   tecnicas/Contaminación lumínica.md
   ```

2. **Linked mentions.** Abre **Luna** y la vista **Backlinks** (paleta → **Backlinks: Show backlinks**). En **Linked mentions** aparecen **Plan de observación** y **Telescopio refractor**, cada una con la frase del enlace. Comprueba lo mismo en la terminal:
   ```bash
   vaultcheck backlinks starter Luna
   ```
   ```
   equipo/Telescopio refractor.md
   tecnicas/Plan de observación.md
   ```

3. **Unlinked mentions.** En el mismo panel, despliega **Unlinked mentions**: aparece **Binoculares 10x50** porque su texto dice "Ideales para la Luna" sin enlace. Pasa el ratón sobre la mención y pulsa **Link**. Comprueba:
   ```bash
   vaultcheck backlinks starter Luna
   ```
   ```
   equipo/Binoculares 10x50.md
   equipo/Telescopio refractor.md
   tecnicas/Plan de observación.md
   ```

4. **Una nota sin backlinks.** Abre **Pléyades**. **Linked mentions** está vacío:
   ```bash
   vaultcheck backlinks starter Pléyades; echo "exit=$?"
   ```
   ```

   exit=1
   ```
   (Una línea vacía y código 1: ninguna nota la enlaza.) En **Unlinked mentions** aparecen **Binoculares 10x50** y **Plan de observación**. Pulsa **Link** en las dos.
   ```bash
   vaultcheck backlinks starter Pléyades
   ```
   ```
   equipo/Binoculares 10x50.md
   tecnicas/Plan de observación.md
   ```

5. **Outgoing links.** Abre **Telescopio refractor** y la vista **Outgoing links** (paleta → **Outgoing links: Show outgoing links**). Arriba, los enlaces que salen (**Luna**, **Saturno**); abajo, sus **Unlinked mentions**: **Júpiter**, que la nota nombra sin enlazar. Pulsa **Link**.
   ```bash
   vaultcheck links starter "Telescopio refractor"
   ```
   ```
   objetos/Luna.md
   objetos/Júpiter.md
   objetos/Saturno.md
   ```

6. **Backlinks dentro de la nota.** Con **Luna** abierta, ejecuta en la paleta **Backlinks: Toggle backlinks in document**. Los backlinks aparecen al final de la nota, debajo del texto. Es útil en pantallas pequeñas; ejecuta el mismo comando para quitarlos.

7. **No todo merece enlace.** Abre **Nebulosa de Orión** y revisa sus unlinked mentions: **Contaminación lumínica** la nombra. Aquí sí aporta (explica por qué no se ve), así que pulsa **Link**. Después abre **Carta celeste**: nadie la nombra. Enlázala tú desde **Plan de observación** añadiendo al final:
   ```markdown

   Llevar la [[Carta celeste]] y una linterna roja.
   ```

8. Comprueba el resultado:
   ```bash
   vaultcheck orphans starter
   ```
   ```
   sin notas huerfanas
   ```

9. **Una mención que no conviene enlazar.** En **Saturno**, añade:
   ```markdown

   Como la Luna, se ve mejor lejos de la ciudad.
   ```
   Abre **Luna**: Saturno aparece en **Unlinked mentions**. Esta vez **no** pulses **Link**: la Luna aparece de pasada, no es un concepto de la nota Saturno. Decidir qué no enlazar es parte del trabajo.

## Criterios de éxito

- [ ] `vaultcheck orphans starter` imprime `sin notas huerfanas` (paso 8).
- [ ] Luna tiene 3 backlinks y Pléyades 2 (pasos 3 y 4).
- [ ] Puedes explicar la diferencia entre linked y unlinked mentions, y por qué no enlazaste la mención del paso 9.

## Reto extra

En **Settings**, busca `backlinks` y revisa las opciones del core plugin **Backlinks**. ¿Qué cambia **Backlink in document** y dónde guarda Obsidian ese ajuste? (Pista: `ls starter/.obsidian`.)

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 03 — Alias y nombres repetidos](../lab-03-alias-y-nombres/README.md) | [Lab 05 — Graph view](../lab-05-graph-view/README.md) → |

[↑ Semana 03](../../README.md)
