# Sync autohospedado con CouchDB

## Qué le falta a git

Git es una copia de seguridad con historia, pero no sincroniza: nada pasa hasta que tú haces commit, push y pull. Si escribes una nota en el móvil en el autobús, no llega al portátil hasta que alguien ejecute esos comandos, y el móvil no tiene terminal. Para eso hay dos caminos: pagar **Obsidian Sync** (teoría 04) o montar tu propio servidor. Esta semana montas el servidor.

## Las piezas

- **CouchDB** es una base de datos de documentos de Apache. Guarda documentos JSON, los habla por HTTP (`curl` basta para usarla) y sabe **replicarse**: dos bases CouchDB se ponen de acuerdo en qué documentos faltan a cada una.
- **Self-hosted LiveSync** es un plugin de comunidad (de «vorotamoroz») que hace de Obsidian un cliente de esa replicación. Parte cada nota en trozos, los guarda como documentos en CouchDB y los baja a los demás dispositivos.

![Los dispositivos cifran las notas con una frase de paso y se sincronizan con CouchDB, que nunca ve la frase](../0-assets/03-livesync-y-couchdb.svg)

Los dispositivos no se hablan entre sí: cada uno conversa con el servidor. Por eso el servidor debe estar encendido y alcanzable, aunque el vault de cada dispositivo funciona sin conexión y se pone al día cuando vuelve.

## Revisiones y conflictos

Cada documento de CouchDB lleva una **revisión** (`_rev`) tipo `2-c59dcafb…`: el número de cambios y una huella. Para modificar un documento tienes que decir sobre qué revisión lo haces; si otra persona lo cambió antes, CouchDB responde `409 conflict` y no sobrescribe nada.

Cuando dos dispositivos editan sin verse y luego replican, CouchDB **conserva las dos versiones** como ramas del documento y elige una como ganadora; la otra queda en `_conflicts`. Nada se pierde, pero alguien debe decidir cuál vale. LiveSync lo resuelve fusionando cuando puede y avisándote cuando no. Es la misma idea que un conflicto de git, con otro idioma.

## Qué tienes que configurar

| Ajuste | Qué es |
|---|---|
| **URI** | La dirección del servidor: `http://localhost:5984` para probar en tu equipo; `https://…` en un servidor real |
| **Username / Password** | Una cuenta de CouchDB. Mejor una por vault que la de administrador |
| **Database name** | La base donde vive este vault, por ejemplo `knowledge-vault` |
| **End-to-end encryption** y **Passphrase** | Cifra cada trozo **antes** de salir del dispositivo. Sin la frase, el servidor guarda bytes ilegibles |
| **Sync mode** | **LiveSync** (en cuanto cambia algo), **Periodic** (cada cierto tiempo) o solo manual |

Y tres ajustes **del servidor** sin los cuales el plugin falla sin explicar por qué (los trae `lab/couchdb/livesync.ini`):

- `single_node = true`: sin él, CouchDB no crea sus bases de sistema.
- `require_valid_user = true`: sin él, cualquiera que llegue al puerto lee tu vault.
- **CORS** con el origen `app://obsidian.md`: sin él, Obsidian (que es una aplicación web por dentro) no puede llamar al servidor y la conexión se rechaza.

## Lo que implica tener tu servidor

- **HTTPS en el móvil.** Los móviles exigen HTTPS con certificado válido. En un equipo propio, lo habitual es poner delante un proxy inverso (Caddy, Cloudflare Tunnel, Tailscale). Esta semana no lo montas: trabajas con `http://localhost`.
- **La frase de paso no se recupera.** Si la pierdes, los datos cifrados del servidor no se pueden leer. Guárdala en un gestor de contraseñas, no en el vault.
- **El servidor no es una copia de seguridad.** Si borras una nota en un dispositivo, el borrado se replica a todos. Tu copia de seguridad sigue siendo git (o una copia del volumen de CouchDB).
- **El servidor y los dispositivos deben hablar el mismo idioma:** actualiza el plugin en todos los dispositivos, no solo en uno.

## Local-first

Es la parte que más importa: tu vault **sigue siendo una carpeta de archivos Markdown** en cada dispositivo. CouchDB es solo el cartero. Si el servidor desaparece, no pierdes nada: cada dispositivo tiene sus archivos.

## Qué te llevas

- LiveSync replica tu vault a través de CouchDB; los dispositivos no se hablan entre sí.
- La frase de paso cifra antes de enviar y no la conoce el servidor.
- Sin `single_node`, sin usuario obligatorio y sin CORS, la configuración falla de formas poco claras.
- Sincronizar no es respaldar.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Ramas, remotos y conflictos](02-ramas-remotos-y-conflictos.md) | [Teoría — Elegir una estrategia de sincronización](04-elegir-una-estrategia.md) → |

[↑ Semana 13](../README.md)
