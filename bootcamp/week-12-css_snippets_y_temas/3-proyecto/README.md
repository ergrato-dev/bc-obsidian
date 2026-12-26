# Proyecto Semana 12 — Tema propio del vault con CSS snippets

⏱ Duración estimada: 4 h

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Declara el uso de IA.** Tu entrega incluye un archivo `USO-IA.md`, también si no usaste IA. Sin él
> no se evalúa. Copia la [plantilla](../../../docs/plantillas/USO-IA.md) y lee la [política de uso de IA](../../../docs/uso-de-ia.md).
<!-- uso-ia:fin -->

## Objetivo

Dar a tu `knowledge-vault` un aspecto propio y consistente: un tema con la paleta de tu dominio, dos o más snippets que la usan, y un callout, una clase y un estilo de tags que sirven a tus notas de verdad.

## Contexto

- Antes de abrir Obsidian, apunta tres cosas de tu dominio:
  1. **Una paleta de tres colores** que tenga sentido en él: el mar y la espuma para el buceo, el cobre y el ámbar para la herrería, el verde de las hojas para un huerto. Más un fondo oscuro y otro claro.
  2. **Qué notas se parecen** y merecen una clase (`ficha`, `receta`, `especie`…): dos tipos de nota que ya tengas, no un tipo por nota.
  3. **Qué anotas a menudo** que merezca un callout propio, con su propio nombre en inglés y en minúsculas (`observation`, `tasting`, `check`).
- Los labs usan astronomía; tu proyecto usa tu dominio. Copiar `Astro Night`, los colores del lab o el callout `observation` con otro nombre no cuenta para la calidad.
- El nombre del tema es el de su carpeta y el de su `manifest.json`: elígelo una vez.

## Requisitos

| # | Requisito | Lo comprueba |
|---|---|---|
| 1 | Los cuatro plugins de las semanas 09 a 11 siguen activados | autograding |
| 2 | Un tema en `.obsidian/themes/` con `manifest.json` (su `name` es el de la carpeta) y `theme.css`, activado con `cssTheme` | autograding |
| 3 | `theme.css` válido, con `--background-primary` en `.theme-dark` y en `.theme-light` y al menos 3 variables `--vault-*` | autograding |
| 4 | Al menos 2 snippets válidos; se usan al menos 3 variables `--vault-*` y todas están declaradas | autograding |
| 5 | Cada snippet está en `enabledCssSnippets` y cada nombre de la lista tiene su archivo | autograding |
| 6 | Al menos 2 notas con `cssclasses` y cada clase usada tiene regla en el CSS | autograding |
| 7 | Un callout propio con color e icono, usado en una nota; una regla para tags por jerarquía | autograding |
| 8 | Ningún tema ni snippet pide recursos a internet | autograding |
| 9 | Un color de acento elegido en **Settings → Appearance → Accent color** | autograding |
| 10 | Al menos 21 notas en `domain/` con `type`, `status` y `created`; sin enlaces rotos | autograding |
| 11 | La paleta y las clases sirven a tu dominio, se leen bien en los dos modos y Home explica el aspecto | instructor |

## Paso a paso

### Paso 0 — Traer tu vault de la semana 11

En la raíz del repositorio:
```bash
cp -a bootcamp/week-11-tasks_quickadd_y_captura/3-proyecto/starter/Home.md \
      bootcamp/week-11-tasks_quickadd_y_captura/3-proyecto/starter/domain \
      bootcamp/week-11-tasks_quickadd_y_captura/3-proyecto/starter/maps \
      bootcamp/week-11-tasks_quickadd_y_captura/3-proyecto/starter/attachments \
      bootcamp/week-11-tasks_quickadd_y_captura/3-proyecto/starter/journal \
      bootcamp/week-11-tasks_quickadd_y_captura/3-proyecto/starter/templates \
      bootcamp/week-11-tasks_quickadd_y_captura/3-proyecto/starter/scripts \
      bootcamp/week-11-tasks_quickadd_y_captura/3-proyecto/starter/views \
      bootcamp/week-12-css_snippets_y_temas/3-proyecto/starter/
cp bootcamp/week-11-tasks_quickadd_y_captura/3-proyecto/starter/.obsidian/*.json \
   bootcamp/week-12-css_snippets_y_temas/3-proyecto/starter/.obsidian/
for p in dataview templater-obsidian obsidian-tasks-plugin quickadd; do
  mkdir -p bootcamp/week-12-css_snippets_y_temas/3-proyecto/starter/.obsidian/plugins/$p
  cp bootcamp/week-11-tasks_quickadd_y_captura/3-proyecto/starter/.obsidian/plugins/$p/data.json \
     bootcamp/week-12-css_snippets_y_temas/3-proyecto/starter/.obsidian/plugins/$p/
done
```
(sin salida)

