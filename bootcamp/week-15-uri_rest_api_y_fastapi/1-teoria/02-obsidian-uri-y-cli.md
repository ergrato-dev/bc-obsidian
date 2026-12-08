# Obsidian URI y Obsidian CLI

Las dos primeras puertas que no son archivos: una para **abrir** cosas en Obsidian desde cualquier sitio y otra para **pedirle cosas** desde la terminal.

## Obsidian URI

Al instalar Obsidian, el sistema operativo registra el esquema `obsidian://`. Cualquier enlace que empiece así lo abre Obsidian, igual que `mailto:` abre el correo. El formato es:

```text
obsidian://ACCION?parametro1=valor&parametro2=valor
```

| Acción | Qué hace | Parámetros principales |
|---|---|---|
| `open` | Abre un vault o una nota | `vault`, `file`, `paneType` |
| `new` | Crea una nota o añade texto a una existente | `vault`, `name` o `file`, `content`, `append`, `heading`, `silent` |
| `daily` | Abre o crea la daily note de hoy | `vault`, `append`, `content` |
| `search` | Abre la búsqueda con una consulta | `vault`, `query` |
| `choose-vault` | Abre el gestor de vaults | — |

- `vault` es el **nombre de la carpeta** del vault (o su ID).
- `file` es la ruta desde la raíz del vault; si es `.md`, la extensión se omite. `file=domain%2FLuna` abre `domain/Luna.md`.
- `paneType=tab` la abre en una pestaña nueva; `split`, al lado; `window`, en otra ventana.

### Codificar los valores

En una URI, algunos caracteres significan algo: `&` separa parámetros, `#` empieza un fragmento, `/` separa rutas y un espacio la corta. Por eso cada valor va **codificado con porcentajes**: el espacio es `%20`, la barra `%2F`, `#` es `%23` y una tilde se convierte en sus bytes UTF-8 (`ú` es `%C3%BA`). No lo hagas a mano: en el laboratorio, `jq -rn --arg s 'Mapa del cielo' '$s|@uri'` imprime `Mapa%20del%20cielo`, y en Python `urllib.parse.quote(valor, safe="")` hace lo mismo. El `safe=""` importa: sin él, Python deja la `/` sin codificar.

Para un encabezado, el `#` va dentro del valor de `file`, codificado: `file=domain%2FJ%C3%BApiter%23Lunas`.

### Sin escribirlas a mano

En una nota abierta: **More options** (los tres puntos) → **Copy Obsidian URL**. Copia la URI ya codificada. La usarás para comprobar las que generes tú.

### Seguridad

Una URI `new` con `content` escribe en tu vault, y `append` añade a notas que ya existen. Por eso el navegador pregunta antes de abrir Obsidian. No marques "abrir siempre" para enlaces que no generaste tú.

## Obsidian CLI

Desde el instalador 1.12, Obsidian incluye el comando `obsidian`. Se activa una vez: **Settings → General → Command line interface**, y se sigue el aviso para registrarlo en el sistema. Necesita la app abierta: si no lo está, el primer comando la abre.

```bash
obsidian vault=trabajo search query="Bortle"
obsidian vault=trabajo daily:append content="- Cielo despejado, Bortle 5"
obsidian vault=trabajo tags counts
obsidian vault=trabajo read file=Luna
```

- `vault=` va **antes** del comando. Sin él, usa el vault de la carpeta en la que estás o el activo.
- `file=Luna` resuelve el nombre como un wikilink; `path=domain/Luna.md` exige la ruta exacta.
- Un valor con espacios va entre comillas; un salto de línea dentro de `content` se escribe `\n`.
- `obsidian help` lista los comandos; `obsidian` sin nada abre una interfaz con autocompletado.

### URI o CLI

| | URI | CLI |
|---|---|---|
| Devuelve resultado | No | Sí, por la salida estándar |
| Se usa desde | Cualquier app que abra enlaces | Una terminal del mismo equipo |
| Bueno para | Enlaces en otras apps, accesos directos | Scripts y automatizaciones locales |

Las dos escriben a través de Obsidian, así que respetan sus ajustes: una nota creada con `new` y `name` cae en **Default location for new notes**, y la daily note usa tu plantilla. Lo compruebas en disco, como siempre: `cat journal/2026-12-08.md`.

### Desde el laboratorio

El contenedor del laboratorio no tiene Obsidian, así que estos comandos los ejecutas en la terminal **de tu equipo** (en Windows, en PowerShell: el `obsidian` registrado es el de Windows). El laboratorio sí sirve para **generar** URIs (`jq`) y comprobar el resultado en disco.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Cuatro puertas al vault](01-cuatro-puertas-al-vault.md) | [Teoría — Local REST API, MCP y agentes](03-local-rest-api-mcp-y-agentes.md) → |

[↑ Semana 15](../README.md)
