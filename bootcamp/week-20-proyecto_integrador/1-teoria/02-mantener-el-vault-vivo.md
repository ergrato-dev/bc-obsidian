# Mantener el vault vivo

Un vault no se termina: se usa. Cada semana capturas ideas, enlazas notas y cambias de opinión. Sin mantenimiento, en unos meses `inbox/` tiene cien notas, la mitad de los borradores llevan medio año sin tocarse y no sabes qué notas se quedaron sueltas. Esta teoría junta tres hábitos: la revisión semanal, ver el estado del vault y las copias de seguridad.

## La revisión semanal

La **revisión semanal** es un rato fijo (30 minutos, el mismo día) para dejar el vault en orden. Viene del método GTD de David Allen y encaja con CODE de la semana 05: capturar es rápido porque sabes que luego vas a organizar. Una lista mínima:

1. **Vaciar `inbox/`.** Cada nota tiene un destino: se convierte en nota de `domain/`, se funde con una nota que ya existe (**Note composer**), pasa a ser una tarea del diario o se borra. Ninguna se queda "para luego".
2. **Huérfanas.** Una nota sin enlaces no aparece en ningún recorrido. Se enlaza desde su mapa o se borra.
3. **Borradores.** Eliges uno que lleva tiempo en `draft` y lo avanzas. Ordenar por `created` te dice cuáles llevan más.
4. **Qué aprendiste.** Dos líneas en la nota de la revisión. Dentro de un mes te dicen qué funcionó.

La revisión es una nota con su plantilla: las mismas preguntas cada semana, con búsquedas embebidas que muestran lo pendiente. La escribes en el [lab 02](../2-practicas/lab-02-revision-semanal/README.md).

## Tres formas de ver el estado

¿Cuántas notas hay en `draft`? ¿Cuáles están huérfanas? Ya conoces tres formas de contestarlo, y cada una cuesta distinto:

| Forma | Dónde se ve | Se actualiza | Cuesta |
|---|---|---|---|
| Búsqueda embebida o vista de una base | Dentro de Obsidian | Al abrir la nota | Nada: core plugins |
| Script con `vaultcheck cache` y `jq` | Una nota generada o la terminal | Cuando lo ejecutas | Un script que mantener |
| Bloque `companion-health` de tu plugin | Dentro de Obsidian | Al abrir la nota | Código, tests y releases |

No hay una mejor: la búsqueda vale para una pregunta; el script, para un informe que guardas o comparas entre semanas (en el [lab 03](../2-practicas/lab-03-informe-del-vault-con-jq/README.md)); el plugin, para algo que miras siempre y que debe dar el mismo resultado que el MetadataCache. En el proyecto, `companion-health` se comprueba contra `vaultcheck cache`: dos herramientas que dan el mismo número se vigilan entre sí.

Un detalle que aparece en las tres: si el informe enlaza las notas huérfanas con `[[ ]]`, deja de haber huérfanas. Medir cambia lo medido; por eso el informe las escribe como texto.

## Actualizar sin romper

Los community plugins y las dependencias del tuyo se actualizan. Las reglas del bootcamp siguen valiendo después:

- Versión exacta, nunca `latest`, y con **una semana o más** desde su publicación: los paquetes comprometidos suelen retirarse en pocos días.
- Un cambio cada vez, con un commit antes: si algo falla, `git diff` y `git revert` te devuelven al estado bueno.
- Lee el changelog antes de actualizar: un cambio de versión mayor puede cambiar el formato de `data.json`.

## Copias de seguridad

Git ya es una copia: cada commit guarda el vault entero y puedes volver a cualquiera. Pero una copia que vive en el mismo disco se pierde con el disco. La regla clásica es **3-2-1**: tres copias, en dos soportes distintos, una fuera de casa. Para tu vault:

| Copia | Dónde |
|---|---|
| 1 | La carpeta del vault en tu equipo |
| 2 | Un `git bundle` en un disco externo |
| 3 | El remoto de GitHub (o CouchDB, de la semana 13) |

Git no guarda lo que ignoraste a propósito: `main.js` de los plugins, `workspace.json`, la papelera, `.env` y el `data.json` de LiveSync. Los primeros se regeneran; los secretos viven en tu gestor de contraseñas, nunca en una copia en claro. Una copia que nunca restauraste es una suposición: en el [lab 04](../2-practicas/lab-04-copia-y-restauracion/README.md) restauras el vault desde un bundle y compruebas con `diff` exactamente qué falta.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Teoría — El vault como sistema](01-el-vault-como-sistema.md) | [Teoría — LLM Wiki](03-llm-wiki.md) → |

[↑ Semana 20](../README.md)
