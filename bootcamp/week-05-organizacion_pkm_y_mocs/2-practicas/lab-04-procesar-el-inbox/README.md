# Lab 04 — Procesar el inbox

⏱ Duración estimada: ~90 min

## Objetivo

Vaciar un inbox tomando, para cada nota, una de tres decisiones: borrar, fundir o convertir en nota del dominio con properties, enlaces y un sitio en un MOC.

## Contexto

- Capturar y procesar en la [teoría 04](../../1-teoria/04-inbox-y-adjuntos.md).
- `starter/` es un vault pequeño ya organizado (`domain/`, `maps/`, Home) con cinco capturas en `inbox/`, escritas deprisa como se escribe una captura.
- Reglas de este vault para una nota de `domain/`: `type`, `status` y `tags`; al menos dos enlaces a otras notas del dominio dentro de frases; enlazada desde un MOC.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-05-organizacion_pkm_y_mocs/2-practicas/lab-04-procesar-el-inbox
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-05-organizacion_pkm_y_mocs/2-practicas/lab-04-procesar-el-inbox/starter`). Lista el inbox:
   ```bash
   find starter/inbox -name "*.md" | sort
   ```
   ```
   starter/inbox/Comprar pilas linterna roja.md
   starter/inbox/Saturno anillos inclinación.md
   starter/inbox/Untitled.md
   starter/inbox/binoculares peso.md
   starter/inbox/link app mapa contaminacion.md
   ```
   Antes de tocar nada, abre cada una y escribe en un papel qué harás: **borrar**, **fundir** o **convertir**.

2. **Borrar.** **Comprar pilas linterna roja** es un recordatorio cumplido y **Untitled** está vacía (un `Ctrl+N` sin escribir nada). Clic derecho sobre cada una → **Delete**.

3. **Fundir.** **binoculares peso** amplía una nota que ya existe. Ábrela → paleta → **Note composer: Merge current file with another file** → **Binoculares 10x50**. Abre Binoculares 10x50 y convierte el texto fundido en una frase integrada con el resto (por ejemplo: "Pesan unos 900 g: sin apoyo, la imagen tiembla a los pocos minutos.").

4. **Convertir: Saturno.** **Saturno anillos inclinación** es una idea nueva del dominio.
   1. Renómbrala a `Saturno` (clic en el título) y muévela a `domain` (arrastrar en **Files**).
   2. Añade `type: object`, `status: draft` y el tag `topic/solar-system`.
   3. Reescríbela con tus palabras y al menos dos enlaces dentro de frases. Ejemplo:
      ```markdown
      Sus anillos se ven desde 30 aumentos: no basta con los [[Binoculares 10x50]], hace falta un telescopio pequeño.

      Cada unos 15 años los anillos quedan de canto y casi desaparecen; pasó en 2025. Como con las fases de la [[Luna]], lo que ves depende de la geometría, no del instrumento.
      ```
   4. Añádela a **Mapa del sistema solar** con una frase: `- [[Saturno]]: los anillos, desde 30 aumentos.`

5. **Convertir: Contaminación lumínica.** **link app mapa contaminacion** tiene un enlace externo y un dato útil. Renómbrala a `Contaminación lumínica`, muévela a `domain`, y:
   - Pasa la URL a una property `source_url` (tipo **Text**); el cuerpo explica el concepto, no guarda enlaces sueltos.
   - `type: concept`, `status: draft`, tag `topic/planning`.
   - Dos enlaces en frases (a **Luna** y a **Binoculares 10x50**, por ejemplo: no afecta a la Luna pero sí a los objetos débiles).
   - En **Mapa del equipo**, una sección `## Preparación` con `- [[Contaminación lumínica]]: cómo elegir el sitio.`

6. **El inbox está vacío.**
   ```bash
   find starter/inbox -name "*.md" | wc -l
   ```
   ```
   0
   ```

7. **Las notas convertidas cumplen las reglas.**
   ```bash
   vaultcheck require-props starter --keys type,status --folder domain
   for f in starter/domain/*.md; do n=$(basename "$f" .md); vaultcheck backlinks starter "$n" | grep -q "^maps/" || echo "sin mapa: $n"; done
   for n in Saturno "Contaminación lumínica"; do printf '%s: ' "$n"; vaultcheck links starter "$n" | grep -c "^domain/"; done
   ```
   ```
   todas las notas tienen type, status
   Saturno: 2
   Contaminación lumínica: 2
   ```
   (El segundo bucle no imprime nada: todas las notas están en un mapa.)

## Criterios de éxito

- [ ] `inbox/` no tiene notas (paso 6).
- [ ] Saturno y Contaminación lumínica tienen properties, dos enlaces y un MOC (paso 7).
- [ ] La URL está en `source_url`, no suelta en el texto.
- [ ] Puedes justificar la decisión que tomaste con cada una de las cinco capturas.

## Reto extra

Captura tres ideas reales de tu dominio con `Ctrl+N` (deben caer en `inbox/` por la configuración del vault) y procésalas al final del lab. ¿Cuánto tardaste por nota? Ese tiempo es el que te ahorra no organizarlas al capturar.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 03 — Notas atómicas con Note composer](../lab-03-notas-atomicas/README.md) | [Lab 05 — Adjuntos y limpieza](../lab-05-adjuntos-y-limpieza/README.md) → |

[↑ Semana 05](../../README.md)
