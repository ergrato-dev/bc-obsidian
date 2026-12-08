# Lab 02 — Ramas, fusiones y deshacer

⏱ Duración estimada: ~90 min

## Objetivo

Probar una reorganización en una rama sin tocar `main`, fusionarla de las dos formas (avance rápido y fusión con commit), marcar una versión con una etiqueta y deshacer cambios con `restore` y `revert`. Verás cómo cambia el vault que enseña Obsidian al cambiar de rama.

## Contexto

- Ramas, fusiones y deshacer: [teoría 02](../../1-teoria/02-ramas-remotos-y-conflictos.md).
- `starter/` es el vault del lab 01 terminado: tiene `.gitignore`, pero no es todavía un repositorio.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio (`docker compose run --rm lab`) y, dentro:
   ```bash
   cd bootcamp/week-13-git_y_sync_autohospedado/2-practicas/lab-02-ramas-y-merge
   ```

1. Prepara el repositorio (lo hiciste a mano en el lab 01; aquí va de una vez):
   ```bash
   cp -a starter trabajo
   cd trabajo
   git init -b main
   git config user.name "Ana Prueba"
   git config user.email "ana@example.com"
   git config core.quotepath false
   git add -A
   git commit -m "chore: vault inicial"
   ```
   (sin salida)

   En Obsidian: **Manage vaults…** → **Open folder as vault** → la carpeta `trabajo` de este lab. Déjalo abierto todo el lab: verás cambiar el vault.

2. **Una rama para un experimento.** Crea la rama y cámbiate a ella:
   ```bash
   git switch -c experimento/jupiter
   ```
   Salida:
   ```text
   Switched to a new branch 'experimento/jupiter'
   ```
   Con tu editor de código crea `domain/Júpiter.md` (o, en Obsidian, una nota nueva y muévela a `domain/`) con este texto:
   ```markdown
   ---
   type: object
   status: seedling
   created: 2026-12-08
   tags:
     - type/object
     - topic/solar-system
   ---
   # Júpiter

   Planeta gigante. Con [[Binoculares 10x50]] se ven cuatro de sus lunas.
   ```
   Commitea:
   ```bash
   git add domain/Júpiter.md
   git commit -m "feat: añade la nota de Júpiter"
   ls domain
   ```
   Algo como:
   ```text
   [experimento/jupiter 9fc9be5] feat: añade la nota de Júpiter
    1 file changed, 11 insertions(+)
    create mode 100644 domain/Júpiter.md
   Binoculares 10x50.md
   Filtro lunar.md
   Júpiter.md
   Luna.md
   Pléyades.md
   Saturno.md
   Telescopio refractor.md
   ```

3. **Vuelve a main y mira Obsidian.**
   ```bash
   git switch main
   ls domain
   ```
   Salida de `ls`: la misma lista **sin `Júpiter.md`**. Mira el panel de archivos de Obsidian: la nota ha desaparecido. No se ha borrado: está en la rama. Cambiar de rama cambia los archivos de tu carpeta.

4. **Fusión de avance rápido.** `main` no se movió desde que saliste de ella:
   ```bash
   git merge experimento/jupiter
   ```
   Algo como:
   ```text
   Updating 6770203..9fc9be5
   Fast-forward
    domain/Júpiter.md | 11 +++++++++++
    1 file changed, 11 insertions(+)
    create mode 100644 domain/Júpiter.md
   ```
   `Fast-forward`: git solo movió `main` al commit de la rama. Júpiter vuelve a aparecer en Obsidian. Enlázala desde el mapa y commitea:
   ```bash
   echo "- [[Júpiter]]" >> "maps/Mapa del cielo.md"
   git commit -am "docs: enlaza Júpiter desde el mapa"
   ```

