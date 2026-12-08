# Lab 05 — Adjuntos y limpieza

⏱ Duración estimada: ~90 min

## Objetivo

Reunir los adjuntos dispersos en `attachments/`, darles nombres descriptivos sin romper los embeds y borrar los que ninguna nota usa.

## Contexto

- Adjuntos en la [teoría 05](../../1-teoria/05-inbox-y-adjuntos.md).
- `starter/` tiene imágenes y un PDF repartidos por la raíz, `domain/` e `inbox/`, con nombres automáticos (`Pasted image ...`, `IMG_4471`). Dos no los usa ninguna nota.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-05-organizacion_pkm_y_mocs/2-practicas/lab-05-adjuntos-y-limpieza
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-05-organizacion_pkm_y_mocs/2-practicas/lab-05-adjuntos-y-limpieza/starter`). Lista los adjuntos:
   ```bash
   find starter -type f \( -name "*.png" -o -name "*.pdf" \) | sort
   ```
   ```
   starter/Pasted image 20261015190012.png
   starter/Pasted image 20261101203344.png
   starter/domain/carta.pdf
   starter/inbox/IMG_4471.png
   starter/inbox/IMG_4480.png
   ```
   Por el nombre no sabes qué es cada uno.

2. **Configurar la carpeta.** **Settings → Files and links → Default location for new attachments → In the folder specified below** → **Attachment folder path**: `attachments`. Crea la carpeta en **Files** (clic derecho → **New folder** → `attachments`).

3. **Mover desde Obsidian.** En **Files**, arrastra los cinco archivos a `attachments` (selección múltiple con `Ctrl+clic`). Borra la carpeta `inbox`, que queda vacía.

4. **Encontrar los que sobran.** Desde dentro del vault:
   ```bash
   cd starter
   for f in attachments/*; do grep -rqF "$(basename "$f")" --include=*.md . || echo "sin uso: $f"; done
   ```
   ```
   sin uso: attachments/IMG_4480.png
   sin uso: attachments/Pasted image 20261015190012.png
   ```
   Para cada adjunto, busca su nombre en todas las notas; si no aparece en ninguna, lo imprime. Ábrelos en Obsidian para confirmar que no los necesitas y bórralos (clic derecho → **Delete**). Vuelve a ejecutar el bucle: no imprime nada.

5. **Nombres descriptivos.** Clic derecho sobre cada adjunto → **Rename...**:

   | Antes | Después |
   |---|---|
   | `Pasted image 20261101203344.png` | `luna-cuarto-creciente` |
   | `IMG_4471.png` | `jupiter-lunas-galileanas` |
   | `carta.pdf` | `carta-celeste-noviembre` |

   (Obsidian conserva la extensión.) Minúsculas, guiones y sin tildes: el nombre funciona en cualquier sistema y en una URL (semana 14).

6. **Los embeds se actualizaron.**
   ```bash
   grep -rhF "![[" --include=*.md . | sort
   ```
   ```
   ![[carta-celeste-noviembre.pdf#page=1]]
   ![[jupiter-lunas-galileanas.png]]
   ![[luna-cuarto-creciente.png]]
   ```
   El `#page=1` del PDF se conservó.

7. **Comprobación final.**
   ```bash
   ls -1 attachments
   find . -type f \( -name "*.png" -o -name "*.pdf" \) -not -path "./attachments/*" | wc -l
   cd ..
   vaultcheck broken-links starter
   ```
   ```
   carta-celeste-noviembre.pdf
   jupiter-lunas-galileanas.png
   luna-cuarto-creciente.png
   0
   sin enlaces rotos
   ```

8. **La próxima imagen.** Abre **Luna** y pega una imagen cualquiera desde el portapapeles (`Ctrl+V`). Comprueba que cae en `attachments/`:
   ```bash
   ls -1 starter/attachments | grep -c "^Pasted image"
   ```
   ```
   1
   ```
   Renómbrala de inmediato o bórrala. Un adjunto con nombre automático es deuda.

## Criterios de éxito

- [ ] Todos los adjuntos están en `attachments/` con nombre descriptivo (paso 7).
- [ ] No queda ningún adjunto sin uso (paso 4).
- [ ] `vaultcheck broken-links starter` imprime `sin enlaces rotos` (paso 7).

## Reto extra

Mira el tamaño de los adjuntos con `du -h starter/attachments/*`. ¿Qué pasaría con el tamaño del repositorio si cada semana añadieras diez fotos de 4 MB y lo versionaras con Git (semana 13)?

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 04 — Second Brain con PARA](../lab-04-second-brain-con-para/README.md) | [Proyecto — Vault organizado con MOCs](../../3-proyecto/README.md) → |

[↑ Semana 05](../../README.md)
