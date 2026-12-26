# Proyecto Semana 10 — Plantillas Templater y vistas DataviewJS

⏱ Duración estimada: 4 h

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Declara el uso de IA.** Tu entrega incluye un archivo `USO-IA.md`, también si no usaste IA. Sin él
> no se evalúa. Copia la [plantilla](../../../docs/plantillas/USO-IA.md) y lee la [política de uso de IA](../../../docs/uso-de-ia.md).
<!-- uso-ia:fin -->

## Objetivo

Pasar las plantillas de tu `knowledge-vault` a Templater para que pregunten lo que no pueden adivinar y calculen el resto, conseguir que toda nota nueva de `inbox/` nazca con su plantilla, y añadir al panel de la semana 09 las preguntas que DQL no responde bien, con DataviewJS y con una vista que reutilizan varias notas.

## Contexto

- Antes de abrir Obsidian, apunta tres cosas de tu dominio:
  1. Un dato que tus notas nuevas necesitan y que la plantilla no puede adivinar (será un `prompt` o un `suggester`). Ejemplos de otros dominios: el grupo muscular de un ejercicio, el idioma de una fuente, la dificultad de una receta.
  2. Algo que una plantilla podría **calcular** con una función propia: la estación del año de una fecha, el número de semana de un plan, un nombre de archivo normalizado.
  3. Dos preguntas para el panel que necesiten un cálculo entre notas o una decisión: un porcentaje por grupo, lo último que hiciste con cada cosa, un aviso cuando falta algo.
- Si DQL responde una pregunta, se queda en DQL (teoría 03). El JavaScript de este proyecto es tuyo y va a git: escribe solo el que entiendas línea a línea.
- Los labs usan astronomía; tu proyecto usa tu dominio. Copiar `moon_phase.js` o `views/nights` tal cual no cuenta para la calidad.

## Requisitos

| # | Requisito | Lo comprueba |
|---|---|---|
| 1 | Dataview 0.5.68 y Templater 2.26.0 instalados y activados; DataviewJS activado | autograding |
| 2 | Templater usa `templates/` | autograding |
| 3 | Al menos 4 plantillas con comandos de Templater | autograding |
| 4 | Una plantilla con `prompt` o `suggester` y un comando de ejecución `<%*` | autograding |
| 5 | Una regla de **Folder templates** cuya plantilla existe | autograding |
| 6 | Un script en la carpeta de scripts de Templater, llamado con `tp.user` desde una plantilla | autograding |
| 7 | Ninguna nota fuera de `templates/` con comandos sin ejecutar | autograding |
| 8 | Una nota de `maps/` con al menos 2 bloques `dataviewjs` que usan `dv.pages` y `dv.table` | autograding |
| 9 | Una vista de `views/` usada con `dv.view` en al menos 2 notas | autograding |
| 10 | Al menos 19 notas en `domain/` con `type`, `status` y `created`; sin enlaces rotos | autograding |
| 11 | Las preguntas del panel en JS no se resuelven con DQL; las plantillas preguntan datos útiles; el script y la vista son de tu dominio | instructor |

## Paso a paso

### Paso 0 — Traer tu vault de la semana 09

En la raíz del repositorio:
```bash
cp -a bootcamp/week-09-community_plugins_y_dataview/3-proyecto/starter/Home.md \
      bootcamp/week-09-community_plugins_y_dataview/3-proyecto/starter/domain \
      bootcamp/week-09-community_plugins_y_dataview/3-proyecto/starter/maps \
      bootcamp/week-09-community_plugins_y_dataview/3-proyecto/starter/attachments \
      bootcamp/week-09-community_plugins_y_dataview/3-proyecto/starter/journal \
      bootcamp/week-09-community_plugins_y_dataview/3-proyecto/starter/templates \
      bootcamp/week-10-dataviewjs_y_templater/3-proyecto/starter/
cp bootcamp/week-09-community_plugins_y_dataview/3-proyecto/starter/.obsidian/*.json \
   bootcamp/week-10-dataviewjs_y_templater/3-proyecto/starter/.obsidian/
mkdir -p bootcamp/week-10-dataviewjs_y_templater/3-proyecto/starter/.obsidian/plugins/dataview
cp bootcamp/week-09-community_plugins_y_dataview/3-proyecto/starter/.obsidian/plugins/dataview/data.json \
   bootcamp/week-10-dataviewjs_y_templater/3-proyecto/starter/.obsidian/plugins/dataview/
```
(sin salida)

Abre la terminal del laboratorio (`docker compose run --rm lab`) y, dentro:
```bash
cd bootcamp/week-10-dataviewjs_y_templater/3-proyecto
```

### Paso 1 — Instalar los dos plugins y activar DataviewJS

```bash
../../../scripts/instalar-plugin.sh dataview starter
../../../scripts/instalar-plugin.sh templater-obsidian starter
```
Salida: las cinco líneas de cada plugin, con `OK` en los tres archivos de cada uno y `Instalado en starter/.obsidian/plugins/...`.

