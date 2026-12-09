# Lab 04 — Copia de seguridad y restauración

⏱ Duración estimada: ~90 min

## Objetivo

Hacer una copia completa del vault con `git bundle`, restaurarla en otra carpeta y comprobar con `diff` exactamente qué no viajó; reconstruir lo que falta, recuperar una nota borrada del historial y añadir una copia incremental.

## Contexto

- `starter/` es el vault de astronomía con lo que tiene un vault real además de las notas: un `.gitignore`, un `.env` con una clave (de ejemplo: no es de ningún servidor), el `workspace.json` de Obsidian y una papelera `.trash/`.
- Trabajas en tres carpetas dentro de `trabajo/`: `vault/` (el original), `copias/` (el "disco externo") y `restaurado/` (el equipo nuevo).
- La teoría (regla 3-2-1, qué no está en git) está en [Mantener el vault vivo](../../1-teoria/02-mantener-el-vault-vivo.md#copias-de-seguridad).

## Instrucciones

0. Dentro del laboratorio (`docker compose run --rm lab`):
   ```bash
   L=bootcamp/week-20-proyecto_integrador/2-practicas/lab-04-copia-y-restauracion
   mkdir -p $L/trabajo
   cp -a $L/starter $L/trabajo/vault
   ./scripts/instalar-plugin.sh dataview $L/trabajo/vault | tail -1
   ```
   Salida:
   ```text
   Instalado en bootcamp/week-20-proyecto_integrador/2-practicas/lab-04-copia-y-restauracion/trabajo/vault/.obsidian/plugins/dataview
   ```
   Ahora el vault tiene también el `main.js` de Dataview, que no va a git.

1. **El vault en git.**
   ```bash
   cd $L/trabajo/vault
   git init -q -b main
   git config user.name "Ana Prueba"
   git config user.email "ana@example.com"
   git add .
   git commit -qm "chore: vault de astronomía"
   git status --short --ignored
   ```
   Salida:
   ```text
   !! .env
   !! .obsidian/plugins/dataview/main.js
   !! .obsidian/plugins/dataview/styles.css
   !! .obsidian/workspace.json
   !! .trash/
   ```
   `!!` marca lo ignorado: cinco cosas que existen en tu equipo y no están en ningún commit. Antes de seguir, piensa qué pasa con cada una si pierdes el disco.

   Simula un error de los que se notan semanas después: borras una nota que sí necesitabas.
   ```bash
   git rm -q "domain/Saturno.md"
   git commit -qm "chore: quito Saturno"
   cd ..
   ```
   (sin salida)

2. **La copia: un bundle.** Un **bundle** es un repositorio git entero en un solo archivo: todos los commits, ramas y etiquetas. Se copia a un disco externo como cualquier archivo y se clona como un remoto.
   ```bash
   mkdir -p copias
   git -C vault bundle create ../copias/vault.bundle --all
   git bundle verify copias/vault.bundle
   ```
   Salida (algo como; cambian los hashes):
   ```text
   The bundle contains these 2 refs:
   979f651094552c9c512d6afebf8861b25253395d refs/heads/main
   979f651094552c9c512d6afebf8861b25253395d HEAD
   The bundle records a complete history.
   The bundle uses this hash algorithm: sha1
   bootcamp/week-20-proyecto_integrador/2-practicas/lab-04-copia-y-restauracion/trabajo/copias/vault.bundle is okay
   ```
   `--all` mete todas las ramas y etiquetas; `complete history` quiere decir que no depende de ningún otro repositorio para restaurarse.

3. **Restaurar en un equipo nuevo** y comparar con el original:
   ```bash
   git clone -q copias/vault.bundle restaurado
   diff -rq vault restaurado | grep -v '/\.git'
   ```
   Salida:
   ```text
   Only in vault: .env
   Only in vault/.obsidian/plugins/dataview: main.js
   Only in vault/.obsidian/plugins/dataview: styles.css
   Only in vault/.obsidian: workspace.json
   Only in vault: .trash
   ```
   Exactamente lo que `git status --ignored` marcó en el paso 1, ni una nota más ni una menos. Cada línea tiene su forma de volver:

   | Falta | Cómo vuelve |
   |---|---|
   | `main.js` y `styles.css` de Dataview | `scripts/instalar-plugin.sh`, con la versión y el hash fijados |
   | `.env` | De tu gestor de contraseñas: un secreto nunca va en una copia en claro |
   | `workspace.json` | Obsidian lo crea al abrir el vault; solo pierdes las pestañas abiertas |
   | `.trash/` | No vuelve. Lo que no está en un commit no está en la copia |

4. **Reconstruir.** Desde la raíz del repositorio:
   ```bash
   cd /bc-obsidian
   ./scripts/instalar-plugin.sh dataview $L/trabajo/restaurado | tail -1
   cd $L/trabajo
   printf 'COUCHDB_PASSWORD=solo-para-el-lab-04\n' > restaurado/.env
   diff -rq vault restaurado | grep -v '/\.git'
   ```
   Salida:
   ```text
   Instalado en bootcamp/week-20-proyecto_integrador/2-practicas/lab-04-copia-y-restauracion/trabajo/restaurado/.obsidian/plugins/dataview
   Only in vault/.obsidian: workspace.json
   Only in vault: .trash
   ```
   Abre `restaurado` en Obsidian (**Open folder as vault** → `trabajo/restaurado` de este lab) y confía en sus plugins: Dataview funciona y Obsidian crea `workspace.json`. Ciérralo.

5. **Volver atrás en el tiempo.** Una copia no solo sirve si se rompe el disco: también para recuperar lo que borraste a propósito y luego echaste de menos.
   ```bash
   git -C restaurado log --oneline --diff-filter=D -- "domain/Saturno.md"
   git -C restaurado checkout HEAD~1 -- "domain/Saturno.md"
   git -C restaurado status --short
   ```
   Salida (algo como; cambia el hash):
   ```text
   979f651 chore: quito Saturno
   A  domain/Saturno.md
   ```
   `--diff-filter=D` busca el commit que borró el archivo; `HEAD~1` es el anterior, donde aún existía. La nota vuelve, lista para un commit.

6. **Copias incrementales.** Repetir `--all` cada día copia todo otra vez. Un bundle puede llevar solo lo nuevo desde la última copia:
   ```bash
   echo "Más texto." >> vault/Home.md
   git -C vault commit -qam "docs: portada"
   git -C vault bundle create ../copias/vault-2.bundle main ^main~1
   git -C restaurado pull -q ../copias/vault-2.bundle main
   git -C restaurado log --oneline -1
   ```
   Salida (algo como):
   ```text
   38651ac docs: portada
   ```
   `main ^main~1` significa "lo que hay en `main` que no estaba en `main~1`": un commit. El bundle incremental solo se puede aplicar sobre una copia que ya tiene `main~1`.

7. **Tu regla 3-2-1.** Escribe en tu `respuestas-semana-20.md` dónde estarían las tres copias de tu `knowledge-vault`: la carpeta de tu equipo, el bundle (¿en qué disco?) y la copia fuera de casa (tu remoto de GitHub o tu CouchDB de la semana 13). Y cada cuánto vas a probar a restaurar.

## Criterios de éxito

- [ ] `copias/vault.bundle` verificado con `complete history` (paso 2)
- [ ] El primer `diff` lista solo lo ignorado por `.gitignore`, y sabes cómo vuelve cada cosa (paso 3)
- [ ] Tras reconstruir, el `diff` solo muestra `workspace.json` y `.trash` (paso 4)
- [ ] `Saturno.md` recuperada del historial en `restaurado/` (paso 5)
- [ ] El bundle incremental aplicado en `restaurado/` (paso 6)
- [ ] Tu plan 3-2-1 escrito (paso 7)

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 03 — Un informe del vault con jq](../lab-03-informe-del-vault-con-jq/README.md) | [Lab 05 — Una LLM Wiki](../lab-05-llm-wiki/README.md) → |

[↑ Semana 20](../../README.md)
