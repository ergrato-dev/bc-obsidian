# Ramas, remotos y conflictos

## Una rama es un puntero

Una **rama** es una etiqueta móvil que apunta a un commit. `main` es la tuya de siempre. Crear otra no copia nada:

```bash
git switch -c experimento/home   # crea la rama y se cambia a ella
git switch main                  # vuelve
```

Para qué sirve: pruebas una reorganización de `Home.md` sin tocar `main`. Si sale mal, borras la rama; si sale bien, la fusionas.

**Ojo con Obsidian:** al cambiar de rama, git reescribe los archivos de tu carpeta. Una nota que solo existe en la otra rama **desaparece** de tu vault hasta que vuelvas. Obsidian lo nota solo, pero conviene cambiar de rama con el árbol limpio (`git status --short` sin salida).

## Fusionar

![Una rama sale del commit 2 y vuelve a main en un commit de fusión con dos padres](../0-assets/02-ramas-y-fusion.svg)

`git merge experimento/home`, estando en `main`, trae los commits de la rama. Hay dos casos:

- **Avance rápido** (*fast-forward*): `main` no se movió desde que salió la rama. Git solo mueve el puntero. No hay commit nuevo.
- **Fusión con commit:** las dos ramas avanzaron. Git junta los cambios y crea un commit con **dos padres**. Si tocaron archivos o zonas distintas, lo hace solo.

`git branch -d nombre` borra la rama ya fusionada (los commits se quedan). `git log --oneline --graph` dibuja el grafo.

## Etiquetas y deshacer

Una **etiqueta** (`git tag -a v0.1 -m "mensaje"`) pone un nombre fijo a un commit: «el vault tal como estaba al cerrar el semestre». A diferencia de una rama, no se mueve.

Para deshacer tienes tres herramientas, de menos a más peligrosa:

| Quieres | Usa | Qué hace |
|---|---|---|
| Descartar lo que aún no commiteaste | `git restore nota.md` | La nota vuelve al último commit |
| Recuperar una nota de un commit anterior | `git restore --source=HEAD~1 -- nota.md` | Trae esa versión a la carpeta; luego la commiteas |
| Deshacer un commit ya hecho | `git revert HEAD` | Crea un commit **nuevo** que lo anula; la historia no se reescribe |

Hay también `git reset --hard`, que descarta todo lo no commiteado sin preguntar. En este bootcamp no lo necesitas.

## Remotos

Un **remoto** es otro repositorio con el que intercambias commits. Suele estar en otra máquina (GitHub, tu servidor), pero puede ser una carpeta:

```bash
git init --bare -b main remoto.git    # repositorio sin carpeta de trabajo: solo la historia
git remote add origin ../remoto.git   # le pones nombre (origin es el habitual)
git push -u origin main               # envías tu rama; -u recuerda el destino
git clone remoto.git movil            # otra copia completa, como en un segundo dispositivo
```

Un remoto en una carpeta funciona exactamente igual que uno en GitHub: solo cambia la URL. Por eso los labs no necesitan cuenta ni internet.

- `git push` envía tus commits.
- `git pull` trae los del remoto y los fusiona (es `git fetch` más `git merge`).
- Si alguien subió algo que tú no tienes, `git push` se **rechaza** (`fetch first`): primero `git pull`.

## Conflictos

Dos dispositivos cambian **la misma línea** de la misma nota y el segundo hace `git pull`. Git no puede elegir y se detiene:

```text
CONFLICT (content): Merge conflict in domain/Saturno.md
Automatic merge failed; fix conflicts and then commit the result.
```

Deja marcas dentro del archivo:

```text
<<<<<<< HEAD
status: seedling
=======
status: budding
>>>>>>> 897702375dd88f59698862fbe7d2886982861a9e
```

Entre `<<<<<<<` y `=======` está tu versión; entre `=======` y `>>>>>>>`, la del remoto. Se resuelve así: **editas el archivo dejando lo que quieres y borrando las tres marcas**, luego `git add` y `git commit`.

Dos trampas que verás en el lab:

1. **Borrar solo las marcas deja las dos versiones.** Quedarían dos líneas `status:` seguidas. Hay que elegir.
2. **Con las marcas dentro del frontmatter, la nota se rompe.** El YAML deja de ser válido, Obsidian no lee las properties y `vaultcheck frontmatter` falla. Las marcas nunca deben llegar a un commit.

Para reducir los conflictos: haz commit y push al terminar de trabajar, y `git pull` al empezar. Los conflictos se producen cuando dos dispositivos cambian lo mismo **sin saber el uno del otro**.

## Qué te llevas

- Una rama aísla un experimento; una fusión lo trae de vuelta.
- Un remoto es un repositorio más; GitHub no tiene nada especial.
- Un conflicto es git pidiéndote que decidas: edita, `add`, `commit`, y comprueba que no quedan marcas.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Git para un vault](01-git-para-un-vault.md) | [Teoría — Sync autohospedado con CouchDB](03-sync-autohospedado-con-couchdb.md) → |

[↑ Semana 13](../README.md)