Abre como vault `bootcamp/week-10-dataviewjs_y_templater/3-proyecto/starter` y confía en los plugins. Antes de activar DataviewJS, comprueba que no hay bloques que no conozcas:
```bash
grep -rln --include='*.md' '^```dataviewjs' starter
```
(sin salida)

**Settings → Dataview → Enable JavaScript queries**: activado. Si quieres usar `$=`, también **Enable inline JavaScript queries**. Comprueba:
```bash
jq -c . starter/.obsidian/community-plugins.json
jq .enableDataviewJs starter/.obsidian/plugins/dataview/data.json
```
Salida:
```text
["dataview","templater-obsidian"]
true
```

### Paso 2 — Configurar Templater

1. **Settings → Templater → Template folder location**: `templates`.
2. **Automatic jump to cursor**: activado.
3. **Settings → Core plugins → Templates**: apagado, para que nadie inserte una plantilla de Templater con el plugin equivocado (lab 01).

Comprueba:
```bash
jq -c '{templates_folder, auto_jump_to_cursor}' starter/.obsidian/plugins/templater-obsidian/data.json
jq .templates starter/.obsidian/core-plugins.json
```
Salida:
```text
{"templates_folder":"templates","auto_jump_to_cursor":true}
false
```

### Paso 3 — Las plantillas, a Templater

En cada plantilla de `templates/`:

1. `created: "{{date}}"` → `created: <% tp.date.now("YYYY-MM-DD") %>`, sin comillas.
2. `# {{title}}` → `# <% tp.file.title %>`, y debajo una línea con `<% tp.file.cursor() %>` donde quieras empezar a escribir.
3. En **Daily**, `created: <% tp.file.title %>`: la fecha de una daily es la de su título (teoría 02).

Comprueba:
```bash
grep -n '{{' starter/templates/*.md
grep -l '<%' starter/templates/*.md | wc -l
```
El primer comando no imprime nada; el segundo, 4 o más.

### Paso 4 — Una plantilla que pregunta y decide

Elige la plantilla del tipo de nota que más creas y haz que pregunte el dato que apuntaste en el Contexto:

- Si la respuesta es libre (un número, un nombre): `<% await tp.system.prompt("Pregunta", "valor por defecto") %>` en la línea de su property.
- Si es una de pocas opciones: un `suggester` dentro de un comando de ejecución, en la primera línea, terminado en `-%>`, y la variable donde la necesites (lab 02, pasos 6 y 7):
  ```markdown
  <%* const level = await tp.system.suggester(["Básico", "Intermedio", "Avanzado"], ["basic", "intermediate", "advanced"], true) -%>
  ---
  level: <% level %>
  ```

Usa también `<%*` para una decisión con `if` si tiene sentido en tu dominio. Prueba la plantilla creando una nota de verdad (la usarás en el paso 10) y comprueba que empieza por `---`:
```bash
grep -lE 'tp\.system\.(prompt|suggester)\(' starter/templates/*.md
grep -lF '<%*' starter/templates/*.md
```
Cada comando imprime al menos una plantilla.

### Paso 5 — Plantilla de carpeta para inbox/

1. Crea `templates/Inbox.md` a partir de la del lab 02 (paso 10), con las opciones de origen que tengan sentido en tu dominio.
2. **Settings → Templater → Trigger Templater on new file creation**: activado. **Template matching mode** → **Folder templates** → **Add folder template**: `inbox` → `templates/Inbox.md`.
3. Pulsa `Ctrl+N` (`Cmd+N` en macOS), responde las preguntas y comprueba la nota. Después procésala como cada semana: bórrala o pásala a `domain/` con la plantilla de su tipo.

Comprueba:
```bash
jq -c '{trigger_on_file_creation_mode, folder_templates}' starter/.obsidian/plugins/templater-obsidian/data.json
```
Salida:
```text
{"trigger_on_file_creation_mode":"folder","folder_templates":[{"folder":"inbox","template":"templates/Inbox.md"}]}
```

### Paso 6 — Tu función de Templater

1. **Settings → Templater → User scripts folder**: `scripts`.
2. Crea `starter/scripts/NOMBRE.js` desde la terminal (lab 05, paso 3) con la función que apuntaste en el Contexto. Nombre en inglés y `snake_case`; un comentario arriba que diga qué hace y qué recibe.
3. Llámala desde una plantilla: `<% tp.user.NOMBRE(...) %>`. Pruébala con un valor cuyo resultado conozcas y con uno inválido (lab 05, pasos 6 y 7).

Comprueba:
```bash
jq .user_scripts_folder starter/.obsidian/plugins/templater-obsidian/data.json
ls starter/scripts
grep -n 'tp\.user\.' starter/templates/*.md
```
Algo como:
```text
"scripts"
season.js
starter/templates/Daily.md:7:Estación: [season:: <% tp.user.season(tp.file.title) %>]
```

