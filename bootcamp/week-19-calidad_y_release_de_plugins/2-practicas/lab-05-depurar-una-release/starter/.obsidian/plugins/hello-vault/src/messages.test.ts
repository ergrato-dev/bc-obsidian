import assert from "node:assert/strict";
import { test } from "node:test";
import { notesMessage } from "./messages.ts";

test("notesMessage usa singular con una nota", () => {
  assert.ok(notesMessage(1), "1 note in this vault");
  assert.ok(notesMessage(12), "12 notes in this vault");
});
