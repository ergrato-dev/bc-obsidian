import assert from "node:assert/strict";
import { test } from "node:test";
import { nextStatus, parseFilters } from "./logic.ts";

test("nextStatus avanza draft a review", () => {
  assert.equal(nextStatus("draft"), "review");
});

test("parseFilters lee una línea clave: valor", () => {
  assert.deepEqual(parseFilters("status: draft"), [["status", "draft"]]);
});

// TODO 6: importa también linkableSelection, matchesFilter y findWikilinks, y escribe un test
// por cada comportamiento de los comentarios de logic.ts, también los casos que devuelven null,
// false, [] o lanzan Invalid line. Diez tests o más en total. El autograding cambia cada función
// por una versión con un error (3-proyecto/mutantes/): con cada una, al menos uno de tus tests
// tiene que fallar.