Esto sobrescribe el `appearance.json` del starter con el de la semana 11, que es lo que quieres. Abre la terminal del laboratorio (`docker compose run --rm lab`) y, dentro, reinstala los plugins:
```bash
cd bootcamp/week-12-css_snippets_y_temas/3-proyecto
for p in dataview templater-obsidian obsidian-tasks-plugin quickadd; do ../../../scripts/instalar-plugin.sh $p starter | tail -1; done
```
Salida: cuatro líneas `Instalado en starter/.obsidian/plugins/...`.

Abre como vault `bootcamp/week-12-css_snippets_y_temas/3-proyecto/starter` y confía en los plugins. Esta semana no instalas nada más.

### Paso 1 — La carpeta del tema

Elige el nombre de tu tema (el ejemplo usa `Mi Tema`; el tuyo debe ser otro). Crea `starter/.obsidian/themes/Mi Tema/manifest.json` con el `name` igual al de la carpeta:
```json
{
  "name": "Mi Tema",
  "version": "1.0.0",
  "minAppVersion": "1.15.0",
  "author": "Tu nombre"
}
```
Crea también un `theme.css` vacío en esa carpeta y comprueba:
```bash
for d in starter/.obsidian/themes/*/; do jq -c '{name, version}' "$d/manifest.json"; ls "$d"; done
```
Algo como:
```text
{"name":"Mi Tema","version":"1.0.0"}
manifest.json  theme.css
```

### Paso 2 — Activarlo y elegir el acento

Reinicia Obsidian. **Settings → Appearance → Themes**: elige tu tema. **Accent color**: elige uno de tu paleta. Comprueba:
```bash
jq -c '{cssTheme, accentColor}' starter/.obsidian/appearance.json
```
Algo como:
```text
{"cssTheme":"Mi Tema","accentColor":"#a882ff"}
```
Necesitas `cssTheme` con el nombre de tu carpeta y `accentColor` con seis cifras hexadecimales.

### Paso 3 — La paleta del tema

En `theme.css` escribe tu paleta: al menos **tres variables `--vault-*`** de tu dominio en `body`, y los fondos de los dos modos en `.theme-dark` y `.theme-light` (lab 02, pasos 2 y 3). Antes de decidir los fondos, mide el contraste del texto por defecto con cada uno (`#dadada` en oscuro y `#222222` en claro) con `scripts/contraste.sh`: tiene que dar **4.5 o más**.

Comprueba:
```bash
vaultcheck css "starter/.obsidian/themes/Mi Tema/theme.css" | jq -c '{errors, declares}'
```
Algo como:
```text
{"errors":[],"declares":["--background-primary","--background-secondary","--vault-accent","--vault-link","--vault-note","--vault-surface"]}
```
`errors` vacío, `--background-primary` y al menos tres `--vault-*`. Abre una nota en **Dark** y en **Light**: las dos se leen bien.

### Paso 4 — Dos snippets que usan la paleta

Crea al menos **dos** snippets en `starter/.obsidian/snippets/`, cada uno con un propósito: uno para las notas de una clase (paso 6) y otro para el callout y los tags (paso 7). Usa tus variables con `var()`, no los colores escritos de nuevo. Cada archivo lleva un comentario que diga **para qué** sirve.

Comprueba que son válidos y que nada se lee sin declarar:
```bash
for f in starter/.obsidian/snippets/*.css; do vaultcheck css "$f" | jq -c '{file, errors, uses}'; done
for f in starter/.obsidian/themes/*/theme.css starter/.obsidian/snippets/*.css; do vaultcheck css "$f"; done | jq -s -r '[.[].declares[]] as $d | .[] | .file as $f | .uses[] | select(startswith("--vault-")) | select(. as $u | $d | index($u) | not) | "\($f): \(.)"'
```
La primera tanda: un JSON por snippet con `errors` vacío y, entre todos, al menos tres `--vault-*` en `uses`. El segundo comando no imprime nada.

### Paso 5 — Activarlos

**Settings → Appearance → CSS snippets → Reload snippets** y activa cada uno. Comprueba:
```bash
jq -c .enabledCssSnippets starter/.obsidian/appearance.json
ls starter/.obsidian/snippets
```
Algo como:
```text
["fichas","observaciones"]
fichas.css  observaciones.css
```
Cada `.css` de la carpeta, sin la extensión, debe estar en la lista, y cada nombre de la lista debe tener su archivo (lab 04, fallos 5 y 6).

### Paso 6 — Una clase para tus notas

