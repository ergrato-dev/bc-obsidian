import { defineConfig, globalIgnores } from "eslint/config";
import obsidianmd from "eslint-plugin-obsidianmd";

export default defineConfig([
  // main.js es el resultado de esbuild y esbuild.config.mjs corre en Node: no son código del plugin.
  globalIgnores(["node_modules", "main.js", "esbuild.config.mjs", "version-bump.mjs"]),
  ...obsidianmd.configs.recommended,
  {
    languageOptions: {
      parserOptions: {
        // Las reglas que usan tipos necesitan el proyecto de TypeScript; este archivo no está en tsconfig.json.
        projectService: { allowDefaultProject: ["eslint.config.*"] },
      },
    },
  },
  {
    // test() de node:test devuelve una promesa que el propio runner espera: no queda suelta.
    files: ["**/*.test.ts"],
    rules: { "@typescript-eslint/no-floating-promises": "off" },
  },
]);
