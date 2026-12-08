# Community plugins: código de otros en tu vault

## Más allá de los core plugins

Hasta ahora todo lo que usaste viene con Obsidian: Bases, Canvas, Daily notes, Templates. Son **core plugins**, escritos y mantenidos por el equipo de Obsidian. Los **community plugins** los escriben otras personas y los publican en un directorio común; hay miles. Esta semana usas el más conocido, **Dataview**, que convierte tus notas en una base de datos que consultas con un lenguaje propio.

## Por qué vienen apagados

Un community plugin es un programa en JavaScript que Obsidian ejecuta con los mismos permisos que la aplicación: puede leer y borrar cualquier archivo de tu equipo, no solo los del vault, y conectarse a internet. Obsidian no puede limitar lo que hace un plugin. Escanea automáticamente cada versión en busca de vulnerabilidades y malware y publica el resultado en la ficha del plugin (*safety scorecard*), pero solo revisa a mano los plugins populares, destacados o denunciados. Un escaneo limpio ayuda; no garantiza nada.

Por eso un vault nuevo arranca en **Restricted mode**: los community plugins están desactivados. Para usarlos, **Settings → Community plugins → Turn on community plugins**. Antes de instalar uno, mira:

- **Quién lo mantiene** y cuándo publicó la última versión. Un plugin abandonado puede romperse con una actualización de Obsidian.
- **Cuánta gente lo usa** (descargas) y si su repositorio de GitHub responde a los issues.
- **Qué necesita**. Un plugin de tablas no debería pedirte una clave de API ni conectarse a un servidor.
- **Su scorecard** en la ficha del directorio: el resultado del escaneo automático.

Cuando abres un vault de otra persona que trae plugins, Obsidian te pregunta si confías en su autor antes de ejecutarlos. Si dudas, ábrelo en Restricted mode.

## Un plugin son archivos en disco

![La carpeta .obsidian/plugins/dataview con main.js, styles.css, manifest.json y data.json, y la lista community-plugins.json; el código se reinstala y la configuración va a git](../0-assets/01-plugin-en-disco.svg)

Cada plugin vive en `.obsidian/plugins/<id>/`, donde `<id>` es su identificador (`dataview`):

| Archivo | Qué es |
|---|---|
| `main.js` | El código del plugin |
| `manifest.json` | `id`, `name`, `version` y la versión mínima de Obsidian (`minAppVersion`) |
| `styles.css` | Estilos propios (opcional) |
| `data.json` | Tus ajustes. Aparece al cambiar el primero |

Instalar no es activar. La lista de plugins **activados** es `.obsidian/community-plugins.json`, un array de ids: `["dataview"]`. Un plugin cuya carpeta existe pero que no está en la lista no se carga.

## Instalar con versión fijada

El botón **Browse** de **Settings → Community plugins** busca un plugin, y **Install** baja **siempre la última versión**. No puedes elegir otra ni comprobar qué descargaste. En este bootcamp no se instala nada en su última versión ni en una con menos de 7 días (`docs/stack-versions.md`): un paquete comprometido suele publicarse y retirarse en pocos días.

Por eso instalas desde la terminal:

1. Bajas `main.js`, `manifest.json` y `styles.css` de la **release** de GitHub de la versión fijada (Dataview **0.5.68**).
2. Compruebas su **SHA-256** con `sha256sum -c`. Un hash es una huella del archivo: si cambia un solo byte, cambia entero. Si no coincide con el publicado en `docs/stack-versions.md`, no lo instalas.
3. Copias los archivos a `.obsidian/plugins/dataview/` y añades `"dataview"` a `community-plugins.json`.

El lab 01 lo hace a mano; después, `./scripts/instalar-plugin.sh dataview VAULT` repite los tres pasos y se detiene si un hash falla.

## Actualizar, desactivar y quitar

- **Check for updates**, en **Settings → Community plugins**, instala la última versión de todo. No lo uses aquí: para subir de versión, actualiza `docs/stack-versions.md` y el script, y reinstala.
- Desactivar el interruptor quita el id de `community-plugins.json` y deja la carpeta.
- **Uninstall** borra la carpeta, con su `data.json`.

## Qué va a git

Tus ajustes y la lista de plugins son configuración del vault: van en el commit. El código del plugin no: es de otra persona, pesa más de 2 MB y se reproduce con la versión y el hash. Los starters de esta semana ignoran `.obsidian/plugins/*/main.js` y `styles.css` en `.gitignore`. Quien clona tu vault reinstala el plugin con el script y obtiene exactamente los mismos archivos.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Semana 09 — Community plugins y Dataview](../README.md) | [Teoría — Dataview y su lenguaje de consultas](02-dataview-y-dql.md) → |

[↑ Semana 09](../README.md)
