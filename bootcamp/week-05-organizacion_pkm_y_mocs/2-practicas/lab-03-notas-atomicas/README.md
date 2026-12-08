# Lab 03 — Notas atómicas con Note composer

⏱ Duración estimada: ~90 min

## Objetivo

Dividir una nota que trata varias ideas en notas atómicas, y fundir dos notas que tratan la misma, sin romper ningún enlace.

## Contexto

- Notas atómicas en la [teoría 03](../../1-teoria/03-metodos-pkm.md); Note composer en la [teoría 05](../../1-teoria/05-inbox-y-adjuntos.md).
- `starter/domain/` tiene cuatro notas. **Observar la Luna** mezcla tres ideas. **Prismáticos** y **Binoculares 10x50** hablan de lo mismo.

## Instrucciones

0. Abre la **terminal del laboratorio** desde la raíz del repositorio y entra en la carpeta del lab:
   ```bash
   docker compose run --rm lab
   ```
   Dentro del contenedor:
   ```bash
   cd bootcamp/week-05-organizacion_pkm_y_mocs/2-practicas/lab-03-notas-atomicas
   ```
   Deja esta terminal abierta: todos los comandos del lab se escriben aquí. Los archivos que Obsidian cambia en tu equipo se ven al instante dentro del contenedor, porque es la misma carpeta.

1. En Obsidian: icono de vault abajo a la izquierda → **Manage vaults…** → **Open folder as vault** → elige la carpeta `starter` de este lab (`bootcamp/week-05-organizacion_pkm_y_mocs/2-practicas/lab-03-notas-atomicas/starter`). Comprueba que el core plugin **Note composer** está activo: **Settings → Core plugins → Note composer**. Después, en **Settings → Note composer**, deja **Text after extraction** en **Link to new file**.

2. **Diagnóstico.** Abre **Observar la Luna**. Tiene tres secciones: **Fases**, **Tycho** y **Fotografía con el teléfono**. Pregúntate de cada una: ¿podría enlazarla desde otra nota sin arrastrar las otras dos? Tycho es un cráter (un objeto); la fotografía es una técnica que vale para otros objetos. Las dos merecen nota propia. Las fases son el núcleo de "observar la Luna": se quedan.

3. **Extraer Tycho.** Selecciona desde `## Tycho` hasta el final de su párrafo. Paleta (`Ctrl+P`) → **Note composer: Extract current selection** → escribe `Tycho` → `Enter`. Obsidian crea la nota **Tycho** con ese texto y deja `[[Tycho]]` en su lugar. Si la nota nueva aparece fuera de `domain/`, arrástrala a `domain`.

4. **Arreglar la nota extraída.** Abre **Tycho**: empieza por `## Tycho`. Cámbialo a `# Tycho`, añade `type: object` y `status: draft`, y una frase que la conecte: "Cráter de la [[Observar la Luna|Luna]]...". Una nota atómica tiene que entenderse sola.

5. Repite con **Fotografía con el teléfono**: extráela como `Fotografía lunar`, ponle `# Fotografía lunar`, `type: technique` y un enlace de vuelta.
   ```bash
   vaultcheck links starter "Observar la Luna"
   ```
   ```
   domain/Tycho.md
   domain/Fotografía lunar.md
   ```
   (Más los enlaces de vuelta que hayas añadido en otras notas: esos no salen aquí, salen en `backlinks`.)

6. **Integrar los enlaces.** `[[Tycho]]` y `[[Fotografía lunar]]` quedaron solos en su línea. Conviértelos en frases: "En luna llena solo destaca [[Tycho]]." Un enlace suelto no dice por qué está ahí.

7. **Fundir duplicados.** Mira quién enlaza a **Prismáticos**:
   ```bash
   vaultcheck backlinks starter Prismáticos
   ```
   ```
   domain/Contaminación lumínica.md
   ```
   Abre **Prismáticos**. Paleta → **Note composer: Merge current file with another file** → elige **Binoculares 10x50** → **Merge**. Prismáticos desaparece; su texto queda al final de Binoculares 10x50.

8. **Los enlaces siguieron a la nota.**
   ```bash
   vaultcheck backlinks starter "Binoculares 10x50"
   grep -o "\[\[[^]]*\]\]" "starter/domain/Contaminación lumínica.md"
   ```
   Algo como:
   ```
   domain/Contaminación lumínica.md
   [[Binoculares 10x50|Prismáticos]]
   ```
   Abre **Binoculares 10x50**: integra el párrafo fundido con el resto (sin repetir) y añade el alias `Prismáticos` para que siga encontrándose por ese nombre.

9. **Comprobación final.**
   ```bash
   vaultcheck notes starter --folder domain
   vaultcheck broken-links starter
   ```
   ```
   5
   sin enlaces rotos
   ```
   Cinco notas: entraron Tycho y Fotografía lunar, salió Prismáticos.

## Criterios de éxito

- [ ] **Tycho** y **Fotografía lunar** son notas propias con título `#`, properties y un enlace (pasos 4 y 5).
- [ ] **Prismáticos** no existe y es un alias de Binoculares 10x50 (paso 8).
- [ ] `vaultcheck broken-links starter` imprime `sin enlaces rotos` (paso 9).

## Reto extra

Prueba **Text after extraction → Embed new file** y extrae una frase de **Fases** a una nota nueva. ¿Qué ves en **Observar la Luna**? ¿Cuándo preferirías un embed a un enlace? Deshaz el cambio al terminar.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Lab 02 — Crear un MOC](../lab-02-crear-un-moc/README.md) | [Lab 04 — Second Brain con PARA](../lab-04-second-brain-con-para/README.md) → |

[↑ Semana 05](../../README.md)
