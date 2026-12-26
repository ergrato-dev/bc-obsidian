# Rúbrica de evaluación — Semana 17

**Vault API, MetadataCache y vistas**. Se aprueba con **mínimo 70 % en cada evidencia**, no en el promedio.

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Condición para evaluar:** la entrega incluye `USO-IA.md` completo, según la
> [política de uso de IA](../../docs/uso-de-ia.md). Si falta, se devuelve sin nota y se puede corregir una vez. Ocultar
> el uso de IA se trata como plagio. Declararlo no baja la nota.
<!-- uso-ia:fin -->

## 🧠 Conocimiento (30%)

Responde por escrito, con tus palabras, en un archivo `respuestas-semana-17.md` fuera del vault del proyecto. Cada pregunta vale 3 puntos: 3 si explicas el porqué con un ejemplo, 2 si la idea es correcta pero sin ejemplo, 1 si es parcial, 0 si no responde.

1. ¿Por qué un plugin guarda objetos `TFile` y no rutas? ¿Qué pasa con una ruta guardada si renombras la nota?
2. ¿Cuándo usas `cachedRead` y cuándo `read`? ¿Qué puede perderse si cambias una nota con `read` seguido de `modify` en vez de `process`?
3. Mover una nota con `vault.rename` y con `fileManager.renameFile`: ¿qué queda distinto en el resto del vault? Demuéstralo con un `grep`.
4. ¿Por qué `processFrontMatter` es más seguro que reescribir el YAML con una expresión regular? Pon un valor de property que una regex simple rompería.
5. `getFileCache` devuelve `null` y a veces le faltan claves. ¿Cuándo pasa cada cosa, y qué hacen `?.` y `??` en `cache?.headings ?? []`? ¿Por qué el `!` del lab 05 era peor que un error de `tsc`?
6. ¿Dónde guarda Obsidian los backlinks de una nota? Explica cómo los calcula tu panel a partir de `resolvedLinks` y qué diferencia hay con `unresolvedLinks`.
7. ¿Por qué el panel escucha `changed` del MetadataCache y no `modify` de la Vault? ¿Para qué sirve el `debounce`?
8. Describe lo que viste en el lab 03 al quitar `registerEvent`: cuántos avisos, por qué, y por qué seguían con el plugin desactivado.
9. ¿Qué es una hoja y qué es una vista? ¿Qué hace `registerView`, qué hace `setViewState` y qué pasa si sus tipos no coinciden? ¿Por qué no se cierran las hojas en `onunload`?
10. Explica el ataque de la nota sospechosa del lab 05: qué hace `innerHTML` con un encabezado como `<img src="x" onerror="...">` y por qué `createEl` con `text` lo evita.

## 💪 Desempeño (40%)

Cada lab vale 8 puntos: 8 si cumples todos sus criterios de éxito, 4 si cumples la mitad o más, 0 si menos.

| Lab | Evidencia |
|---|---|
| [Lab 01 — Recorrer y escribir el vault](2-practicas/lab-01-recorrer-el-vault/README.md) | Conteo por carpeta, nota más larga igual que `wc -w`, informe creado y reemplazado, tarea añadida con `process` |
| [Lab 02 — Leer el MetadataCache](2-practicas/lab-02-metadatacache/README.md) | `note-info` con y sin frontmatter, backlinks iguales a `vaultcheck` y al panel de Obsidian, informe de tags, enlace sin resolver detectado |
| [Lab 03 — Cambiar notas con seguridad y escuchar eventos](2-practicas/lab-03-cambiar-y-escuchar/README.md) | `reviewed` añadido sin tocar el cuerpo, nota archivada con enlaces actualizados, eventos registrados y fuga explicada |
| [Lab 04 — Una vista lateral](2-practicas/lab-04-una-vista-lateral/README.md) | **Note stats** sin duplicarse, actualizada al cambiar de nota y guardada en `workspace.json` |
| [Lab 05 — Depurar una vista rota](2-practicas/lab-05-depurar-una-vista/README.md) | Cinco errores arreglados, con la herramienta que encontró cada uno |

## 📦 Producto (30%)

**60 puntos de autograding**: `./scripts/verificar-semana.sh 17`, proporcional a los checks superados.

**40 puntos de calidad**, que revisa el instructor sobre tu repositorio:

| Criterio | Puntos |
|---|---|
| El panel te sirve al leer: lo usaste en tus notas, sus enlaces abren la nota correcta y los estados de `advance-status` son los de tu vault | 12 |
| Código legible: sin `!` para callar a `tsc`, sin `any`, `?.` y `??` donde el cache puede faltar, comentarios solo donde explican el porqué | 12 |
| Toda suscripción pasa por `registerEvent` y el DOM se construye con `createEl`, sin HTML como texto | 8 |
| Commits pequeños y con sentido: vista y comandos por separado | 8 |

## Bandas

| Banda | Total |
|---|---|
| Sobresaliente | 90–100 |
| Notable | 80–89 |
| Aprobado | 70–79 |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Proyecto — vault-companion: un panel con datos del MetadataCache](3-proyecto/README.md) | [Recursos — ebooks](4-recursos/ebooks-free/README.md) → |

[↑ Semana 17](README.md)
