import assert from "node:assert/strict";
import { test } from "node:test";
import { countLinks, toggleTask } from "./text.ts";

test("toggleTask convierte un elemento de lista en tarea", () => {
  assert.equal(toggleTask("- revisar el ocular"), "- [ ] revisar el ocular");
});

test("toggleTask quita la casilla de una tarea, hecha o no", () => {
  assert.equal(toggleTask("- [ ] anotar el seeing"), "- anotar el seeing");
  assert.equal(toggleTask("- [x] anotar el seeing"), "- anotar el seeing");
});

test("toggleTask conserva la sangría", () => {
  assert.equal(toggleTask("    - filtro lunar"), "    - [ ] filtro lunar");
});

test("toggleTask convierte en tarea una línea que no es lista", () => {
  assert.equal(toggleTask("Luna llena"), "- [ ] Luna llena");
});

test("countLinks cuenta enlaces con alias y encabezado", () => {
  assert.equal(countLinks("Ver [[Luna]], [[Júpiter|el gigante]] y [[Saturno#Anillos]]."), 3);
});

test("toggleTask quita también la casilla con X mayúscula", () => {
  assert.equal(toggleTask("- [X] anotar el seeing"), "- anotar el seeing");
});

test("countLinks no cuenta [[]] vacío", () => {
  assert.equal(countLinks("Plantilla: [[]]"), 0);
});
