# Rúbrica de evaluación — Semana 14

**Publicar el vault con Quartz**. Se aprueba con **mínimo 70 % en cada evidencia**, no en el promedio.

<!-- uso-ia:inicio -->
> [!IMPORTANT]
> **Condición para evaluar:** la entrega incluye `USO-IA.md` completo, según la
> [política de uso de IA](../../docs/uso-de-ia.md). Si falta, se devuelve sin nota y se puede corregir una vez. Ocultar
> el uso de IA se trata como plagio. Declararlo no baja la nota.
<!-- uso-ia:fin -->

## 🧠 Conocimiento (30%)

Responde por escrito, con tus palabras, en un archivo `respuestas-semana-14.md` fuera del vault del proyecto. Cada pregunta vale 3 puntos: 3 si explicas el porqué con un ejemplo, 2 si la idea es correcta pero sin ejemplo, 1 si es parcial, 0 si no responde.

1. Quartz trabaja con filtros, transformadores y emisores. ¿Qué hace cada uno y por qué un archivo filtrado no aparece ni en el índice de búsqueda?
2. `quartz.sh` comprueba un commit y usa `pnpm install --frozen-lockfile`. ¿Qué dos riesgos evita cada cosa? ¿Por qué no se usa `npx quartz create`?
3. La configuración por defecto de Quartz activa Plausible y carga las fuentes desde Google. ¿Qué le pasa a quien visita tu sitio, qué tres ajustes lo cambian y cómo lo compruebas en el HTML generado?
4. Escribes `ignorePatterns: [journal]` en tu configuración. ¿Qué carpetas dejaron de ignorarse y qué podría salir al sitio por eso?
5. Compilas y la dirección raíz da 404 aunque tienes una nota `Home.md`. ¿Por qué? ¿Cómo lo arreglas sin renombrar la nota y por qué no la renombras?
6. Un `scripts/subir.sh` con un token sale al sitio aunque todas tus notas tienen `publish: true` solo donde quieres. ¿Qué capa lo detiene y por qué `explicit-publish` no? Nombra qué detiene cada una de las tres capas.
7. ¿Por qué una lista de permitidos (`explicit-publish`) es más segura que una de prohibidos (`draft: true`)? Da el ejemplo de una nota nueva que escribes mañana.
8. Pones `unlisted: true` en una nota con un dato privado. ¿Quién puede verla y por dónde? ¿Qué debías haber usado?
9. Tu vault tiene un bloque `dataviewjs` y un campo `[best_month:: enero]`. ¿Qué ve el visitante, por qué Quartz no da error y qué tres alternativas tienes?
10. El sitemap sale con `https://https://…` y GitHub Pages no sirve tu dominio. ¿Qué configuración lo causó? Explica además para qué sirven `fetch-depth: 0` y fijar `actions/checkout@v6.1.0` en el flujo.

## 💪 Desempeño (40%)

Cada lab vale 8 puntos: 8 si cumples todos sus criterios de éxito, 4 si cumples la mitad o más, 0 si menos.

| Lab | Evidencia |
|---|---|
| [Lab 01 — Tu primera compilación](2-practicas/lab-01-primera-compilacion/README.md) | Quartz instalado con el commit comprobado, portada con `permalink: index` y `vaultcheck site-links` en verde |
| [Lab 02 — Configurar el sitio](2-practicas/lab-02-configuracion/README.md) | `quartz.config.yaml` validado con `jq`, sin Plausible ni Google Fonts en el HTML y el error de `baseUrl` reproducido |
| [Lab 03 — Qué se publica y qué no](2-practicas/lab-03-que-se-publica/README.md) | Las tres capas aplicadas, sitio vacío sin `publish: true` y la intersección de notas privadas y sitio vacía |
| [Lab 04 — Lo que Quartz no entiende](2-practicas/lab-04-lo-que-quartz-no-entiende/README.md) | Cero consultas sin ejecutar y cero enlaces rotos, y la base y el lienzo publicados |
| [Lab 05 — Publicar](2-practicas/lab-05-publicar/README.md) | Flujo de Actions validado con `jq`, la versión suelta detectada y la lista final en verde |

## 📦 Producto (30%)

**60 puntos de autograding**: `./scripts/verificar-semana.sh 14`, proporcional a los checks superados.

**40 puntos de calidad**, que revisa el instructor sobre tu sitio compilado:

| Criterio | Puntos |
|---|---|
| Las decisiones de publicación tienen razones: qué notas, carpetas y adjuntos salen y cuáles no, en términos de **tu dominio**, y ninguna nota publicada contiene datos que debían ser privados | 12 |
| La portada es una presentación pública coherente de tu dominio, no el Home interno del vault con un `permalink` añadido, y su sección «Sobre este sitio» explica qué se publica y qué no | 12 |
| Lo que Quartz no traduce se adaptó sin perder información del dominio (contenido estático o despublicación razonada), no solo borrando lo que fallaba | 8 |
| La configuración y el flujo están comentados con el porqué (no repiten la clave) y las versiones coinciden con `docs/stack-versions.md` | 8 |

## Bandas

| Banda | Rango |
|---|---|
| Sobresaliente | 90–100 |
| Notable | 80–89 |
| Aprobado | 70–79 |
| No aprobado | < 70 en alguna evidencia |

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Proyecto — Sitio estático del vault publicado con Quartz](3-proyecto/README.md) | [Recursos — ebooks](4-recursos/ebooks-free/README.md) → |

[↑ Semana 14](README.md)
