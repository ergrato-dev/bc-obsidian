# Qué es Obsidian y qué significa local-first

## Qué es

Obsidian es una aplicación de escritorio y móvil para escribir y conectar notas. Cada nota es un **archivo Markdown** (`.md`), es decir, texto plano con unas marcas mínimas de formato (`#` para un título, `**` para negrita). Obsidian no guarda tus notas en una base de datos propia: las lee y las escribe directamente en una carpeta de tu disco.

A esa carpeta se le llama **vault** (bóveda). Un vault es solo eso: una carpeta con archivos dentro. Puedes tener varios vaults (uno personal y otro de trabajo, por ejemplo) y cada uno funciona por separado.

## Local-first: qué cambia para ti

"Local-first" quiere decir que la fuente de verdad de tus notas está en tu equipo, no en un servidor. Tiene tres consecuencias prácticas:

| Consecuencia | Qué significa en el día a día |
|---|---|
| Funciona sin conexión | Escribes, buscas y enlazas notas sin internet ni cuenta |
| Formato abierto | Puedes abrir cualquier nota con otro editor (VS Code, Bloc de notas, `cat`) y se lee igual |
| Tú controlas la copia | Haces backup copiando la carpeta; nadie puede cerrarte el acceso |

![Obsidian lee y escribe archivos Markdown en una carpeta del disco; otros programas pueden abrir esa misma carpeta](../0-assets/01-modelo-local-first.svg)

El diagrama muestra la idea central de la semana: **Obsidian es una ventana sobre una carpeta**. Si creas una nota en Obsidian, aparece un archivo nuevo en el disco. Si editas ese archivo desde la terminal, Obsidian muestra el cambio al instante. Si borras la carpeta, las notas desaparecen: no hay otra copia escondida.

## Qué aporta Obsidian sobre un editor de texto

Si las notas son archivos de texto, ¿para qué Obsidian? Porque entiende las **relaciones** entre ellos:

- **Enlaces internos** entre notas (`[[Otra nota]]`) que se actualizan solos si renombras la nota (semana 03).
- **Backlinks**: ves qué notas apuntan a la que estás leyendo, sin mantener esa lista a mano (semana 03).
- **Properties**: datos estructurados al principio de la nota que luego puedes filtrar (semana 04).
- **Búsqueda, Canvas, Bases, plantillas** y una API de plugins para todo lo demás (semanas 06 en adelante).

## Licencia y precio

La aplicación es gratuita para uso personal y comercial, pero **no es de código abierto**. Tiene dos servicios de pago opcionales: **Sync** (sincronización cifrada entre dispositivos) y **Publish** (publicar notas como sitio web). En este bootcamp los estudias en teoría y practicas con alternativas libres: Git y CouchDB para sincronizar (semana 13) y Quartz para publicar (semana 14).

## Qué no es Obsidian

- **No es un editor colaborativo en tiempo real** como Google Docs: dos personas editando el mismo archivo a la vez generan conflictos.
- **No es un gestor de contraseñas**: todo está en texto plano. Nunca guardes claves ni tokens en una nota.
- **No es una base de datos**: puede consultar tus notas (semanas 08 y 09), pero los datos siguen siendo texto.

## Ideas clave

- Un vault es una carpeta; una nota es un archivo `.md`.
- Obsidian no guarda una copia de tus notas: lee y escribe los archivos del disco.
- Lo que Obsidian añade son relaciones (enlaces, backlinks, properties) y herramientas para recorrerlas.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Semana 01 — Vault, interfaz y configuración](../README.md) | [Teoría — Instalación y vaults](02-instalacion-y-vaults.md) → |

[↑ Semana 01](../README.md)
