import test from "node:test";
import assert from "node:assert/strict";
import fixtures from "../../backend/fixtures/lessons.json" with { type: "json" };
import { fromFixtures, forParent, search, summarize } from "../src/index.mjs";
import { validateRecord } from "../src/features/lessons/validate.mjs";
test("group and search the twelve sample lessons", () => {
  const { groups, rows } = fromFixtures(fixtures);
  assert.equal(groups.length, 3);
  assert.equal(rows.length, 12);
  assert.ok(forParent(rows, 1).every((r) => r.parentId === 1));
  assert.equal(search(rows, rows[0].title.toUpperCase())[0].id, 1);
});
test("reject invalid lesson data", () =>
  assert.throws(() =>
    validateRecord({ ...fixtures[0].record, parentId: 1, minutes: 0 }),
  ));
test("verify progress business rules", () => {
  const result = summarize([
    { status: "Completed", minutes: 5 },
    { title: "Practice", status: "Studying", minutes: 15 },
  ]);
  assert.deepEqual(result, {
    completed: 1,
    percent: 50,
    remainingMinutes: 15,
    nextLesson: "Practice",
  });
  assert.equal(summarize([]).percent, 0);
});
