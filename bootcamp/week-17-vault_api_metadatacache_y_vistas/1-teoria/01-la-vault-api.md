# La Vault API: archivos como objetos

En la semana 16 tu plugin creó una nota con `this.app.vault.create`. Esta semana lo lee todo: qué notas hay, qué dicen y qué metadatos tienen. La puerta es `this.app.vault`, la **Vault API**: el vault visto como objetos, no como rutas sueltas.

![Capas de la API: el disco abajo; encima la Vault y el FileManager, que leen y escriben; el MetadataCache, que analiza cada nota; y el Workspace con sus hojas y vistas, que es lo que ves](../0-assets/01-capas-de-la-api.svg)

## TFile y TFolder

Cada archivo del vault es un **`TFile`** y cada carpeta un **`TFolder`**. Los dos heredan de **`TAbstractFile`**:

| Propiedad | En `domain/Júpiter.md` |
|---|---|
| `path` | `domain/Júpiter.md` (relativa a la raíz del vault, siempre con `/`) |
| `name` | `Júpiter.md` |
| `basename` (solo `TFile`) | `Júpiter` |
| `extension` (solo `TFile`) | `md` |
| `parent` | el `TFolder` de `domain` |

Obsidian crea estos objetos una vez al abrir el vault y los mantiene al día: si renombras una nota, **el mismo** `TFile` cambia su `path`. Por eso se guardan objetos y no rutas.

## Buscar archivos

```ts
const notes = this.app.vault.getMarkdownFiles();          // TFile[] de todas las .md
const file = this.app.vault.getFileByPath("Home.md");     // TFile | null
const any = this.app.vault.getAbstractFileByPath("maps"); // TFile, TFolder o null
if (any instanceof TFolder) { /* es una carpeta */ }
```

`getAbstractFileByPath` no sabe qué hay en esa ruta: devuelve el tipo padre. **`instanceof`** pregunta "¿es un `TFile`?" y, dentro del `if`, TypeScript ya lo trata como tal. Sin esa comprobación, `tsc` no te deja leer `any.basename`: una carpeta no tiene.

Las rutas van **sin `/` inicial** y con `/` como separador también en Windows. Si las construyes a mano, pásalas por `normalizePath()`, como en la semana 16.

## Leer

```ts
const text = await this.app.vault.cachedRead(file);
```

- **`cachedRead`** devuelve el contenido desde la memoria de Obsidian si lo tiene. Es lo que quieres para mostrar o contar.
- **`read`** va siempre a disco. Úsalo justo antes de **modificar**, para no partir de una copia vieja.

Las dos son `async`: leer un disco tarda, y `await` espera sin congelar la interfaz.

## Escribir

| Método | Para |
|---|---|
| `vault.create(ruta, texto)` | Nota nueva. Falla si ya existe |
| `vault.process(file, fn)` | Cambiar una nota: `fn` recibe el texto actual y devuelve el nuevo |
| `vault.append(file, texto)` | Añadir al final |
| `vault.modify(file, texto)` | Reemplazar todo el contenido |
| `vault.createFolder(ruta)` | Carpeta nueva. Falla si ya existe |

`process` es la forma segura de **cambiar**: lee, aplica `fn` y escribe en un solo paso. Con `read` y luego `modify`, si entre medias la persona escribe en esa nota, tu `modify` pisa lo que escribió.

```ts
await this.app.vault.process(file, (text) => text + "\n- [ ] Revisar\n");
```

## FileManager: operaciones que entienden los enlaces

`this.app.fileManager` hace lo que la Vault API no sabe hacer bien:

| Método | Por qué no el de `vault` |
|---|---|
| `renameFile(file, nuevaRuta)` | Actualiza los enlaces que apuntan a la nota, según **Settings → Files and links → Automatically update internal links**. `vault.rename` solo mueve el archivo y deja los enlaces rotos |
| `processFrontMatter(file, fn)` | Cambia **solo** el YAML: `fn` recibe el frontmatter como objeto. Escribir YAML a mano rompe comillas, listas y fechas |
| `trashFile(file)` | Respeta **Settings → Files and links → Deleted files** (papelera del sistema, `.trash` o borrar) |

```ts
await this.app.fileManager.processFrontMatter(file, (fm) => {
  fm.status = "review";
});
```

`fm` es el objeto del frontmatter: lo cambias y Obsidian reescribe el YAML. El cuerpo de la nota no se toca.

## Archivos en disco, también

Nada de esto es magia: `create`, `process` y `processFrontMatter` acaban escribiendo un `.md` normal. Todo lo que haga tu plugin lo compruebas con `cat` y `vaultcheck`, igual que lo que haces a mano.

<!-- nav -->
---

## 🔗 Navegación

| Anterior | Siguiente |
|---|---|
| ← [Semana 17 — Vault API, MetadataCache y vistas](../README.md) | [Teoría — El MetadataCache: lo que Obsidian ya sabe de cada nota](02-el-metadatacache.md) → |

[↑ Semana 17](../README.md)
