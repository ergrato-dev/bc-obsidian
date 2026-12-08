# Lab 03 — Remoto, dos dispositivos y un conflicto

⏱ Duración estimada: ~90 min

## Objetivo

Simular dos dispositivos con dos clones de un mismo repositorio remoto, provocar un conflicto editando la misma línea de una nota en los dos, ver qué le hace al vault y resolverlo bien. Terminas con un hábito: comprobar que no quedan marcas antes de commitear.

## Contexto

- Remotos y conflictos: [teoría 02](../../1-teoria/02-ramas-remotos-y-conflictos.md).
- El «remoto» es una carpeta (`remoto.git`): funciona igual que uno en GitHub, pero sin cuenta ni internet.
- `starter/` es el vault del lab 02 con su `.gitignore`.
- Los dos «dispositivos» son dos carpetas: `portatil/` y `movil/`. Puedes abrir cada una como vault en Obsidian y ver lo que ve cada dispositivo.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio (`docker compose run --rm lab`) y, dentro:
   ```bash
   cd bootcamp/week-13-git_y_sync_autohospedado/2-practicas/lab-03-remoto-y-conflictos
   mkdir trabajo
   cd trabajo
   ```
   (sin salida)

1. **El remoto.** Un repositorio *bare* es solo la historia, sin carpeta de trabajo:
   ```bash
   git init --bare -b main remoto.git
   ```
   Salida:
   ```text
   Initialized empty Git repository in /bc-obsidian/bootcamp/week-13-git_y_sync_autohospedado/2-practicas/lab-03-remoto-y-conflictos/trabajo/remoto.git/
   ```

2. **El portátil**, que sube el vault al remoto:
   ```bash
   cp -a ../starter portatil
   cd portatil
   git init -b main
   git config user.name "Portátil"
   git config user.email "portatil@example.com"
   git config core.quotepath false
   git config pull.rebase false
   git add -A
   git commit -m "chore: vault inicial"
   git remote add origin ../remoto.git
   git push -u origin main
   ```
   La última orden imprime:
   ```text
   To ../remoto.git
    * [new branch]      main -> main
   branch 'main' set up to track 'origin/main'.
   ```
   `pull.rebase false` le dice a `git pull` que **fusione**. Sin esa línea, git se niega a hacer pull cuando las dos historias divergen y te pide que elijas cómo.

3. **El móvil**, que se baja el vault:
   ```bash
   cd ..
   git clone remoto.git movil
   cd movil
   git config user.name "Móvil"
   git config user.email "movil@example.com"
   git config core.quotepath false
   git config pull.rebase false
   git log --oneline
   ```
   Salida de `git log` (cambia la huella):
   ```text
   1bf6e08 chore: vault inicial
   ```
   Un clon trae el vault completo **con toda su historia**. Si perdieras el portátil, el remoto te devolvería todo. Abre en Obsidian **Open folder as vault** → `trabajo/portatil` y, en otra ventana, `trabajo/movil`: son dos dispositivos con el mismo vault.

4. **El portátil cambia Saturno y lo sube.** En la ventana del portátil, abre **Saturno** y cambia en las properties `status: evergreen` por `status: budding` y en la tabla `Magnitud | 0.5` por `Magnitud | 0.4`. Guarda. En la terminal:
   ```bash
   cd ../portatil
   git commit -am "docs: Saturno pasa a budding y corrige la magnitud"
   git push
   ```
   Salida de `git push` (cambian las huellas):
   ```text
   To ../remoto.git
      1bf6e08..8977023  main -> main
   ```

5. **El móvil cambia las mismas líneas sin saberlo.** En la ventana del móvil, en **Saturno**, pon `status: seedling` y `Magnitud | 0.6`. Guarda y commitea:
   ```bash
   cd ../movil
   git commit -am "docs: Saturno pasa a seedling y corrige la magnitud"
   git push
   ```
   Git lo rechaza:
   ```text
    ! [rejected]        main -> main (fetch first)
   error: failed to push some refs to '…/trabajo/remoto.git'
   hint: Updates were rejected because the remote contains work that you do not
   hint: have locally. (…)
   ```
   El remoto tiene un commit que el móvil no conoce. Git te impide sobrescribirlo.

