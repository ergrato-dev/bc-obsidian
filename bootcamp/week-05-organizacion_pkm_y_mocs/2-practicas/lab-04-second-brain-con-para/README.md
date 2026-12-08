# Lab 04 — Second Brain con PARA

⏱ Duración estimada: ~90 min

## Objetivo

Recorrer el ciclo CODE en un vault organizado con PARA. Vacías el inbox y mandas cada captura a un proyecto, a un área o a un recurso, o la borras. Después destilas una nota larga en capas y archivas un proyecto terminado.

## Contexto

- CODE y PARA en la [teoría 04](../../1-teoria/04-second-brain-code-y-para.md); capturar y procesar en la [teoría 05](../../1-teoria/05-inbox-y-adjuntos.md).
- `starter/` es un vault personal, no de un dominio. Tiene `projects/`, `areas/` y `resources/`, cada proyecto y cada área en su propia carpeta, y cinco capturas en `inbox/`. La carpeta `archive/` la creas tú.
- La pregunta para decidir dónde va cada captura: **¿cuándo la voy a usar?** Si es en un proyecto activo, va a `projects/`. Si sirve para algo que mantienes sin fecha de fin, va a `areas/`. Si es un tema que te interesa, va a `resources/`. Si no la vas a usar, se borra.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-05-organizacion_pkm_y_mocs/2-practicas/lab-04-second-brain-con-para
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian, haz clic en el icono de vault abajo a la izquierda y elige **Manage vaults…** → **Open folder as vault** → la carpeta `starter` de este lab (`bootcamp/week-05-organizacion_pkm_y_mocs/2-practicas/lab-04-second-brain-con-para/starter`). Después lista el inbox:
   ```bash
   find starter/inbox -name "*.md" | sort
   ```
   ```
   starter/inbox/Saturno anillos inclinación.md
   starter/inbox/Untitled.md
   starter/inbox/binoculares peso.md
   starter/inbox/colimar cada 3 meses.md
   starter/inbox/silla plegable y termo.md
   ```
   Esta es la **C** de CODE (*Capture*): las cinco se escribieron deprisa y sin decidir dónde iban. Antes de tocar nada, abre cada una y apunta en un papel su destino: borrar, fundir, `projects`, `areas` o `resources`.

2. **Borrar.** **Untitled** está vacía: es un `Ctrl+N` (`Cmd+N` en macOS) en el que no llegaste a escribir nada. Haz clic derecho sobre ella → **Delete**.

3. **Fundir.** **binoculares peso** amplía un recurso que ya existe. Ábrela, abre la paleta (`Ctrl+P`, `Cmd+P` en macOS) y elige **Note composer: Merge current file with another file** → **Binoculares 10x50**. Después abre Binoculares 10x50 y convierte el texto que se ha fundido en una frase, por ejemplo: "Pesan unos 900 g: sin apoyo, la imagen tiembla a los pocos minutos."

4. **Organizar en PARA** (la **O** de CODE). Para mover una nota, haz clic derecho sobre ella en **Files** → **Move file to...** y elige la carpeta. Para renombrarla, haz clic en su título.
   1. **silla plegable y termo** sirve para un proyecto activo. Renómbrala a `Material para Perseidas`, muévela a `projects/Noche de Perseidas` y pásala a limpio (lista: silla reclinable, termo, manta y linterna roja). En **Noche de Perseidas**, añade la tarea:
      ```markdown
      - [ ] Preparar el [[Material para Perseidas]]
      ```
   2. **colimar cada 3 meses** es mantenimiento sin fecha de fin: pertenece al área del telescopio. Renómbrala a `Colimar el reflector`, muévela a `areas/Telescopio` y añade esta línea al final de **Telescopio**:
      ```markdown
      - [[Colimar el reflector]] cada 3 meses.
      ```
   3. **Saturno anillos inclinación** no sirve para ningún proyecto ni área: es un tema de interés. Renómbrala a `Saturno` y muévela a `resources`. Añade `type: object` y `status: draft`, y reescríbela con tus palabras y con dos enlaces:
      ```markdown
      Sus anillos se ven desde 30 aumentos: no basta con los [[Binoculares 10x50]], hace falta un telescopio pequeño. Como con las fases de la [[Luna]], lo que ves depende de la geometría.
      ```
      Añade `- [[Saturno]]` en la sección **Recursos** de **Home**.

