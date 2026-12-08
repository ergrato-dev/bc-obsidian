# Lab 02 — Depurar YAML roto

⏱ Duración estimada: ~90 min

## Objetivo

Encontrar y arreglar los errores de frontmatter más comunes: los que Obsidian rechaza y uno peor, el que parece correcto pero guarda otra cosa.

## Contexto

- Reglas de YAML en la [teoría 01](../../1-teoria/01-properties-y-yaml.md); tabla de errores en la [teoría 02](../../1-teoria/02-trabajar-con-properties.md).
- `starter/` está roto a propósito: cuatro notas tienen un error en el frontmatter. **Vega** está bien y sirve de modelo.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-04-properties_tags_y_busqueda/2-practicas/lab-02-yaml-roto
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-04-properties_tags_y_busqueda/2-practicas/lab-02-yaml-roto/starter`). Abre **Saturno**: en lugar de la tabla de properties ves un aviso de que las properties no son válidas (o el YAML en bruto). Abre **Vega**: tabla normal.

2. **Diagnóstico desde la terminal.**
   ```bash
   vaultcheck frontmatter starter
   ```
   ```
   Cúmulo doble.md: linea 3: while scanning a quoted scalar
   Marte.md: linea 4: while scanning for the next token
   Saturno.md: linea 3: while scanning a simple key
   ```
   Cada línea dice el archivo, la línea del archivo donde el lector de YAML se rindió y qué estaba leyendo. Arreglarás uno por uno.

3. **Falta un espacio.** Mira Saturno:
   ```bash
   sed -n 1,4p starter/Saturno.md
   ```
   ```
   ---
   type: concept
   status:draft
   ---
   ```
   `status:draft` no tiene espacio después de los dos puntos, así que YAML lo lee como una palabra suelta, no como `nombre: valor`. En Obsidian, muestra el YAML en bruto con **Settings → Editor → Properties in document → Source** (en los pasos siguientes, "Source") y escribe `status: draft`.

4. **Un tabulador.** Marte:
   ```bash
   sed -n 3,4p starter/Marte.md | cat -A | head -2
   ```
   ```
   tags:$
   ^I- topic/planets$
   ```
   `cat -A` muestra el tabulador como `^I`. YAML no admite tabuladores para sangrar. Bórralo y escribe dos espacios: `  - topic/planets`.

5. **Comillas sin cerrar.** Cúmulo doble:
   ```bash
   sed -n 3p "starter/Cúmulo doble.md"
   ```
   ```
   title: "Cúmulo doble: NGC 869 y 884
   ```
   El valor necesita comillas porque contiene `: `, pero falta la de cierre: YAML sigue leyendo hasta el final del archivo buscándola. Añade `"` al final de la línea.

6. Comprueba:
   ```bash
   vaultcheck frontmatter starter
   ```
   ```
   frontmatter valido en todas las notas
   ```
   Vuelve a dejar **Properties in document** en **Visible**: las cuatro notas muestran su tabla.

7. **El error silencioso.** Abre **Noche del 3 de marzo**. Las properties se ven, pero `instrument` no se comporta como enlace. Mira qué leyó YAML:
   ```bash
   vaultcheck prop starter "Noche del 3 de marzo" instrument
   ```
   ```
   [["Binoculares 10x50"]]
   ```
   Sin comillas, `[[Binoculares 10x50]]` es para YAML **una lista dentro de otra lista** con el texto `Binoculares 10x50`. No es un error de sintaxis, así que nadie avisa, pero el enlace no existe:
   ```bash
   vaultcheck backlinks starter "Binoculares 10x50"; echo "exit=$?"
   ```
   ```

   exit=1
   ```

8. Arréglalo: en Source, cambia la línea a `instrument: "[[Binoculares 10x50]]"`. Comprueba:
   ```bash
   vaultcheck prop starter "Noche del 3 de marzo" instrument
   vaultcheck backlinks starter "Binoculares 10x50"
   ```
   ```
   "[[Binoculares 10x50]]"
   Noche del 3 de marzo.md
   ```

9. **Provoca tú un error.** En **Vega**, cambia `created: 2026-12-07` por `created: 07/12/2026` y abre la nota en **Visible**. La fecha aparece marcada como valor no válido para el tipo **Date**: el YAML es correcto, pero el valor no encaja con el tipo. `vaultcheck frontmatter` no lo detecta (solo revisa la sintaxis). Vuelve a `2026-12-07`.

## Criterios de éxito

- [ ] `vaultcheck frontmatter starter` imprime `frontmatter valido en todas las notas` (paso 6).
- [ ] `instrument` de la observación es un enlace con backlink (paso 8).
- [ ] Puedes explicar por qué el error del paso 7 es más peligroso que los del paso 2.

## Reto extra

Escribe en una nota nueva un frontmatter con `time: 21:30` y comprueba con `vaultcheck prop` qué lee YAML. ¿Por qué conviene escribir `"21:30"` entre comillas?

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 01 — Properties y tipos](../lab-01-properties-y-tipos/README.md) | [Lab 03 — Tags jerárquicos](../lab-03-tags-jerarquicos/README.md) → |

[↑ Semana 04](../../README.md)
