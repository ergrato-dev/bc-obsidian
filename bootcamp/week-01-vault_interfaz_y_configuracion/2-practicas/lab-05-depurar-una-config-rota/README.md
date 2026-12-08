# Lab 05 — Depurar una config rota

⏱ Duración estimada: ~90 min

## Objetivo

Diagnosticar y corregir dos fallos típicos de un vault: un JSON de `.obsidian/` inválido que Obsidian ignora sin avisar y un vault anidado dentro de otro.

## Contexto

- El vault `starter/` lo "configuró" alguien a mano: las notas nuevas deberían ir a `inbox/`, pero no van.
- Además, dentro de `archivo/` alguien copió un vault viejo completo, con su propia carpeta `.obsidian`.
- Reglas para editar JSON y para no anidar vaults: [teoría 02](../../1-teoria/02-instalacion-y-vaults.md) y [teoría 03](../../1-teoria/03-la-carpeta-obsidian.md).

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-01-vault_interfaz_y_configuracion/2-practicas/lab-05-depurar-una-config-rota
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

### Parte A — El síntoma

1. Abre la carpeta `starter` de este lab como vault. En Obsidian, crea una nota con `Ctrl+N` (`Cmd+N`) y titúlala `Dónde caigo`. En la terminal:
   ```bash
   ls starter
   ```
   Algo como:
   ```
   'Dónde caigo.md'   Observaciones.md   archivo   inbox   Índice.md
   ```
   La nota quedó en la **raíz**, no en `inbox/`.

2. Lee la configuración que debería mandarla a `inbox/`:
   ```bash
   cat starter/.obsidian/app.json
   ```
   ```
   {
     "newFileLocation": "folder",
     "newFileFolderPath": "inbox",
     "alwaysUpdateLinks": true,
   }
   ```
   A simple vista parece correcta. Abre **Settings** y busca `new notes`: **Default location for new notes** dice **Vault folder**. Obsidian no está usando este archivo.

### Parte B — El diagnóstico

3. Pide a `jq` que lo lea:
   ```bash
   jq . starter/.obsidian/app.json; echo "exit=$?"
   ```
   ```
   jq: parse error: Expected another key-value pair at line 5, column 1
   exit=5
   ```
   `jq` señala la línea 5 (la llave de cierre): esperaba otra pareja `"clave": valor` porque la línea 4 termina en **coma**. En JSON, el último elemento no lleva coma. Obsidian se encuentra el mismo error, descarta el archivo entero y usa los valores por defecto, sin mostrar ningún aviso.

4. Corrige el archivo quitando la coma final de la línea 4. Con `sed` (`-i` edita en el sitio; `4s/,$//` borra la coma del final de la línea 4):
   ```bash
   sed -i '4s/,$//' starter/.obsidian/app.json
   jq . starter/.obsidian/app.json; echo "exit=$?"
   ```
   ```
   {
     "newFileLocation": "folder",
     "newFileFolderPath": "inbox",
     "alwaysUpdateLinks": true
   }
   exit=0
   ```
   Si `jq` muestra un JSON distinto (por ejemplo `{}` o solo algunas claves), Obsidian reescribió el archivo al cambiar algún ajuste entre los pasos 1 y 3. Vuelve a escribir las tres claves con el editor que prefieras y repite este paso.

5. En Obsidian, abre la paleta (`Ctrl+P`) y ejecuta **Reload app without saving**. Revisa **Settings** → `new notes`: ahora dice **In the folder specified below** con `inbox`. Mueve **Dónde caigo** a `inbox/` (arrástrala en **Files**) y crea otra nota, `Ahora sí`:
   ```bash
   ls starter/inbox
   ```
   ```
   'Ahora sí.md'  'Capturas pendientes.md'  'Dónde caigo.md'
   ```

### Parte C — El vault anidado

6. Abre el quick switcher (`Ctrl+O`) y escribe `Índice`. Aparecen **dos** notas con ese nombre: la de la raíz y la de `archivo/vault-viejo/`. Lo mismo con `Observaciones`. El vault de fuera indexa todo lo que hay debajo, incluido el vault copiado.

7. Busca carpetas `.obsidian` que no estén en la raíz:
   ```bash
   find starter -mindepth 2 -name .obsidian -type d
   ```
   ```
   starter/archivo/vault-viejo/.obsidian
   ```
   Esa carpeta convierte `vault-viejo` en otro vault. Si alguien lo abre por separado, tendrá su propia configuración (`newFileLocation: root`) y sus notas se editarán desde dos vaults distintos a la vez.

8. Decide qué hacer. Aquí las notas viejas se conservan **como parte de este vault**, así que sobra su configuración. Bórrala:
   ```bash
   rm -r starter/archivo/vault-viejo/.obsidian
   find starter -mindepth 2 -name .obsidian -type d
   ```
   (sin salida)

   Las notas siguen ahí; solo dejó de ser un vault.

9. Quita la ambigüedad de nombres: en Obsidian, renombra `archivo/vault-viejo/Índice` a `Índice del vault viejo` y `archivo/vault-viejo/Observaciones` a `Observaciones antiguas`. Comprueba:
   ```bash
   ls starter/archivo/vault-viejo
   ```
   ```
   'Observaciones antiguas.md'  'Índice del vault viejo.md'
   ```
   El quick switcher ya no muestra nombres repetidos.

## Criterios de éxito

- [ ] `jq . starter/.obsidian/app.json` sale con `exit=0` (paso 4).
- [ ] Una nota nueva se crea en `inbox/` (paso 5).
- [ ] `find starter -mindepth 2 -name .obsidian -type d` no imprime nada (paso 8).
- [ ] Puedes explicar por qué Obsidian no avisó del JSON roto y cómo lo detectaste.

## Reto extra

Rompe `starter/.obsidian/appearance.json` a propósito (quita una comilla), recarga con **Reload app without saving** y observa qué esquema de color usa Obsidian. Después arréglalo y valida con `jq`.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 04 — Ajustes y archivos JSON](../lab-04-ajustes-y-archivos-json/README.md) | [Proyecto — Esqueleto de knowledge-vault](../../3-proyecto/README.md) → |

[↑ Semana 01](../../README.md)