5. **El inbox está vacío.**
   ```bash
   find starter/inbox -name "*.md" | wc -l
   ```
   ```
   0
   ```

6. **Destilar en capas** (la **D** de CODE). Abre **Luna**: cuatro párrafos que nadie relee enteros. No vas a reescribirla. Le vas a añadir capas para que la próxima vez se lea en diez segundos.
   1. **Capa 2, negrita.** Selecciona las dos frases que responden a "¿cuándo observo?" y pulsa `Ctrl+B` (`Cmd+B` en macOS). Son "el mejor momento para observar relieve no es la luna llena, sino los días cercanos a los cuartos" y "su luz borra las estrellas débiles".
   2. **Capa 3, resaltado.** Dentro de lo que pusiste en negrita, selecciona solo "los días cercanos a los cuartos", abre la paleta y elige **Toggle highlight**. Obsidian la rodea con `==` y la muestra resaltada.
   3. **Capa 4, resumen.** Justo debajo del título `# Luna`, escribe un callout con el resumen en tus palabras:
      ```markdown
      > [!summary] Resumen
      > Para ver relieve, observa cerca de los cuartos; para cielo profundo, cerca de la luna nueva.
      ```
   Comprueba las tres capas: líneas con negrita, el resaltado y el callout:
   ```bash
   grep -c '\*\*' starter/resources/Luna.md
   grep -o '==[^=]*==' starter/resources/Luna.md
   grep -c '\[!summary\]' starter/resources/Luna.md
   ```
   ```
   2
   ==los días cercanos a los cuartos==
   1
   ```

7. **Archivar.** El eclipse ya pasó: ese proyecto está terminado. Su resultado (las fotos) era la **E** de CODE (*Express*), algo que hiciste con lo que habías reunido. En **Files**, haz clic en el icono **New folder** de la barra superior y llama a la carpeta `archive`. Después arrastra la carpeta `Eclipse lunar de marzo`, entera, sobre `archive`. Archivar no es borrar: las notas siguen enlazadas y apareciendo en la búsqueda, pero ya no ocupan sitio en `projects/`.

8. **El vault queda en PARA y sin enlaces rotos.**
   ```bash
   find starter -name "*.md" | sort
   vaultcheck broken-links starter
   vaultcheck orphans starter
   ```
   ```
   starter/Home.md
   starter/archive/Eclipse lunar de marzo/Eclipse lunar de marzo.md
   starter/archive/Eclipse lunar de marzo/Fotos del eclipse.md
   starter/areas/Telescopio/Colimar el reflector.md
   starter/areas/Telescopio/Telescopio.md
   starter/projects/Noche de Perseidas/Material para Perseidas.md
   starter/projects/Noche de Perseidas/Noche de Perseidas.md
   starter/resources/Binoculares 10x50.md
   starter/resources/Luna.md
   starter/resources/Saturno.md
   sin enlaces rotos
   sin notas huerfanas
   ```
   **Home** sigue enlazando a **Eclipse lunar de marzo** aunque ahora esté en `archive/`: Obsidian resuelve el enlace por el nombre de la nota, no por su carpeta.

## Criterios de éxito

- [ ] `inbox/` no tiene notas (paso 5).
- [ ] Cada captura está en la carpeta PARA que le corresponde y la puedes justificar con la pregunta "¿cuándo la voy a usar?" (paso 4).
- [ ] **Luna** tiene sus tres capas: negrita, resaltado y resumen (paso 6).
- [ ] El proyecto terminado está en `archive/` y el vault no tiene enlaces rotos ni notas huérfanas (paso 8).

## Reto extra

Piensa en tu `knowledge-vault`. Casi todas sus notas acabarían en `resources/`. ¿Qué te daría PARA ahí, y qué perderías frente a `domain/` con MOCs? Escribe tu respuesta en tres líneas: es la pregunta 6 de la rúbrica.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 03 — Notas atómicas con Note composer](../lab-03-notas-atomicas/README.md) | [Lab 05 — Adjuntos y limpieza](../lab-05-adjuntos-y-limpieza/README.md) → |

[↑ Semana 05](../../README.md)
