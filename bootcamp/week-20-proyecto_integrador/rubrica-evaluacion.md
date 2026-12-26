# Rúbrica de evaluación — Semana 20

**Proyecto integrador**. Se aprueba con **mínimo 70 % en cada evidencia**, no en el promedio.

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Condición para evaluar:** la entrega incluye `USO-IA.md` completo, según la
> [política de uso de IA](../../docs/uso-de-ia.md). Si falta, se devuelve sin nota y se puede corregir una vez. Ocultar
> el uso de IA se trata como plagio. Declararlo no baja la nota.
<!-- uso-ia:fin -->

## 🧠 Conocimiento (30%)

Responde por escrito, con tus palabras, en un archivo `respuestas-semana-20.md` fuera del vault del proyecto. Cada pregunta vale 3 puntos: 3 si explicas el porqué con un ejemplo, 2 si la idea es correcta pero sin ejemplo, 1 si es parcial, 0 si no responde.

1. ¿Por qué se arregla un vault de abajo arriba? Usa el frontmatter de `Saturno.md` del lab 01 y los síntomas que producía en otras comprobaciones.
2. Elige tres errores del lab 01 que Obsidian no muestra. ¿Qué habría notado quien usa el vault, y cuándo?
3. En la revisión del lab 02, cada captura de `inbox/` fue a un destino distinto. ¿Qué pregunta te haces para decidir el destino, y qué pasa con un `inbox/` que nunca se vacía?
4. Compara las tres formas de ver el estado del vault (búsqueda o base, `informe.sh`, `companion-health`): cuándo usarías cada una y qué cuesta mantenerla.
5. ¿Por qué el informe del lab 03 se excluye a sí mismo y no enlaza las huérfanas? ¿Qué tiene que ver con que `summarizeVault` ignore los enlaces de una nota a sí misma?
6. En el lab 04, ¿qué no viajó en el bundle, por qué no debía viajar y cómo vuelve cada cosa? ¿Dónde están tus tres copias de `knowledge-vault`?
7. Explica las tres capas y las tres operaciones de la LLM Wiki. ¿Qué parte del lint puede hacer un script y cuál no?
8. ¿Qué riesgos tiene dejar que un agente escriba la wiki, y qué medidas del lab 05 responden a cada uno?
9. ¿Por qué `companion-health` es la versión `1.1.0` y no la `1.0.1` ni la `2.0.0`? ¿Qué va en el CHANGELOG que no está en `versions.json` ni en los commits?
10. ¿Qué comprueba el clon limpio del autograding que no comprueba el resto? Relaciónalo con la sección **Cómo reconstruir** de tu `.github/README.md`.

## 💪 Desempeño (40%)

Cada lab vale 8 puntos: 8 si cumples todos sus criterios de éxito, 4 si cumples la mitad o más, 0 si menos.

| Lab | Evidencia |
|---|---|
| [Lab 01 — Depurar un vault completo](2-practicas/lab-01-depurar-un-vault-completo/README.md) | `auditoria.sh` con `0 comprobaciones fallan.` y los ocho errores explicados |
| [Lab 02 — La revisión semanal](2-practicas/lab-02-revision-semanal/README.md) | Plantilla con búsquedas, vista `Borradores`, `inbox/` vacío y la nota de la revisión |
| [Lab 03 — Un informe del vault con jq](2-practicas/lab-03-informe-del-vault-con-jq/README.md) | `informe.sh` estable entre ejecuciones, que detecta huérfanas y enlaces sin resolver |
| [Lab 04 — Copia de seguridad y restauración](2-practicas/lab-04-copia-y-restauracion/README.md) | Bundle verificado, restauración con `diff` explicado, nota recuperada, bundle incremental y plan 3-2-1 |
| [Lab 05 — Una LLM Wiki](2-practicas/lab-05-llm-wiki/README.md) | `AGENTS.md` completo, tres ingest, una query guardada y `lint.sh` sin fallos |

## 📦 Producto (30%)

**60 puntos de autograding**: `./scripts/verificar-semana.sh 20`, proporcional a los checks superados.

**40 puntos de calidad**, que revisa el instructor sobre tu repositorio y tu presentación:

| Criterio | Puntos |
|---|---|
| Las cuatro notas nuevas son del dominio, propias y bien enlazadas; el vault entero se lee como un conjunto coherente | 10 |
| `summary.test.ts` documenta cada regla de `summarizeVault` con un caso claro; `health.ts` solo conecta | 8 |
| `.github/README.md` permite a otra persona entender el vault y reconstruirlo; CHANGELOG escrito para quien usa el plugin | 12 |
| Presentación de diez minutos: una pregunta real del dominio respondida con el vault, sin exponer lo privado | 10 |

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
| ← [Proyecto — knowledge-vault y vault-companion completos](3-proyecto/README.md) | [Recursos — ebooks](4-recursos/ebooks-free/README.md) → |

[↑ Semana 20](README.md)
