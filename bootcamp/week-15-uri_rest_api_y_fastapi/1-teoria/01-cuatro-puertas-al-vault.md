# Cuatro puertas al vault

Hasta ahora has trabajado con el vault desde dos sitios: la ventana de Obsidian y la terminal (`cat`, `jq`, `vaultcheck`, git). Esta semana aprendes a que **otros programas** lo usen: un atajo del sistema, un script, un agente de IA o tu propia API. Antes de elegir herramienta, conviene ver las cuatro puertas que tiene un vault y qué deja pasar cada una.

![Cuatro puertas al vault: archivos, URI, CLI y Local REST API con MCP, de la que menos necesita Obsidian a la que más puede hacer](../0-assets/01-cuatro-puertas-al-vault.svg)

## Puerta 1: los archivos

El vault es una carpeta de archivos Markdown. Cualquier programa que lea texto puede leerlo, **sin Obsidian abierto**. Es la puerta de git, de Quartz, de `vaultcheck` y del indexador que escribirás en el proyecto.

Lo que no tiene: nada de lo que Obsidian calcula. Los backlinks, la resolución de `[[Luna]]` a `domain/Luna.md` o los tags de todo el vault no están escritos en ningún archivo. Si los quieres, los calculas tú (eso hace `scripts/vaultcheck`) o se los pides a Obsidian por otra puerta.

## Puerta 2: URI `obsidian://`

Un enlace del tipo `obsidian://open?vault=trabajo&file=domain%2FLuna` abre esa nota en Obsidian. Funciona desde el navegador, un lanzador, un correo o una nota de otra app. Es **de un solo sentido**: Obsidian obedece, pero no te devuelve nada. Sirve para *llevar a alguien* a una nota, no para leerla.

## Puerta 3: la Obsidian CLI

Desde la versión 1.12 del instalador, Obsidian trae un comando `obsidian` para la terminal: `obsidian daily:append content="..."`, `obsidian search query="..."`, `obsidian tags counts`. A diferencia de la URI, **devuelve texto**, así que se puede combinar con `grep` o `jq`. Necesita la app abierta (si no lo está, la abre) y solo funciona en el mismo equipo.

## Puerta 4: Local REST API y MCP

El community plugin **Local REST API with MCP** abre un servidor HTTPS en tu equipo (`https://127.0.0.1:27124`). Con una API key puedes leer una nota con sus properties, tags y backlinks ya calculados, buscar, ejecutar comandos de Obsidian o editar solo un encabezado. El mismo plugin habla **MCP** (Model Context Protocol), el protocolo con el que los agentes de IA usan herramientas externas: un agente conectado a `/mcp/` puede leer y escribir tu vault.

Es la puerta más potente y la más peligrosa: la API key da acceso a **todo** el vault.

## Comparación

| Puerta | Necesita Obsidian abierto | Devuelve datos | Sabe de enlaces y backlinks | Desde otro equipo |
|---|---|---|---|---|
| Archivos | No | Sí (texto) | No, se calculan | Con git o sync |
| URI | Sí (la abre) | No | — | No |
| CLI | Sí (la abre) | Sí | Sí | No |
| Local REST API / MCP | Sí | Sí (JSON) | Sí | No por defecto (escucha en 127.0.0.1) |

## Y una quinta: tu propia API

Las puertas 2 a 4 dependen de que Obsidian esté abierto en tu equipo. Si quieres consultar el vault desde un servidor, otra persona o una app que funcione con el portátil cerrado, necesitas algo que **no dependa de Obsidian**: leer los archivos (puerta 1), guardar lo que significan en una base de datos y servirlo por HTTP. Eso construyes en el proyecto: un índice en **PostgreSQL** y una API con **FastAPI** que, para cada nota, devuelve también su URI `obsidian://` para volver a ella en la app.

## Cómo elegir

- ¿Quieres **abrir** una nota desde fuera? URI.
- ¿Un **script** en tu equipo que añada una línea al diario o liste tareas? CLI.
- ¿Un **agente de IA** o una extensión del navegador que lea y edite con lo que Obsidian sabe? Local REST API o MCP.
- ¿Consultas **sin Obsidian**, desde otro sitio o con SQL? Los archivos, más un índice propio.

Todas terminan en lo mismo: archivos en disco. Por eso cada cambio que hagas esta semana por cualquier puerta lo compruebas con `cat` o `vaultcheck`, como siempre.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Semana 15 — URI, CLI, Local REST API, MCP y FastAPI](../README.md) | [Teoría — Obsidian URI y Obsidian CLI](02-obsidian-uri-y-cli.md) → |

[↑ Semana 15](../README.md)