### Paso 7 — Ningún comando suelto

```bash
grep -rlF --include='*.md' --exclude-dir=templates '<%' starter
```
(sin salida)

Si sale alguna nota, ábrela y usa **Templater: Replace templates in the active file** (lab 04, paso 3).

### Paso 8 — Dos preguntas en DataviewJS

En el panel de la semana 09 (o en otra nota de `maps/`), añade dos secciones `##` con tus dos preguntas del Contexto, escritas como pregunta, y debajo de cada una su bloque `dataviewjs`. Al menos uno usa `dv.pages` y dibuja con `dv.table` (lab 03, pasos 6, 8 y 9). Cada bloque, en dos frases antes del código, dice por qué no es DQL.

Comprueba:
```bash
vaultcheck blocks starter --lang dataviewjs --folder maps | jq -r '.file' | sort | uniq -c
```
Algo como:
```text
      2 maps/Panel del dominio.md
```

### Paso 9 — Una vista reutilizable

1. Elige un bloque que tenga sentido en muchas notas del mismo tipo: las entradas del diario que la enlazan, las notas hermanas con el mismo tag, una ficha con sus properties.
2. Escríbelo en `starter/views/NOMBRE/view.js` usando `dv.current()` y, si necesita parámetros, `input` (lab 05, pasos 8 y 9).
3. Llámalo desde al menos 2 notas de `domain/` con `await dv.view("views/NOMBRE", {...})`. Si tiene sentido para todas las notas de un tipo, añádelo también a su plantilla.

Comprueba:
```bash
vaultcheck blocks starter --lang dataviewjs | jq -r 'select(.code | test("dv\\.view")) | .file'
```
Al menos 2 notas fuera de `templates/`.

### Paso 10 — Dos notas más y Home

1. Crea al menos 2 notas nuevas en `domain/` con tus plantillas de Templater (`Alt+E` o **Templater: Create new note from template**), con contenido propio y enlazadas desde un MOC.
2. En **## Cómo está organizado** de Home, un párrafo: qué hace Templater en tu vault, qué pregunta cada plantilla, qué hay en `scripts/` y `views/`, y por qué DataviewJS está activado en este vault.

Comprueba:
```bash
vaultcheck notes starter --folder domain
vaultcheck require-props starter --folder domain --keys type,status,created
```
La primera línea debe ser 19 o más; la segunda, que todas tienen las tres properties.

### Paso 11 — Verificar

```bash
vaultcheck broken-links starter --strict
```
Salida:
```text
sin enlaces rotos
```
Sal del laboratorio (`exit`) y, en la raíz del repositorio:
```bash
./scripts/verificar-semana.sh 10
```
Tras las líneas `Container ... Created` de Docker:
```
Semana 10 — DataviewJS y Templater

  ✅ Home.md viene de la semana 09, sin marcadores TODO
  ✅ Dataview sigue instalado con la versión fijada 0.5.68
  ✅ Templater instalado en .obsidian/plugins/templater-obsidian/ con la versión fijada 2.26.0
  ✅ Dataview y Templater están activados en community-plugins.json
  ✅ DataviewJS está activado en los ajustes de Dataview
  ✅ Templater usa templates/ como carpeta de plantillas
  ✅ Al menos 4 plantillas de templates/ tienen comandos de Templater (<% ... %>)
  ✅ Una plantilla pregunta al crear la nota (tp.system.prompt o tp.system.suggester)
  ✅ Una plantilla tiene un comando de ejecución (<%* ... %>)
  ✅ Hay una plantilla de carpeta (Folder templates) y su plantilla existe
  ✅ La carpeta de scripts de Templater tiene un .js y una plantilla lo llama con tp.user
  ✅ Fuera de templates/ ninguna nota tiene comandos de Templater sin ejecutar
  ✅ Una nota de maps/ tiene al menos 2 bloques dataviewjs
  ✅ Los bloques dataviewjs consultan con dv.pages y dibujan una tabla con dv.table
  ✅ Una vista de views/ se usa con dv.view en al menos 2 notas fuera de templates/
  ✅ domain/ tiene al menos 19 notas con type, status y created
  ✅ Ningún enlace interno roto, tampoco a encabezados ni bloques

17/17 comprobaciones superadas.
```

## Entrega

Haz commit de `3-proyecto/starter/` en tu fork y comparte el enlace con el instructor. En el commit van `templates/`, `scripts/`, `views/` y los `data.json` de los dos plugins; el `main.js` de cada plugin no. Quien clone tu vault reinstala los plugins con el Paso 1 y tiene que activar **Trigger Templater on new file creation** en su equipo: ese interruptor no viaja con el vault.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 05 — Scripts de usuario y vistas reutilizables](../2-practicas/lab-05-scripts-y-vistas/README.md) | [Rúbrica de evaluación](../rubrica-evaluacion.md) → |

[↑ Semana 10](../README.md)
