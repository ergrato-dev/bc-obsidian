import assert from "node:assert/strict";
import { test } from "node:test";
import { summarizeVault, type NoteLinks } from "./summary.ts";

const note = (path: string, status: unknown, links: string[] = []): NoteLinks => ({ path, status, links });

test("summarizeVault agrupa por status en orden alfabético", () => {
  const notes = [note("domain/A.md", "review"), note("domain/B.md", "draft"), note("domain/C.md", "draft")];
  assert.deepEqual(summarizeVault(notes, "domain").byStatus, [
    ["draft", 2],
    ["review", 1],
  ]);
});

test("summarizeVault no marca huérfana una nota con enlaces de salida o de entrada", () => {
  const notes = [note("domain/A.md", "draft", ["domain/B.md"]), note("domain/B.md", "draft")];
  assert.deepEqual(summarizeVault(notes, "domain").orphans, []);
});

// TODO 2: un test por cada regla de summarizeVault que estos dos no cubren. Cada uno de los tres
// mutantes de 3-proyecto/mutantes/ rompe una de esas reglas: tu suite tiene que fallar con todos.
