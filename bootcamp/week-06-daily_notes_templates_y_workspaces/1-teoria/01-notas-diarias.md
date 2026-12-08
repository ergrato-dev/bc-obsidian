# Notas diarias: un registro con fecha

## Qué es una daily note

Una **daily note** es una nota por día, con la fecha como nombre: `2026-12-07.md`. El core plugin **Daily notes** la crea o la abre con un solo comando, **Daily notes: Open today's daily note**, así que escribir en ella no exige decidir nada: ni título, ni carpeta, ni tipo.

Eso la hace distinta de una nota del dominio. Una nota de `domain/` trata **una idea** y la vas mejorando con el tiempo. Una daily note trata **un día**: qué hiciste, qué observaste, qué te quedó pendiente. Cuando el día termina, la nota queda cerrada.

![Cinco daily notes en una línea de tiempo enlazan a notas del dominio; las flechas de vuelta muestran que cada nota del dominio ve en sus backlinks los días en que apareció](../0-assets/01-diario-y-dominio.svg)

## Diario y dominio, conectados por enlaces

El valor de un diario no está en releerlo día a día, sino en lo que enlaza. Si escribes:

~~~markdown
- [[Júpiter]] con los [[Binoculares 10x50]]: tres lunas a un lado, una al otro.
~~~

el panel **Backlinks** de **Júpiter** mostrará ese día. Con el tiempo, cada nota del dominio acumula su historial de observación sin que lo escribas en ella. Por eso una daily note sin enlaces es casi inútil para el vault: es texto con fecha que nadie volverá a encontrar.

El diario también alimenta el dominio en sentido contrario. Si un día aprendes algo que merece nota propia, la sección **Para revisar** de la daily note te recuerda qué nota cambiar o qué captura procesar.

## La configuración en disco

En **Settings → Daily notes** hay tres ajustes principales:

| Ajuste | Qué decide | Valor en `knowledge-vault` |
|---|---|---|
| **Date format** | El nombre del archivo, en tokens de Moment.js | `YYYY-MM-DD` |
| **New file location** | La carpeta donde se crea | `journal` |
| **Template file location** | La plantilla que se aplica al crearla | `templates/Daily` |

Obsidian los guarda en `.obsidian/daily-notes.json`:

~~~json
{
  "folder": "journal",
  "format": "YYYY-MM-DD",
  "template": "templates/Daily",
  "autorun": false
}
~~~

`autorun` corresponde a **Open daily note on startup**. Si un ajuste conserva su valor por defecto, la clave puede no aparecer.

## Por qué `YYYY-MM-DD`

- **Ordena solo.** Año, mes y día, de mayor a menor: el orden alfabético de la carpeta es el orden cronológico. `DD-MM-YYYY` pondría juntos todos los días 07 de cualquier mes.
- **Es el formato de las properties.** Una property de tipo **Date** se guarda como `2026-12-07`. Con Daily notes activo, esa fecha se convierte en un enlace a la daily note del mismo día.
- **Es estable.** El plugin busca la nota por su nombre. Si cambias el formato, deja de reconocer las notas anteriores y crea otras nuevas con el formato nuevo.

El formato admite barras: `YYYY/MM/YYYY-MM-DD` crea subcarpetas por año y mes. En un vault personal una carpeta plana suele bastar; la búsqueda y los enlaces encuentran cualquier día.

## Moverte por el diario

| Comando | Qué hace |
|---|---|
| **Daily notes: Open today's daily note** | Abre la nota de hoy o la crea |
| **Daily notes: Open previous daily note** | Salta a la nota anterior que exista |
| **Daily notes: Open next daily note** | Salta a la siguiente que exista |

Los dos últimos ordenan por el nombre del archivo y se saltan los días sin nota. Para crear la nota de un día pasado basta con crear un archivo con ese nombre en `journal/`.

## Ideas clave

- Una daily note es un registro con fecha; una nota del dominio es una idea que se mejora.
- El diario vale por sus enlaces: los backlinks convierten los días en el historial de cada nota.
- `YYYY-MM-DD` ordena, coincide con las properties de fecha y no se cambia a mitad de camino.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Semana 06 — Daily notes, templates y workspaces](../README.md) | [Teoría — Plantillas y variables](02-plantillas.md) → |

[↑ Semana 06](../README.md)
