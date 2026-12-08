# Lab 02 — Crear un MOC

⏱ Duración estimada: ~90 min

## Objetivo

Construir mapas de contenido que agrupen, ordenen y comenten las notas de un tema, y enlazarlos desde Home para que cualquier nota quede a dos clics.

## Contexto

- MOCs en la [teoría 02](../../1-teoria/02-mapas-de-contenido.md).
- `starter/` tiene doce notas en `domain/` con tags de tema (`topic/solar-system`, `topic/deep-sky`, `topic/instruments`), una carpeta `maps/` vacía y un Home sin mapas.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-05-organizacion_pkm_y_mocs/2-practicas/lab-02-crear-un-moc
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-05-organizacion_pkm_y_mocs/2-practicas/lab-02-crear-un-moc/starter`). Mira qué notas están sueltas:
   ```bash
   vaultcheck orphans starter
   ```
   ```
   Home.md
   domain/Carta celeste.md
   domain/Galaxia de Andrómeda.md
   domain/Marte.md
   domain/Nebulosa de Orión.md
   domain/Pléyades.md
   ```

2. **Buscar las candidatas.** `Ctrl+Shift+F` → `tag:#topic/solar-system`: cinco notas (Júpiter, Luna, Marte, Saturno, Venus). Lee cada una: vas a ordenarlas.

3. **Crear el MOC.** Clic derecho sobre `maps` → **New note** → `Mapa del sistema solar`. Añade la property `type` con valor `moc` y escribe:
   ```markdown
   Lo que puedes ver sin salir de casa, de lo más fácil a lo más exigente.

   ## A simple vista y con binoculares

   - [[Luna]]: el primer objetivo con cualquier instrumento.
   - [[Venus]]: muestra fases, como la Luna.
   - [[Júpiter]]: sus lunas se ven con binoculares.

   ## Con telescopio

   - [[Saturno]]: los anillos aparecen desde 30 aumentos.
   - [[Marte]]: solo cerca de la oposición.
   ```
   El orden y las frases son tuyos: eso es lo que un tag no puede dar.

4. **Comprobar.**
   ```bash
   vaultcheck links starter "Mapa del sistema solar"
   ```
   ```
   domain/Luna.md
   domain/Venus.md
   domain/Júpiter.md
   domain/Saturno.md
   domain/Marte.md
   ```
   Abre **Júpiter** → vista **Backlinks**: aparece el mapa. Desde cualquier nota del tema vuelves al mapa.

5. **El recordatorio.** Al final del mapa, añade:
   ````markdown

   ## Todas las notas del tema

   ```query
   tag:#topic/solar-system
   ```
   ````
   En Reading view, la lista de abajo debe coincidir con la de arriba. Si algún día escribes una nota sobre Mercurio con ese tag, aparecerá abajo y sabrás que falta en el mapa.

6. **Segundo MOC.** Crea `maps/Mapa del equipo` (`type: moc`) para las cuatro notas de `tag:#topic/instruments`, agrupadas en **Para empezar** (Binoculares 10x50, Carta celeste) y **Siguiente paso** (Trípode, Telescopio refractor), con una frase cada una.

7. **Home enlaza los mapas.** En Home, debajo de **Mapas**:
   ```markdown
   - [[Mapa del sistema solar]]: planetas y Luna, por dificultad.
   - [[Mapa del equipo]]: instrumentos, en orden de compra.
   ```

8. **Qué notas no están en ningún mapa.**
   ```bash
   for f in starter/domain/*.md; do n=$(basename "$f" .md); vaultcheck backlinks starter "$n" | grep -q "^maps/" || echo "sin mapa: $n"; done
   ```
   ```
   sin mapa: Galaxia de Andrómeda
   sin mapa: Nebulosa de Orión
   sin mapa: Pléyades
   ```

9. **Tu MOC.** Crea `maps/Mapa del cielo profundo` para esas tres notas. Tú decides las secciones y las frases (pista: ¿cuál se ve mejor con binoculares, cuál necesita cielo oscuro?). Enlázalo desde Home. Repite el paso 8: no debe imprimir nada. Y:
   ```bash
   vaultcheck orphans starter
   ```
   ```
   sin notas huerfanas
   ```

## Criterios de éxito

- [ ] Tres MOCs en `maps/` con `type: moc`, enlazados desde Home (pasos 3, 6, 7 y 9).
- [ ] Cada enlace de un MOC lleva una frase que explica por qué está ahí.
- [ ] El bucle del paso 8 no imprime nada y no hay huérfanas (paso 9).

## Reto extra

Abre el grafo local de **Home** con **Depth** 2. ¿Llegas a todas las notas? Compáralo con el grafo local antes de crear los mapas (deshaz con `Ctrl+Z` en Home o imagínalo con la salida del paso 1).

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 01 — Reorganizar carpetas sin romper enlaces](../lab-01-reorganizar-carpetas/README.md) | [Lab 03 — Notas atómicas con Note composer](../lab-03-notas-atomicas/README.md) → |

[↑ Semana 05](../../README.md)
