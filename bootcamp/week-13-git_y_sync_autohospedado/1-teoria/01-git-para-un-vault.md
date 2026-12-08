# Git para un vault

## Por qué versionar un vault

Un vault es una carpeta de texto. Eso lo hace ideal para **git**, un programa que guarda la historia de una carpeta: cada vez que le dices, toma una foto de todos los archivos (un **commit**) y la guarda con un mensaje. Con eso consigues tres cosas que Obsidian solo no te da:

- **Deshacer de verdad.** Borraste una nota hace tres semanas: la recuperas tal como estaba.
- **Saber qué cambió y cuándo.** `git diff` te enseña línea a línea qué tocaste.
- **Una copia fuera de tu disco**, cuando le añades un remoto (teoría 02).

Git no es sincronización: no actúa solo ni en tiempo real. Tú decides cuándo hacer una foto. Eso es una virtud (cada commit tiene sentido) y un límite (el móvil no hace commits por ti).

## Las tres zonas

![Un cambio pasa de la carpeta de trabajo a la preparación, de ahí al repositorio y de ahí al remoto](../0-assets/01-tres-zonas-de-git.svg)

1. **Carpeta de trabajo:** tus archivos tal como están ahora. Es lo que ve Obsidian.
2. **Preparación** (*index*): los cambios que has elegido para el próximo commit. `git add nota.md` mete ahí un archivo.
3. **Repositorio:** la carpeta oculta `.git/` con todos los commits. `git commit` convierte la preparación en una foto.

Que haya una zona intermedia permite que un commit hable de una sola cosa aunque hayas tocado diez notas: añades solo las que pertenecen al cambio.

## Los comandos de cada día

```bash
git init -b main      # convierte la carpeta en repositorio, con la rama main
git status --short    # qué cambió: ?? nuevo, M modificado, D borrado
git add domain/       # prepara todo lo de domain/
git commit -m "feat: añade la nota de Júpiter"
git log --oneline     # historial, una línea por commit
git diff              # cambios que aún no están preparados
git restore nota.md   # descarta los cambios de una nota: vuelve a la del último commit
```

Antes del primer commit git necesita saber quién eres: `git config user.name "Tu nombre"` y `git config user.email "tu@correo"`. Sin `--global` se guardan solo en ese repositorio. Si el repositorio llegará a ser público, usa un correo que quieras que se vea: el commit lo lleva escrito para siempre.

## Qué va a git y qué no

Se escribe en un archivo `.gitignore`, un patrón por línea. Para un vault:

| Va a git | No va |
|---|---|
| Las notas, `attachments/` y las carpetas del vault | `.obsidian/workspace.json` y `workspace-mobile.json`: la posición de tus paneles, cambia cada vez que mueves uno |
| `.obsidian/`: ajustes, snippets, temas, `community-plugins.json` | `.trash/`: la papelera local |
| `manifest.json` y `data.json` de cada plugin | El código del plugin (`main.js`, `styles.css`): es de otra persona y se reinstala con versión y hash |
| | **`data.json` de un plugin que guarde contraseñas**, como LiveSync (semana 13, lab 05) |

La última fila es la importante. **Un secreto que llega a un commit no se borra borrándolo después**: sigue en la historia. Por eso el `.gitignore` se escribe **antes** de instalar el plugin y se comprueba con `git check-ignore -v ruta`.

Git no guarda carpetas vacías. Por eso los vaults del bootcamp llevan un `.gitkeep` (un archivo vacío) en `inbox/` y `attachments/`.

## Un detalle con tildes

Con una nota llamada `Pléyades.md`, `git ls-files` imprime `"domain/Pl\303\251yades.md"`: git escribe los caracteres no ASCII en octal. Los archivos están bien; es solo la salida. `git config core.quotepath false` la deja legible.

## Mensajes de commit

Un mensaje es para quien lea el historial dentro de seis meses (tú). El bootcamp usa el formato `tipo: qué hiciste` en minúsculas y en presente: `feat:` (algo nuevo), `fix:` (arreglo), `docs:` (solo texto), `chore:` (mantenimiento), `refactor:` (reorganizar sin cambiar qué dice). Un commit que mezcla "arreglo la nota de Saturno y reorganizo inbox" son dos commits.

## Qué te llevas

- Un commit es una foto con mensaje; la preparación decide qué entra.
- `.gitignore` va antes que cualquier archivo con secretos.
- Lo que nunca estuvo en un commit no se puede recuperar.

Obsidian tiene un plugin de comunidad, **Obsidian Git**, que hace commits y push automáticos con un intervalo. No lo usamos: antes de automatizar un commit hay que saber qué es uno.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Semana 13 — Git y sync autohospedado](../README.md) | [Teoría — Ramas, remotos y conflictos](02-ramas-remotos-y-conflictos.md) → |

[↑ Semana 13](../README.md)
