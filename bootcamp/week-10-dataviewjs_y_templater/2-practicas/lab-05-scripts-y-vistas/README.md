# Lab 05 — Scripts de usuario y vistas reutilizables

⏱ Duración estimada: ~90 min

## Objetivo

Sacar código de las plantillas y de las notas a archivos `.js` propios: una función de Templater que calcula la fase de la Luna para cada daily note y una vista de Dataview que muestra en cada objeto las noches en que lo miraste. Comprobar que esos archivos van a git y revisar qué pueden hacer.

## Contexto

- `tp.user`, `dv.view` y el riesgo de los `.js` del vault: [teoría 04](../../1-teoria/04-scripts-y-vistas.md).
- `starter/` es el vault de astronomía con las plantillas de Templater del lab 02 y DataviewJS ya activado en el `data.json` de Dataview.
- Obsidian no crea archivos `.js`: los escribes desde la terminal del laboratorio con `cat > archivo <<'EOF'`. Todo lo que va hasta la línea `EOF` se guarda en el archivo; las comillas de `'EOF'` evitan que la terminal toque `$` y comillas del código.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-10-dataviewjs_y_templater/2-practicas/lab-05-scripts-y-vistas
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí.

1. Instala los dos plugins:
   ```bash
   ../../../../scripts/instalar-plugin.sh templater-obsidian starter
   ../../../../scripts/instalar-plugin.sh dataview starter
   ```
   Salida: las cinco líneas de cada plugin, con `OK` en los tres archivos de cada uno.

2. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → la carpeta `starter` de este lab (`bootcamp/week-10-dataviewjs_y_templater/2-practicas/lab-05-scripts-y-vistas/starter`). Si Obsidian pregunta si confías en el autor del vault, elige confiar y activar los plugins (algo como **Trust author and enable plugins**). Si no pregunta: **Settings → Community plugins → Turn on community plugins** y comprueba que **Templater** y **Dataview** están activado en **Installed plugins**.

### Parte A — Una función de Templater

3. Crea la carpeta y el script:
   ```bash
   mkdir -p starter/scripts
   cat > starter/scripts/moon_phase.js <<'EOF'
   // Fase de la Luna para una fecha "YYYY-MM-DD". Templater la carga como
   // tp.user.moon_phase porque el archivo se llama moon_phase.js.
   // Aproximación: ciclo sinódico medio contado desde una luna nueva conocida.
   // Se desvía menos de un día, suficiente para decidir si una noche es oscura.
   const SYNODIC_DAYS = 29.530588853;
   const KNOWN_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);
   const PHASES = [
     "luna nueva", "creciente", "cuarto creciente", "gibosa creciente",
     "luna llena", "gibosa menguante", "cuarto menguante", "menguante",
   ];

   module.exports = function (date) {
     const [y, m, d] = date.split("-").map(Number);
     const days = (Date.UTC(y, m - 1, d) - KNOWN_NEW_MOON) / 86400000;
     // El doble módulo deja la edad entre 0 y 29,5 también para fechas anteriores a 2000.
     const age = ((days % SYNODIC_DAYS) + SYNODIC_DAYS) % SYNODIC_DAYS;
     return PHASES[Math.round((age / SYNODIC_DAYS) * 8) % 8];
   };
   EOF
   ls starter/scripts
   ```
   Salida:
   ```text
   moon_phase.js
   ```
   Lee el script: recibe una fecha como texto, cuenta los días desde una luna nueva conocida y devuelve una de ocho fases. `module.exports` es lo que Templater podrá llamar.

4. **Settings → Templater → User scripts folder**: escribe `scripts`. Debajo aparece la lista de funciones detectadas, algo como `tp.user.moon_phase`. Comprueba:
   ```bash
   jq .user_scripts_folder starter/.obsidian/plugins/templater-obsidian/data.json
   ```
   Salida:
   ```text
   "scripts"
   ```

5. En `templates/Daily.md`, añade debajo del título:
   ```markdown
   Luna: [moon_phase:: <% tp.user.moon_phase(tp.file.title) %>]
   ```
   Es un campo inline (semana 09) cuyo valor calcula el script a partir del título de la daily.

6. Prueba con fechas conocidas: el 14 de marzo de 2025 hubo un eclipse total de Luna (luna llena) y el 8 de abril de 2024, uno total de Sol (luna nueva). Clic derecho sobre `inbox` → **New note** → `2025-03-14`; `Alt+E` (`Option+E` en macOS) → **Daily**. Repite con una nota `2024-04-08`. Comprueba:
   ```bash
   grep -h 'moon_phase' starter/inbox/*.md
   ```
   Salida:
   ```text
   Luna: [moon_phase:: luna nueva]
   Luna: [moon_phase:: luna llena]
   ```
   (Primero la de 2024: `grep` recorre los archivos por orden de nombre).