6. **El conflicto.**
   ```bash
   git pull
   ```
   Salida:
   ```text
   Auto-merging domain/Saturno.md
   CONFLICT (content): Merge conflict in domain/Saturno.md
   Automatic merge failed; fix conflicts and then commit the result.
   ```
   Mira el estado:
   ```bash
   git status --short
   ```
   Salida:
   ```text
   UU domain/Saturno.md
   ```
   `UU` es «modificado por los dos lados». Mira el archivo:
   ```bash
   cat domain/Saturno.md
   ```
   Salida (la huella tras `>>>>>>>` cambia):
   ```text
   ---
   type: object
   <<<<<<< HEAD
   status: seedling
   =======
   status: budding
   >>>>>>> 897702375dd88f59698862fbe7d2886982861a9e
   created: 2026-11-03
   tags:
     - type/object
     - topic/solar-system
   ---
   (…)
   | Dato | Valor |
   |---|---|
   <<<<<<< HEAD
   | Magnitud | 0.6 |
   =======
   | Magnitud | 0.4 |
   >>>>>>> 897702375dd88f59698862fbe7d2886982861a9e
   | Mejor mes | septiembre |
   ```
   `HEAD` es tu versión (la del móvil); la otra es la del portátil. Abre **Saturno** en la ventana del móvil. Algo como: Obsidian avisa de que las properties no se pueden leer y el texto aparece con las marcas. Pídele a `vaultcheck` su opinión desde la raíz del repositorio:
   ```bash
   cd /bc-obsidian
   vaultcheck frontmatter bootcamp/week-13-git_y_sync_autohospedado/2-practicas/lab-03-remoto-y-conflictos/trabajo/movil
   cd bootcamp/week-13-git_y_sync_autohospedado/2-practicas/lab-03-remoto-y-conflictos/trabajo/movil
   ```
   Salida de `vaultcheck`:
   ```text
   domain/Saturno.md: linea 4: while scanning a simple key
   ```
   Las marcas rompieron el YAML de la nota. Mientras no las quites, Saturno no tiene properties.

7. **Resolver mal, a propósito.** Borra **solo las líneas de marcas** (`<<<<<<<`, `=======` y `>>>>>>>`) con tu editor, sin elegir una versión, y mira:
   ```bash
   head -6 domain/Saturno.md
   ```
   Salida:
   ```text
   ---
   type: object
   status: seedling
   status: budding
   created: 2026-11-03
   tags:
   ```
   Dos líneas `status`. El archivo ya no tiene marcas, pero tampoco tiene sentido: git no sabe qué querías y lo único que hiciste fue quitarle el aviso. Obsidian mostrará una de las dos y no te dirá cuál.

8. **Resolver bien.** Aquí elige quien conozca el dato: en el lab, quédate con lo del portátil (`status: budding` y `Magnitud | 0.4`). En la vida real, hablarías con quien hizo el otro cambio. Deja el archivo así:
   ```text
   ---
   type: object
   status: budding
   created: 2026-11-03
   (…)
   | Magnitud | 0.4 |
   | Mejor mes | septiembre |
   ```
   Comprueba que **no quedan marcas** y que el frontmatter vuelve a ser válido:
   ```bash
   grep -nE '^(<<<<<<<|=======|>>>>>>>)' domain/Saturno.md
   vaultcheck frontmatter .
   ```
   Salida de `grep`: (sin salida). Salida de `vaultcheck`:
   ```text
   frontmatter valido en todas las notas
   ```

9. **Cierra la fusión y súbela.**
   ```bash
   git add domain/Saturno.md
   git commit -m "docs: resuelve el conflicto de Saturno"
   git push
   git log --oneline --graph
   ```
   Algo como:
   ```text
   *   3d07a52 docs: resuelve el conflicto de Saturno
   |\  
   | * cec0f52 docs: Saturno pasa a budding y corrige la magnitud
   * | 8b48078 docs: Saturno pasa a seedling y corrige la magnitud
   |/  
   * 71dee79 chore: vault inicial
   ```
   El portátil recibe el resultado con `git pull` y ve lo mismo que el móvil:
   ```bash
   cd ../portatil
   git pull
   head -4 domain/Saturno.md
   ```
   Salida de `head`:
   ```text
   ---
   type: object
   status: budding
   created: 2026-11-03
   ```

10. **Para pensar:** ¿qué habría pasado si el móvil hubiera hecho `git pull` **antes** de editar? Prueba el flujo corto: en el portátil cambia **Luna** y sube; en el móvil, `git pull` primero, luego edita otra línea de **Luna** y sube. ¿Hay conflicto? ¿Por qué?

## Criterios de éxito

- [ ] `git log --oneline --graph` del móvil muestra una fusión con dos padres (paso 9).
- [ ] `grep -nE '^(<<<<<<<|=======|>>>>>>>)' domain/Saturno.md` no imprime nada y `vaultcheck frontmatter .` termina sin errores (paso 8).
- [ ] El portátil tiene el mismo `Saturno.md` que el móvil tras `git pull` (paso 9).
- [ ] Sabes explicar el paso 7: por qué borrar solo las marcas no resuelve nada.
- [ ] Sabes explicar por qué `git push` se rechazó en el paso 5 y qué protegió.

## Reto extra

Repite el conflicto, pero resuélvelo con `git pull --rebase` (empieza con `git config pull.rebase true` en el móvil). ¿Cómo cambia el grafo de `git log --graph`? Anota una ventaja y una desventaja de cada forma.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 02 — Ramas, fusiones y deshacer](../lab-02-ramas-y-merge/README.md) | [Lab 04 — Tu propio CouchDB](../lab-04-couchdb-en-docker/README.md) → |

[↑ Semana 13](../../README.md)
