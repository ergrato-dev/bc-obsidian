# Glosario — Semana 13

| Término | Definición en una línea | Ejemplo |
|---|---|---|
| Repositorio | Carpeta con la historia de tus archivos en una carpeta oculta `.git/` | `git init -b main` |
| Commit | Foto de todos los archivos preparados, con un mensaje | `git commit -m "feat: añade Júpiter"` |
| Preparación (*index*) | Zona intermedia con lo que irá en el próximo commit | `git add domain/` |
| `.gitignore` | Lista de rutas que git no sigue ni sube | `.obsidian/workspace.json` |
| Rama | Etiqueta móvil que apunta a un commit; sirve para aislar un experimento | `git switch -c experimento/home` |
| Fusión (*merge*) | Juntar los commits de otra rama; si ambas avanzaron, crea un commit con dos padres | `git merge --no-ff docs/sincronizacion` |
| Conflicto | Dos cambios en la misma línea que git no sabe juntar y te pide resolver | `<<<<<<< HEAD` dentro de una nota |
| Remoto (`origin`) | Otro repositorio con el que intercambias commits, en una carpeta o en un servidor | `git remote add origin ../remoto.git` |
| Etiqueta (*tag*) | Nombre fijo para un commit, como una versión | `git tag -a v13.0 -m "…"` |
| CouchDB | Base de datos de documentos JSON con API HTTP y replicación entre bases | `curl http://localhost:5984/` |
| Revisión (`_rev`) | Versión de un documento de CouchDB: número de cambios y huella | `2-c59dcafb…` |
| Replicación | Copiar a una base los documentos que le faltan de otra | `POST /_replicate` |
| Self-hosted LiveSync | Plugin que sincroniza un vault con tu CouchDB en tiempo real | `obsidian-livesync` |
| CORS | Permiso del servidor para que una aplicación web de otro origen lo llame | `origins = app://obsidian.md` |
| Cifrado de extremo a extremo | Cifrar en el dispositivo con una frase que el servidor nunca conoce | `End-to-end encryption` |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Recursos — web](../4-recursos/webgrafia/README.md) | — |

[↑ Semana 13](../README.md)
