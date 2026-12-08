# Elegir una estrategia de sincronización

## Cuatro opciones

| | Git | LiveSync + CouchDB | Obsidian Sync | Carpeta en la nube |
|---|---|---|---|---|
| Qué es | Historia de commits, a mano | Replicación continua con tu servidor | El servicio de pago de Obsidian | Dropbox, iCloud, Syncthing… sobre la carpeta |
| Cuándo llega un cambio | Cuando haces commit y push | En segundos | En segundos | En segundos o minutos |
| Historial de versiones | Todo, sin límite | Solo lo que el servidor guarda | Sí, durante un tiempo limitado | Depende del servicio |
| Móvil | Incómodo | Sí, con HTTPS | Sí | Según el sistema |
| Quién lo opera | Nadie, o GitHub | Tú | Obsidian | El proveedor |
| Coste | Gratis | Tu servidor y tu tiempo | De pago | Gratis o de pago |

**Obsidian Sync** y **Obsidian Publish** son servicios de pago de Obsidian: sincronizan con cifrado de extremo a extremo y publican un sitio, respectivamente. Aquí solo se explican; los labs usan alternativas libres. Publish tiene su contraparte libre en la semana 14 (Quartz).

## Cuál usar

No hay una respuesta única, pero sí un criterio por pregunta:

1. **¿Solo escribes en un equipo y quieres historia?** Git, con un remoto como copia de seguridad.
2. **¿Escribes en varios dispositivos, incluido el móvil, y quieres controlar tus datos?** LiveSync, y git además como copia con historia.
3. **¿No quieres operar nada?** Obsidian Sync, y aceptas pagar.
4. **¿Una carpeta en la nube?** Funciona, pero los conflictos aparecen como archivos duplicados («nota (conflicted copy).md») y no hay forma de saber cuál es la buena; y las nubes pueden sincronizar a medias la carpeta `.obsidian/` mientras Obsidian la escribe.

Esta semana usas las dos primeras juntas, porque se complementan:

- **LiveSync** mueve tus notas entre dispositivos al instante.
- **Git** guarda fotos con nombre del vault y es tu copia de seguridad con historia.

## Reglas para combinarlas sin romper nada

1. **Un solo mecanismo por tipo de dato.** Dos mecanismos de sincronización continua sobre la misma carpeta (LiveSync y una carpeta en la nube, por ejemplo) se pelean: cada uno cree que el otro cambió el archivo y acaban duplicándolo.
2. **Git no es un mecanismo de sincronización continua**, así que convive con LiveSync. Pero la carpeta `.git/` no debe ser sincronizada por nada que no sea git: tiene millones de archivos pequeños y se corrompe fácil. Haz git en **un** dispositivo, el principal.
3. **Los secretos no van a ningún sitio sin cifrar.** La contraseña de CouchDB vive en `data.json` del plugin: fuera de git (`.gitignore`), y fuera de cualquier carpeta en la nube.
4. **Prueba la restauración.** Una copia de seguridad que nunca has restaurado es una esperanza. El proyecto lo hace: clonas tu remoto en una carpeta nueva y compruebas que es un vault completo.

## Qué ve cada capa

Con **LiveSync cifrado**, el servidor ve bytes. Con **git** sobre un remoto de otra persona (GitHub), esa persona ve tus notas **en claro**: usa un repositorio privado y no pongas en las notas nada que no pondrías en una carta que puede leer otro. Un remoto en tu propia máquina o en tu servidor, como el de los labs, no tiene ese problema.

## Qué te llevas

- LiveSync sincroniza; git respalda. Cada uno hace lo suyo.
- Un solo mecanismo continuo por carpeta; nunca sincronices `.git/` con otra cosa.
- Los secretos fuera de git y de la nube.
- Una copia solo cuenta cuando has probado a restaurarla.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — Sync autohospedado con CouchDB](03-sync-autohospedado-con-couchdb.md) | [Índice de labs](../2-practicas/README.md) → |

[↑ Semana 13](../README.md)
