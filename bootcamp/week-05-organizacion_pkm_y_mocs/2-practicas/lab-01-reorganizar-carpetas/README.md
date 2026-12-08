# Lab 01 — Reorganizar carpetas sin romper enlaces

⏱ Duración estimada: ~90 min

## Objetivo

Pasar de carpetas por tema a la estructura de `knowledge-vault` (`inbox/`, `domain/`, `attachments/`) moviendo desde Obsidian, y comprobar qué se rompe si mueves desde la terminal.

## Contexto

- Carpetas frente a tags y enlaces en la [teoría 01](../../1-teoria/01-carpetas-tags-y-enlaces.md); adjuntos en la [teoría 04](../../1-teoria/04-inbox-y-adjuntos.md).
- `starter/` tiene carpetas por tema (`planetas/`, `luna/`, `técnicas/`, `instrumentos/`), enlaces escritos con ruta, una idea suelta en la raíz y una imagen pegada con nombre automático.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-05-organizacion_pkm_y_mocs/2-practicas/lab-01-reorganizar-carpetas
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-05-organizacion_pkm_y_mocs/2-practicas/lab-01-reorganizar-carpetas/starter`). Mira el panel **Files**: cuatro carpetas temáticas. ¿Dónde pondrías una nota nueva sobre **fotografiar Saturno**? ¿En `planetas/` o en `técnicas/`? Esa duda es el problema de las carpetas por tema.

2. **Lo que pasa si mueves desde la terminal.** Haz una copia del vault y mueve una nota con `mv`:
   ```bash
   cp -a starter /tmp/prueba
   mkdir /tmp/prueba/domain
   mv /tmp/prueba/planetas/Saturno.md /tmp/prueba/domain/
   vaultcheck broken-links /tmp/prueba
   ```
   ```
   Home.md -> planetas/Saturno
   ```
   El enlace de Home tenía la ruta `planetas/Saturno`, que ya no existe. Obsidian no se enteró del movimiento. Borra la copia:
   ```bash
   rm -rf /tmp/prueba
   ```
   (sin salida)

3. **Crear la estructura.** En **Files**, clic derecho sobre el espacio vacío → **New folder**: crea `domain`, `inbox` y `attachments`.

4. **Mover desde Obsidian.** Abre `planetas/`, selecciona **Júpiter** y **Saturno** (`Ctrl+clic` / `Cmd+clic`) y arrástralas a `domain`. Haz lo mismo con las notas de `luna/`, `técnicas/` e `instrumentos/`. Comprueba a dónde apunta Home ahora:
   ```bash
   vaultcheck links starter Home
   ```
   ```
   domain/Júpiter.md
   domain/Saturno.md
   domain/Luna.md
   domain/Fotografía lunar.md
   domain/Binoculares 10x50.md
   ```
   Obsidian reescribió los enlaces. Míralos:
   ```bash
   grep -o "\[\[[^]]*\]\]" starter/Home.md
   ```
   Algo como `[[Júpiter]]` o `[[domain/Júpiter|Júpiter]]`: depende de la versión, pero ya no queda ningún `planetas/`.

5. **La idea suelta va al inbox.** Arrastra **Idea suelta** a `inbox`. Es una captura sin procesar: la procesarás en el lab 04.

6. **Borrar las carpetas vacías.** Clic derecho sobre `planetas` → **Delete**. Repite con `luna`, `técnicas` e `instrumentos`.

7. **Adjuntos.** **Settings → Files and links → Default location for new attachments → In the folder specified below**, y en **Attachment folder path** escribe `attachments`.
   ```bash
   jq -r .attachmentFolderPath starter/.obsidian/app.json
   ```
   ```
   attachments
   ```
   Arrastra **Pasted image 20261130.png** a `attachments`. Después, clic derecho → **Rename...** → `luna-llena-con-telefono`. Abre **Luna**: la imagen sigue viéndose, porque Obsidian actualizó el embed.
   ```bash
   grep -F "![[" starter/domain/Luna.md
   ```
   ```
   ![[luna-llena-con-telefono.png]]
   ```

8. **Comprobación final.**
   ```bash
   vaultcheck broken-links starter
   find starter -type f -not -path "*/.obsidian/*" | sort
   ```
   ```
   sin enlaces rotos
   starter/Home.md
   starter/attachments/luna-llena-con-telefono.png
   starter/domain/Binoculares 10x50.md
   starter/domain/Fotografía lunar.md
   starter/domain/Júpiter.md
   starter/domain/Luna.md
   starter/domain/Saturno.md
   starter/domain/Tycho.md
   starter/inbox/Idea suelta.md
   ```

## Criterios de éxito

- [ ] No quedan carpetas temáticas: solo `domain/`, `inbox/` y `attachments/` (paso 8).
- [ ] `vaultcheck broken-links starter` imprime `sin enlaces rotos` (paso 8).
- [ ] La imagen tiene nombre descriptivo y sigue incrustada en Luna (paso 7).
- [ ] Puedes explicar por qué el paso 2 rompió un enlace y el paso 4 no.

## Reto extra

Crea en `domain/` una nota **Fotografiar Saturno** con un enlace a **Saturno** y otro a **Fotografía lunar**. ¿Tuviste que decidir una carpeta? ¿Cómo la encontrarías dentro de un año? (Pista: teoría 01, "Encontrar sin carpetas".)

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Índice de labs](../README.md) | [Lab 02 — Crear un MOC](../lab-02-crear-un-moc/README.md) → |

[↑ Semana 05](../../README.md)
