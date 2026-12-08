// Empaqueta src/main.ts en un solo main.js en esta misma carpeta
// (.obsidian/plugins/vault-companion/), donde Obsidian lo busca junto a manifest.json.
// "node esbuild.config.mjs production" compila una vez; sin argumento, recompila al guardar.
import esbuild from "esbuild";

const production = process.argv[2] === "production";

const context = await esbuild.context({
  entryPoints: ["src/main.ts"],
  bundle: true,
  // Obsidian carga main.js con require(): CommonJS.
  format: "cjs",
  target: "es2022",
  // TODO (paso 2): los módulos que pone Obsidian en tiempo de ejecución:
  // "obsidian", "electron", "@codemirror/*" y "@lezer/*".
  external: [],
  outfile: "main.js",
  sourcemap: production ? false : "inline",
  minify: production,
  logLevel: "info",
});

if (production) {
  await context.rebuild();
  await context.dispose();
} else {
  await context.watch();
}