7. Prueba con un título que no es una fecha: nota `Prueba` en `inbox`, `Alt+E` → **Daily**:
   ```bash
   grep -h 'moon_phase' starter/inbox/Prueba.md
   ```
   Algo como:
   ```text
   Luna: [moon_phase:: undefined]
   ```
   `"Prueba".split("-")` no da números y la cuenta acaba en una posición que no existe. Arréglalo en el script: añade como primera línea de la función
   ```js
     if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return "";
   ```
   (`/^\d{4}-\d{2}-\d{2}$/` es una expresión regular: cuatro dígitos, guion, dos, guion, dos). Templater lee el script cada vez que ejecuta una plantilla: vacía **Prueba**, vuelve a insertar **Daily** y comprueba:
   ```bash
   grep -h 'moon_phase' starter/inbox/Prueba.md
   ```
   Salida:
   ```text
   Luna: [moon_phase:: ]
   ```
   Borra las tres notas de `inbox/`.

### Parte B — Una vista de Dataview

8. Crea la vista:
   ```bash
   mkdir -p starter/views/nights
   cat > starter/views/nights/view.js <<'EOF'
   const here = dv.current().file.path;
   const limit = input?.limit ?? 10;

   const nights = dv.pages('"journal"')
     .where(p => p.file.outlinks.some(l => l.path === here))
     .sort(p => p.file.day, "desc");

   dv.table(["Noche", "Seeing"], nights.limit(limit).map(p => [p.file.link, p.seeing]));
   EOF
   ls -R starter/views
   ```
   Salida:
   ```text
   starter/views:
   nights

   starter/views/nights:
   view.js
   ```
   La vista no exporta nada: Dataview le da `dv` e `input` y ejecuta el archivo como si estuviera dentro del bloque. Por eso vive fuera de `scripts/`, que Templater carga entero.

9. Añade al final de **Luna**, **Júpiter** y **Pléyades**:
   ~~~markdown
   ## Noches en el diario

   ```dataviewjs
   await dv.view("views/nights", { limit: 5 })
   ```
   ~~~
   Cada nota muestra sus noches: **Luna** `2026-11-28`, **Júpiter** `2026-12-01`, **Pléyades** `2026-12-05`. Comprueba que las tres llaman a la misma vista:
   ```bash
   vaultcheck blocks starter --lang dataviewjs | jq -r 'select(.code | test("dv\\.view")) | .file'
   ```
   Salida:
   ```text
   domain/Júpiter.md
   domain/Luna.md
   domain/Pléyades.md
   ```

10. Cambia la vista una vez y mira las tres notas. Añade al final de `view.js`:
    ```bash
    echo 'dv.span(`${nights.length} noches en total.`);' >> starter/views/nights/view.js
    tail -1 starter/views/nights/view.js
    ```
    Salida:
    ```text
    dv.span(`${nights.length} noches en total.`);
    ```
    Cierra y abre **Luna**, **Júpiter** y **Pléyades**: las tres dicen `1 noches en total.` Un arreglo, tres notas. (El plural es un buen reto extra.)

### Parte C — Tu código en el vault

11. Lista el JavaScript del vault que no es de un plugin:
    ```bash
    find starter -name '*.js' -not -path '*/.obsidian/*' | sort
    ```
    Salida:
    ```text
    starter/scripts/moon_phase.js
    starter/views/nights/view.js
    ```
    Comprueba que git los guardaría y que el `main.js` de los plugins no:
    ```bash
    git check-ignore -v starter/scripts/moon_phase.js starter/views/nights/view.js starter/.obsidian/plugins/dataview/main.js
    ```
    Salida (solo una línea: los dos primeros no están ignorados):
    ```text
    bootcamp/week-10-dataviewjs_y_templater/2-practicas/lab-05-scripts-y-vistas/starter/.gitignore:5:.obsidian/plugins/*/main.js	starter/.obsidian/plugins/dataview/main.js
    ```

12. Revisa qué pueden hacer. Estas son las llamadas a buscar en un `.js` ajeno antes de usarlo: acceso al disco (`require`), red (`fetch`, `request`) y cambios en notas (`app.vault`):
    ```bash
    grep -nE 'require\(|fetch\(|request\(|app\.vault' starter/scripts/*.js starter/views/*/*.js
    ```
    (sin salida)

    Los tuyos solo leen el índice y calculan.

## Criterios de éxito

- [ ] `data.json` de Templater tiene `user_scripts_folder: "scripts"` y **Daily** llama a `tp.user.moon_phase` (pasos 4 y 5).
- [ ] Las fechas de prueba dan `luna llena` y `luna nueva`, y un título que no es fecha da un valor vacío (pasos 6 y 7).
- [ ] **Luna**, **Júpiter** y **Pléyades** usan `views/nights` y cada una muestra sus noches (paso 9).
- [ ] Un solo cambio en `view.js` cambió las tres notas (paso 10).
- [ ] `git check-ignore` muestra que `scripts/` y `views/` van a git y `main.js` no (paso 11).

## Reto extra

Crea `views/nights/view.css` con una regla que cambie el tamaño de letra de la tabla y comprueba que Dataview la carga sin tocar las notas. Después, pasa a la vista un segundo parámetro, `{ limit: 5, empty: "Aún no aparece en el diario." }`, y haz que lo muestre con `dv.paragraph` cuando no haya noches.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 04 — Depurar plantillas y vistas rotas](../lab-04-plantillas-y-vistas-rotas/README.md) | [Proyecto — Plantillas Templater y vistas DataviewJS](../../3-proyecto/README.md) → |

[↑ Semana 10](../../README.md)
