# Política de seguridad

## Reportar una vulnerabilidad

Si encuentras un problema de seguridad en el material (un script, una configuración, un ejemplo que enseñe una práctica insegura), **no abras un issue público**. Escribe al mantenedor desde la pestaña **Security → Report a vulnerability** del repositorio en GitHub.

Incluye:

- Archivo y línea afectados
- Qué puede pasar si alguien sigue el ejemplo tal cual
- Una propuesta de corrección, si la tienes

Respuesta en un máximo de 7 días.

## Qué se considera un problema de seguridad aquí

- **Un ejemplo que enseña un antipatrón sin marcarlo como tal** y que un estudiante copiaría a su vault: un plugin de la comunidad instalado sin revisar, una API key escrita dentro de una nota, un puerto de Local REST API o CouchDB expuesto a internet sin TLS.
- **Un script del repositorio** (`scripts/`, `lab/`) que borre o modifique archivos fuera del repositorio.
- **Una versión fijada con una vulnerabilidad conocida** (CVE) en `docs/stack-versions.md`.

## Riesgos propios de Obsidian

### Un plugin de la comunidad es código con acceso total

Un plugin de la comunidad corre con los mismos permisos que Obsidian: lee y escribe cualquier archivo de tu equipo y puede hacer peticiones de red. Obsidian no lo aísla. Antes de instalar uno, revisa quién lo publica, cuándo se actualizó y qué hace su `main.js`. El bootcamp lo enseña en la semana 09; hasta entonces el **Restricted mode** queda activado.

### Las notas no son un gestor de contraseñas

Un vault es una carpeta de texto plano. Todo lo que escribes ahí se copia a tus backups, a Git y a cualquier servicio de sincronización. Nunca guardes contraseñas, tokens ni claves privadas en una nota.

### Los enlaces `obsidian://` ejecutan acciones

Un enlace `obsidian://` puede abrir, crear o modificar notas. Desde Obsidian 1.13 la app pide confirmación; no la desactives para dominios que no controlas.

## Versiones soportadas

- Obsidian ≥ 1.15.0 (ver [`docs/stack-versions.md`](docs/stack-versions.md))
- Solo la rama `main` recibe correcciones.
