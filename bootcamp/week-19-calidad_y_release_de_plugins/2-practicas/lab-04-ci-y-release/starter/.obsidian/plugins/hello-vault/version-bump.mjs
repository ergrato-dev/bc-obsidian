// Copia la versión de package.json a manifest.json y la añade a versions.json.
// pnpm version la ejecuta (script "version") después de cambiar package.json.
import { readFileSync, writeFileSync } from "node:fs";

const version = process.env.npm_package_version;
const manifest = JSON.parse(readFileSync("manifest.json", "utf8"));
manifest.version = version;
writeFileSync("manifest.json", JSON.stringify(manifest, null, 2) + "\n");

// Cada versión publicada queda asociada a la Obsidian mínima con la que funciona.
const versions = JSON.parse(readFileSync("versions.json", "utf8"));
versions[version] = manifest.minAppVersion;
writeFileSync("versions.json", JSON.stringify(versions, null, 2) + "\n");
