import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("./merge-inbox.mjs", import.meta.url));
const start = "2026-12-17T19:00:00.000Z";
const end = "2026-12-19T07:00:00.000Z";
const base = { id: "fixture", name: "Fixture", url: "https://example.com/event", start };
const existing = { ...base, end, added: "2026-12-01" };

function importEvent(t, update, events = [existing]) {
  const root = mkdtempSync(join(tmpdir(), "ctf-merger-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, "inbox"));
  mkdirSync(join(root, "data"));
  const target = join(root, "data", "events.json");
  writeFileSync(target, JSON.stringify({ events }));
  writeFileSync(join(root, "inbox", "fixture.md"),
    "```json\n" + JSON.stringify([update]) + "\n```\n");
  const output = execFileSync(process.execPath, [script, root], { encoding: "utf8" });
  return { event: JSON.parse(readFileSync(target, "utf8")).events[0], output };
}

test("un enriquecimiento sin cierre conserva la fecha existente", (t) => {
  const { event } = importEvent(t, { ...base, description: "Actualizado" });
  assert.equal(event.end, end);
  assert.equal(event.description, "Actualizado");
  assert.equal(event.changed_fields, undefined);
});

test("un cierre inválido no reemplaza el existente", (t) => {
  const { event } = importEvent(t, { ...base, end: "no es una fecha" });
  assert.equal(event.end, end);
});

test("un inicio posterior al cierre no altera las fechas", (t) => {
  const { event, output } = importEvent(t, {
    ...base, start: "2026-12-20T09:00:00.000Z", description: "Se conserva",
  });
  assert.equal(event.start, start);
  assert.equal(event.end, end);
  assert.equal(event.description, "Se conserva");
  assert.match(output, /cierre anterior al inicio/);
});

test("un cierre anterior al inicio no altera las fechas", (t) => {
  const { event } = importEvent(t, { ...base, end: "2026-12-16T09:00:00.000Z" });
  assert.equal(event.start, start);
  assert.equal(event.end, end);
});

test("se aplica una corrección explícita válida de ambas fechas", (t) => {
  const newStart = "2026-12-20T09:00:00.000Z";
  const newEnd = "2026-12-21T09:00:00.000Z";
  const { event } = importEvent(t, { ...base, start: newStart, end: newEnd });
  assert.equal(event.start, newStart);
  assert.equal(event.end, newEnd);
  assert.deepEqual(event.changed_fields, ["start", "end"]);
});

test("un evento nuevo sin cierre conserva el valor por defecto", (t) => {
  const { event } = importEvent(t, base, []);
  assert.equal(event.start, start);
  assert.equal(event.end, start);
});