Pon `cssclasses` en al menos **dos** notas de `domain/` (lo ideal: todas las de un tipo, y lo mejor, en su plantilla de la semana 10 para que las nuevas nazcan con ella) y escribe la regla en un snippet. Comprueba:
```bash
vaultcheck cssclasses starter
vaultcheck css starter/.obsidian/snippets/*.css | jq -r '.classes[]' | sort -u
```
Algo como:
```text
domain/Luna.md	ficha
domain/Saturno.md	ficha
callout
ficha
tag
```
Cada clase de la primera tanda debe aparecer en la segunda (lab 03, paso 7).

### Paso 7 — Un callout propio y los tags

Define un callout con `--callout-color` y `--callout-icon` (un icono de [lucide.dev](https://lucide.dev)), úsalo en al menos una nota con `> [!tu-tipo] Título`, y escribe una regla `a.tag[href^="#tu-prefijo/"]` para los tags de una jerarquía. Comprueba:
```bash
vaultcheck css starter/.obsidian/snippets/*.css | jq -r '.rules[].selector'
grep -rn '\[!observation\]' starter --include='*.md'
```
Algo como (con tu propio tipo de callout y tu propio prefijo de tags):
```text
.ficha table
.ficha th
.callout[data-callout="observation"]
a.tag[href^="#type/"]
starter/domain/Luna.md:23:> [!observation] Terminador
```
Mira el callout y un tag en la vista de lectura, en **Dark** y en **Light**.

### Paso 8 — Nada de internet

```bash
grep -rnE '@import|url\(\s*["'"'"']?https?:' starter/.obsidian/themes starter/.obsidian/snippets
```
(sin salida) Si imprime algo, cambia la fuente o la imagen por algo que ya tengas (lab 04, paso 8).

### Paso 9 — Home y comprobación de las notas

En **Cómo está organizado** de Home, un párrafo nuevo, **Aspecto**: qué tema usa tu vault, qué hace cada snippet, qué clase y qué callout propios hay y para qué notas, y por qué los eliges. Comprueba:
```bash
vaultcheck notes starter --folder domain
vaultcheck require-props starter --folder domain --keys type,status,created
vaultcheck broken-links starter --strict
```
La primera línea debe ser 21 o más; la segunda, que todas tienen las tres properties; la tercera, `sin enlaces rotos`.

### Paso 10 — Verificar

Sal del laboratorio (`exit`) y, en la raíz del repositorio:
```bash
./scripts/verificar-semana.sh 12
```
Tras las líneas `Container ... Created` de Docker:
```
Semana 12 — CSS snippets y temas
  ✅ Home.md viene de la semana 11, sin marcadores TODO
  ✅ Dataview, Templater, Tasks y QuickAdd siguen activados en community-plugins.json
  ✅ Hay un tema en .obsidian/themes/ con theme.css y un manifest.json cuyo name es el de su carpeta
  ✅ appearance.json activa ese tema con cssTheme
  ✅ El theme.css no tiene llaves sin cerrar, comentarios abiertos ni declaraciones rotas
  ✅ El tema da --background-primary a .theme-dark y a .theme-light
  ✅ El tema declara al menos 3 variables propias --vault-*
  ✅ Se usan al menos 3 variables --vault-* y todas están declaradas en el tema o en un snippet
  ✅ Hay al menos 2 snippets y ninguno tiene errores de sintaxis
  ✅ Cada snippet está en enabledCssSnippets y cada nombre de la lista tiene su archivo
  ✅ Al menos 2 notas usan cssclasses y cada clase usada tiene regla en el CSS
  ✅ Un callout propio tiene color e icono en el CSS y se usa en alguna nota
  ✅ Una regla estila los tags por su jerarquía (a.tag[href^="#..."])
  ✅ Ningún tema ni snippet pide recursos a internet (@import, url(http...))
  ✅ appearance.json guarda un color de acento elegido en Settings → Appearance
  ✅ domain/ tiene al menos 21 notas con type, status y created
  ✅ Ningún enlace interno roto, tampoco a encabezados ni bloques
17/17 comprobaciones superadas.
```

## Entrega

Haz commit de `3-proyecto/starter/` en tu fork y comparte el enlace con el instructor. En el commit van `.obsidian/themes/`, `.obsidian/snippets/`, `appearance.json`, `templates/`, las notas y los `data.json` de los plugins; el `main.js` de cada plugin no. Quien clone tu vault ve el mismo aspecto sin hacer nada más, porque todo está en texto dentro de `.obsidian/`; solo reinstala los plugins con el Paso 0.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 05 — Un tema propio](../2-practicas/lab-05-tema-propio/README.md) | [Rúbrica de evaluación](../rubrica-evaluacion.md) → |

[↑ Semana 12](../README.md)