5. **Dos ramas que avanzan a la vez.** Crea una rama para tocar `Home`:
   ```bash
   git switch -c experimento/home
   ```
   En Obsidian cambia en **Home** la segunda línea a `Punto de entrada. El mapa de todo está en [[Mapa del cielo]]. Última revisión: diciembre de 2026.` y commitea:
   ```bash
   git commit -am "docs: fecha de revisión en Home"
   ```
   Vuelve a `main` y cambia **otro** archivo, el mapa, añadiendo al final una línea (`- [[Luna]] primero si es luna llena`):
   ```bash
   git switch main
   git commit -am "docs: nota sobre la Luna en el mapa"
   ```
   Ahora las dos ramas tienen commits que la otra no tiene. Fusiona:
   ```bash
   git merge --no-edit experimento/home
   ```
   Salida:
   ```text
   Merge made by the 'ort' strategy.
    Home.md | 2 +-
    1 file changed, 1 insertion(+), 1 deletion(-)
   ```
   Esta vez git creó un **commit de fusión**, porque las dos ramas avanzaron. Dibuja la historia:
   ```bash
   git log --oneline --graph
   ```
   Algo como (cambian las huellas):
   ```text
   *   01daa82 Merge branch 'experimento/home'
   |\  
   | * c249063 docs: fecha de revisión en Home
   * | b375e87 docs: nota sobre la Luna en el mapa
   |/  
   * c5da2c6 docs: enlaza Júpiter desde el mapa
   * 9fc9be5 feat: añade la nota de Júpiter
   * 6770203 chore: vault inicial
   ```
   Es el dibujo de la [teoría 02](../../1-teoria/02-ramas-remotos-y-conflictos.md). Cada rama tocó un archivo distinto, y por eso git no preguntó nada.

6. **Limpia y marca una versión.**
   ```bash
   git branch -d experimento/jupiter experimento/home
   git tag -a v0.1 -m "Primera versión estable del vault"
   git tag
   ```
   Salida de la última orden:
   ```text
   v0.1
   ```
   `-d` solo borra ramas ya fusionadas: si no lo estuvieran, git se negaría y no perderías trabajo.

7. **Deshacer con historia.** La línea sobre la Luna fue una mala idea. `git revert` crea un commit que la deshace, sin reescribir nada:
   ```bash
   git revert --no-edit HEAD~1
   git log --oneline
   ```
   Algo como:
   ```text
   11a8cdd Revert "docs: nota sobre la Luna en el mapa"
   01daa82 Merge branch 'experimento/home'
   b375e87 docs: nota sobre la Luna en el mapa
   c249063 docs: fecha de revisión en Home
   c5da2c6 docs: enlaza Júpiter desde el mapa
   9fc9be5 feat: añade la nota de Júpiter
   6770203 chore: vault inicial
   ```
   El commit original sigue en la historia, y el `Revert` lo anula. Mira el mapa en Obsidian: la línea de la Luna ya no está.

8. **Recuperar una nota borrada hace tiempo.** Borra `Saturno` y commitea el error:
   ```bash
   rm domain/Saturno.md
   git commit -am "fix: borra Saturno"
   git restore --source=HEAD~1 -- domain/Saturno.md
   git status --short
   ```
   Salida de la última orden:
   ```text
   ?? domain/Saturno.md
   ```
   `--source=HEAD~1` trae la nota tal como estaba un commit antes. Aparece como `??` (nueva) porque el último commit la borró: para dejarla como estaba, `git add domain/Saturno.md` y `git commit -m "fix: recupera Saturno"`.

9. **Para pensar:** estando en una rama, ¿qué pasa con las notas de otra rama que no tienen enlaces en tu rama? Abre Obsidian en la rama del paso 2 y en `main` y compara la **vista de grafo** (**Graph view**): ¿qué cambia?

## Criterios de éxito

- [ ] `git log --oneline --graph` muestra una fusión con commit y dos ramas que se juntan (paso 5).
- [ ] `git branch` solo lista `main` y `git tag` lista `v0.1` (paso 6).
- [ ] Viste desaparecer y reaparecer `Júpiter.md` en Obsidian al cambiar de rama (pasos 3 y 4).
- [ ] `git log --oneline` tiene un commit `Revert` y el original sigue en la historia (paso 7).
- [ ] Sabes explicar por qué la primera fusión fue de avance rápido y la segunda creó un commit.

## Reto extra

Crea la rama `experimento/inbox`, borra en ella todas las notas de `domain/` y commitea. Vuelve a `main` y comprueba que Obsidian muestra las seis notas. Luego bórrala con `git branch -d`: ¿por qué git se niega? Usa `git branch -D` solo después de entender qué descartas.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 01 — Tu primer repositorio](../lab-01-primer-repositorio/README.md) | [Lab 03 — Remoto, dos dispositivos y un conflicto](../lab-03-remoto-y-conflictos/README.md) → |

[↑ Semana 13](../../README.md)
