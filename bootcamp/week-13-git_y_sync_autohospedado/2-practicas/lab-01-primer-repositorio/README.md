# Lab 01 — Tu primer repositorio

⏱ Duración estimada: ~90 min

## Objetivo

Convertir un vault en un repositorio git: escribir su `.gitignore`, hacer los primeros commits, leer un `git diff` y recuperar una nota borrada por error. Comprobarás en disco qué guarda git y qué se deja fuera.

## Contexto

- Qué es un commit, las tres zonas y qué va a git: [teoría 01](../../1-teoria/01-git-para-un-vault.md).
- `starter/` es el vault de astronomía de la semana 12 sin snippets, sin plugins y **sin `.gitignore`**: lo escribes tú.
- Trabajas sobre una **copia** llamada `trabajo/` (git la ignora en el repositorio del bootcamp). Así el `.git` de tu práctica no se mezcla con el del curso.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-13-git_y_sync_autohospedado/2-practicas/lab-01-primer-repositorio
   ```

1. Haz la copia de trabajo:
   ```bash
   cp -a starter trabajo
   ```
   (sin salida)

   En Obsidian: **Manage vaults…** → **Open folder as vault** → la carpeta `trabajo` de este lab (`bootcamp/week-13-git_y_sync_autohospedado/2-practicas/lab-01-primer-repositorio/trabajo`). Abre la nota **Saturno**. Obsidian acaba de crear un archivo nuevo; míralo:
   ```bash
   ls trabajo/.obsidian
   ```
   Algo como:
   ```text
   app.json  appearance.json  workspace.json
   ```
   `workspace.json` guarda dónde tienes cada panel. Cambia cada vez que mueves uno: no quieres un commit por eso.

2. Convierte la carpeta en repositorio:
   ```bash
   cd trabajo
   git init -b main
   ```
   Salida:
   ```text
   Initialized empty Git repository in /bc-obsidian/bootcamp/week-13-git_y_sync_autohospedado/2-practicas/lab-01-primer-repositorio/trabajo/.git/
   ```
   Ya existe la carpeta oculta `.git/` con la historia (por ahora vacía). Pregunta qué ve git:
   ```bash
   git status --short
   ```
   Salida:
   ```text
   ?? .obsidian/
   ?? Home.md
   ?? attachments/
   ?? domain/
   ?? inbox/
   ?? maps/
   ```
   `??` significa «archivo que git no conoce». Git muestra las carpetas enteras para no llenar la pantalla.

3. Haz el primer commit **solo con Home.md** y mira qué falla:
   ```bash
   git add Home.md
   git commit -m "chore: vault inicial"
   ```
   Salida:
   ```text
   Author identity unknown

   *** Please tell me who you are.
   (…)
   fatal: unable to auto-detect email address (got 'alumno@bc-obsidian-lab.(none)')
   ```
   Git pone nombre y correo en cada commit. Dile quién eres **solo para este repositorio** (puedes inventar ambos: el laboratorio es desechable):
   ```bash
   git config user.name "Ana Prueba"
   git config user.email "ana@example.com"
   git commit -m "chore: vault inicial"
   ```
   Algo como (cambia la huella):
   ```text
   [main (root-commit) 2194e29] chore: vault inicial
    1 file changed, 8 insertions(+)
    create mode 100644 Home.md
   ```
   Comprueba el historial:
   ```bash
   git log --oneline
   ```
   Algo como:
   ```text
   2194e29 chore: vault inicial
   ```

4. **Escribe el `.gitignore`.** Con tu editor de código crea `trabajo/.gitignore` (en la raíz del vault) con este contenido:
   ```text
   # Estado de las ventanas de Obsidian: cambia cada vez que mueves un panel.
   .obsidian/workspace.json
   .obsidian/workspace-mobile.json
   # Papelera local de Obsidian (Settings → Files and links → Deleted files).
   .trash/
   .DS_Store
   ```
   Comprueba que git ya ignora `workspace.json` y **por qué regla**:
   ```bash
   git check-ignore -v .obsidian/workspace.json
   ```
   Salida:
   ```text
   .gitignore:2:.obsidian/workspace.json	.obsidian/workspace.json
   ```
   Lee la salida de izquierda a derecha: archivo de reglas, número de línea, la regla y el archivo. Si no imprime nada, `workspace.json` no estaba creado (paso 1) o la regla tiene una errata.

5. Añade todo lo demás y mira lo que entra:
   ```bash
   git add -A
   git ls-files
   ```
   Salida:
   ```text
   .gitignore
   .obsidian/app.json
   .obsidian/appearance.json
   Home.md
   attachments/.gitkeep
   domain/Binoculares 10x50.md
   domain/Filtro lunar.md
   domain/Luna.md
   "domain/Pl\303\251yades.md"
   domain/Saturno.md
   domain/Telescopio refractor.md
   inbox/.gitkeep
   maps/Mapa del cielo.md
   ```
   Dos cosas. **`workspace.json` no está**: el `.gitignore` funciona. Y **`Pléyades` sale como `"domain/Pl\303\251yades.md"`**: git escribe los caracteres no ASCII en octal. El archivo está bien; arregla la salida:
   ```bash
   git config core.quotepath false
   git ls-files domain
   ```
   Salida:
   ```text
   domain/Binoculares 10x50.md
   domain/Filtro lunar.md
   domain/Luna.md
   domain/Pléyades.md
   domain/Saturno.md
   domain/Telescopio refractor.md
   ```
   Haz el segundo commit:
   ```bash
   git commit -m "chore: añade notas y configuración del vault"
   git log --oneline
   ```
   Algo como:
   ```text
   e1ed77e chore: añade notas y configuración del vault
   2194e29 chore: vault inicial
   ```

6. **Lee un diff.** En Obsidian abre **Home** y añade al final una línea nueva: `- Nota nueva`. Pregunta qué cambió:
   ```bash
   git diff
   ```
   Salida:
   ```text
   diff --git a/Home.md b/Home.md
   index b4ec168..0ae18a4 100644
   --- a/Home.md
   +++ b/Home.md
   @@ -6,3 +6,4 @@ Punto de entrada. El mapa de todo está en [[Mapa del cielo]].
    
    - `domain/`: objetos del cielo e instrumentos, una nota por cosa.
    - `maps/`: el mapa que las reúne.
   +- Nota nueva
   ```
   La línea con `+` es lo añadido (con `-` sería lo quitado). Las huellas de `index` cambian en tu equipo. Commitea solo ese archivo, que ya conoce git:
   ```bash
   git commit -am "docs: añade una línea a Home"
   ```
   (`-a` prepara todos los archivos que git ya sigue; no añade archivos nuevos.)

7. **El susto que git cura.** Borra una nota como si te hubieras equivocado, desde la terminal:
   ```bash
   rm domain/Luna.md
   git status --short
   ```
   Salida:
   ```text
    D domain/Luna.md
   ```
   Mira en Obsidian: la nota ya no está. Recupérala:
   ```bash
   git restore domain/Luna.md
   git status --short
   ```
   Salida de la segunda orden: (sin salida). La nota vuelve, tal como estaba en el último commit. Compruébalo en Obsidian.

8. **Historia de un archivo y de un commit:**
   ```bash
   git log --oneline -- Home.md
   git show --stat HEAD
   ```
   Algo como:
   ```text
   7a4f1bb docs: añade una línea a Home
   2194e29 chore: vault inicial
   commit 7a4f1bb9f488149e917b7a957d4a7dea9c12098e
   Author: Ana Prueba <ana@example.com>
   Date:   Tue Dec 8 08:35:39 2026 +0000

       docs: añade una línea a Home

    Home.md | 1 +
    1 file changed, 1 insertion(+)
   ```

9. **Para pensar:** haz una nota nueva en Obsidian (`inbox/Prueba.md`) y no la commitees. Cierra Obsidian y ejecuta `git status --short`. ¿Qué pasaría con esa nota si borraras la carpeta `trabajo` ahora? Respóndelo antes de seguir: es la última idea de la [teoría 01](../../1-teoria/01-git-para-un-vault.md).

## Criterios de éxito

- [ ] `git log --oneline` muestra al menos 3 commits, todos con mensaje `tipo: texto` (pasos 3, 5 y 6).
- [ ] `git check-ignore -v .obsidian/workspace.json` nombra la regla de tu `.gitignore` (paso 4).
- [ ] `git ls-files` no lista `workspace.json` y `git status --short` no imprime nada (paso 7).
- [ ] Recuperaste `domain/Luna.md` sin copiarla de ningún sitio (paso 7).
- [ ] Sabes explicar por qué la nota sin commit del paso 9 se perdería y las otras no.

## Reto extra

Cambia `Magnitud` de `Saturno` en Obsidian y commitea. Luego usa `git log -p -- domain/Saturno.md` para ver el cambio y `git restore --source=HEAD~1 -- domain/Saturno.md` para traer la versión anterior sin deshacer el commit. ¿Qué dice `git status --short` después y por qué?

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Índice de labs](../README.md) | [Lab 02 — Ramas, fusiones y deshacer](../lab-02-ramas-y-merge/README.md) → |

[↑ Semana 13](../../README.md)
