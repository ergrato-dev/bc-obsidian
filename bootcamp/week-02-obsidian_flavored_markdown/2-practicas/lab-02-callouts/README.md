# Lab 02 — Callouts

⏱ Duración estimada: ~90 min

## Objetivo

Convertir párrafos marcados a mano en callouts de distintos tipos, plegables y anidados, y comprobar su sintaxis en el archivo.

## Contexto

- Sintaxis y tipos en la [teoría 02](../../1-teoria/02-callouts.md).
- `starter/Guía del observador.md` marca cada tipo de bloque con una etiqueta en mayúsculas (`ADVERTENCIA:`, `CONSEJO:`…). Al terminar no quedará ninguna.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-02-obsidian_flavored_markdown/2-practicas/lab-02-callouts
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-02-obsidian_flavored_markdown/2-practicas/lab-02-callouts/starter`). Abre **Guía del observador**. Cuenta las etiquetas que vas a convertir:
   ```bash
   grep -cE "^[A-Z]+:" "starter/Guía del observador.md"
   ```
   ```
   6
   ```

2. **Callout escrito a mano.** Reemplaza el párrafo `ADVERTENCIA: ...` por:
   ```markdown
   > [!warning] Nunca mires al Sol
   > Ni con binoculares ni con telescopio sin un filtro solar certificado. El daño en la retina es inmediato y permanente.
   ```
   En Live Preview el callout aparece amarillo con un triángulo. Haz clic dentro: se ve el texto con `>`.

3. **Callout con el comando.** Selecciona el párrafo `CONSEJO: ...` entero, borra la palabra `CONSEJO: `, vuelve a seleccionar el párrafo y ejecuta en la paleta (`Ctrl+P`) **Insert callout**. Obsidian lo envuelve en un callout de tipo `note` (según la versión lo escribe `note` o `NOTE`). Cambia ese tipo por `tip` y añade el título `Adapta la vista`:
   ```bash
   grep -n "\[!tip\]" "starter/Guía del observador.md"
   ```
   ```
   12:> [!tip] Adapta la vista
   ```

4. **Callout sin título.** Convierte `RESUMEN: ...` en un callout `abstract` sin título:
   ```markdown
   > [!abstract]
   > Esta guía reúne las reglas básicas para una primera noche de observación con binoculares.
   ```
   El título que muestra Obsidian es **Abstract**: el nombre del tipo.

5. **Plegable y anidado.** Une `PREGUNTA` y `RESPUESTA` en un callout `question` con la respuesta dentro de un `success` **plegado**:
   ```markdown
   > [!question] ¿Por qué las estrellas titilan y los planetas no?
   > > [!success]- Respuesta
   > > Las estrellas son puntos de luz y la turbulencia del aire las desvía; los planetas son pequeños discos y el efecto se promedia.
   ```
   En Live Preview, la respuesta aparece cerrada: haz clic en **Respuesta** para abrirla. Cierra y abre la nota: vuelve a aparecer plegada, porque el `-` está en el archivo.

6. **Ejemplo.** Convierte `EJEMPLO: ...` en un callout `example` con el título `Registro de una noche` y el registro como lista:
   ```markdown
   > [!example] Registro de una noche
   > - Objeto: Luna
   > - Hora: 21:30
   > - Instrumento: binoculares 10x50
   > - Notas: cielo despejado, cráter Tycho visible
   ```

7. **Tipo inventado.** Añade al final de la nota:
   ```markdown

   > [!observacion] Mi primera noche
   > Pendiente de escribir.
   ```
   Se muestra con el estilo de `note`: el tipo no existe, pero el contenido no se pierde.

8. Comprueba que no queda ninguna etiqueta y cuenta los callouts:
   ```bash
   grep -cE "^[A-Z]+:" "starter/Guía del observador.md"
   grep -oE "^(> )*> \[![a-z]+\][+-]?" "starter/Guía del observador.md"
   ```
   ```
   0
   > [!abstract]
   > [!warning]
   > [!tip]
   > [!question]
   > > [!success]-
   > [!example]
   > [!observacion]
   ```
   El primer comando imprime `0` y sale con código 1 (`grep` no encontró nada): es lo esperado.

## Criterios de éxito

- [ ] No quedan etiquetas en mayúsculas (paso 8).
- [ ] La nota tiene 7 callouts de 7 tipos distintos, uno anidado y plegado (paso 8).
- [ ] Puedes explicar qué pasa con un callout de tipo desconocido (paso 7).

## Reto extra

Abre `starter/Guía del observador.md` en un visor de Markdown que no sea Obsidian (la vista previa de GitHub o de VS Code). ¿Cuáles de tus callouts reconoce?

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 01 — Formato básico y tablas](../lab-01-formato-basico-y-tablas/README.md) | [Lab 03 — Embeds y adjuntos](../lab-03-embeds-y-adjuntos/README.md) → |

[↑ Semana 02](../../README.md)
