# Lab 02 — Plantillas y variables

⏱ Duración estimada: ~90 min

## Objetivo

Activar el core plugin **Templates**, insertar una plantilla con variables (`{{title}}`, `{{date}}`, `{{time}}`) y cambiar sus formatos sin romper las properties de tipo fecha.

## Contexto

- Variables, formatos y comillas en la [teoría 02](../../1-teoria/02-plantillas.md).
- `starter/` trae `templates/Salida.md`, una plantilla para registrar una salida de observación. Ábrela y léela antes de empezar: tiene las tres variables.
- `Ctrl+N` crea las notas nuevas en `inbox/` (lo configuraste en la semana 05).

> La fecha de hoy depende del reloj de tu equipo. En las salidas de ejemplo aparece `2026-12-07`; tú verás la tuya.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-06-daily_notes_templates_y_workspaces/2-practicas/lab-02-plantillas-y-variables
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-06-daily_notes_templates_y_workspaces/2-practicas/lab-02-plantillas-y-variables/starter`).

2. **Activar Templates.** **Settings → Core plugins → Templates**: activa el interruptor (si ya lo estaba, desactívalo y vuelve a activarlo).
   ```bash
   jq .templates starter/.obsidian/core-plugins.json
   ```
   ```
   true
   ```

3. **Carpeta de plantillas.** En la barra lateral de **Settings**, sección **Core plugins** → **Templates** → **Template folder location**: escribe `templates` y elige la carpeta.
   ```bash
   jq .folder starter/.obsidian/templates.json
   ```
   ```
   "templates"
   ```

4. **Insertar.** `Ctrl+N` (`Cmd+N` en macOS) → título `Salida al parque`. Con el cursor en el cuerpo: `Ctrl+P` → **Templates: Insert template** → **Salida**.
   ```bash
   cat "starter/inbox/Salida al parque.md"
   ```
   Algo como (cambian la fecha y la hora; `created` puede ir con o sin comillas):
   ```
   ---
   type: session
   created: 2026-12-07
   ---
   # Salida al parque

   Empecé a las 21:40 del 07/12/2026.

   ## Qué miré

   ## Condiciones
   ```
   Cada variable se sustituyó **una vez**, al insertar: `{{title}}` por el título, `{{date}}` por la fecha de hoy en el formato por defecto (`YYYY-MM-DD`) y `{{date:DD/MM/YYYY}}` por la misma fecha en el formato que pide la variable. Si mañana renombras la nota, el título escrito no cambia.

5. **Comprobar que no quedan variables.**
   ```bash
   grep -rlF '{{' --include=*.md starter | grep -v '^starter/templates/'
   ```
   (sin salida)

6. **El formato por defecto y las properties.** En **Settings → Templates → Date format** escribe `DD/MM/YYYY`. Crea otra nota, `Salida de prueba`, e inserta **Salida**.
   ```bash
   vaultcheck prop starter "Salida de prueba" created
   ```
   Algo como:
   ```
   "07/12/2026"
   ```
   En Obsidian, la property `created` de esta nota sale marcada como inválida: es de tipo **Date** y una fecha de Obsidian siempre es `YYYY-MM-DD`. El formato por defecto afecta a todas las `{{date}}` sin formato propio. Vuelve a dejar **Date format** en `YYYY-MM-DD` y borra **Salida de prueba**. Para mostrar fechas a tu gusto, pon el formato en la variable del cuerpo, como hace `{{date:DD/MM/YYYY}}`.

7. **Variables con formato.** Abre `templates/Salida.md` y cambia la línea del cuerpo por:
   ```markdown
   Empecé a las {{time}} del {{date:DD/MM/YYYY}}, semana {{date:WW}} del año.
   ```
   Crea `Salida de la semana` e inserta **Salida**.
   ```bash
   grep Empecé "starter/inbox/Salida de la semana.md"
   ```
   Algo como:
   ```
   Empecé a las 21:52 del 07/12/2026, semana 50 del año.
   ```
   Los tokens (`DD`, `MM`, `YYYY`, `WW`, `HH`, `mm`) son los de Moment.js; la tabla completa está en la webgrafía.

8. **Fecha y hora sueltas.** Con el cursor al final de **Salida al parque**: `Ctrl+P` → **Templates: Insert current time**. Escribe ` — fin de la sesión` detrás.
   ```bash
   tail -1 "starter/inbox/Salida al parque.md"
   ```
   Algo como:
   ```
   22:15 — fin de la sesión
   ```

9. **Un atajo para insertar.** **Settings → Hotkeys** → busca `Insert template` → en **Templates: Insert template**, clic en **+** (**Customize this command**) → pulsa `Alt+T` (`Option+T` en macOS).
   ```bash
   jq -c '."templates:insert-template"' starter/.obsidian/hotkeys.json
   ```
   ```
   [{"modifiers":["Alt"],"key":"T"}]
   ```
   Si `Alt+T` ya lo usa otro comando, Obsidian lo marca en rojo: elige otra combinación y la salida mostrará esa.

## Criterios de éxito

- [ ] `templates.json` apunta a `templates` (paso 3).
- [ ] **Salida al parque** y **Salida de la semana** no tienen ninguna `{{` (paso 5, repítelo al final).
- [ ] **Date format** vuelve a `YYYY-MM-DD` y no queda **Salida de prueba** (paso 6).
- [ ] `hotkeys.json` tiene un atajo para **Templates: Insert template** (paso 9).
- [ ] Puedes explicar por qué cambiar **Date format** rompe una property de tipo **Date**.

## Reto extra

Crea `templates/Lista de equipo.md` sin frontmatter, con una checklist de lo que llevas a una salida (`- [ ] Binoculares`…). Insértala en mitad de **Salida al parque**: el contenido aparece donde está el cursor, no al final. ¿Para qué te sirve una plantilla sin properties?

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 01 — Notas diarias](../lab-01-notas-diarias/README.md) | [Lab 03 — Plantillas por tipo de nota](../lab-03-plantillas-por-tipo/README.md) → |

[↑ Semana 06](../../README.md)
