import test from "node:test";
import assert from "node:assert/strict";
import { summarize } from "../app/services/analytics.mjs";
import { validate } from "../app/models/lesson.mjs";
const sample = {
  title: "Keyboard basics",
  content:
    "Use Tab to move between controls. A visible focus ring helps you keep your place.",
  minutes: "10",
};
test("reject malformed lesson", () => {
  assert.throws(() => validate({ ...sample, minutes: "0" }));
});
test("compute course indicators", () => {
  assert.equal(
    summarize([
      { minutes: 10, status: "Completed" },
      { minutes: 5, status: "Studying" },
    ]).progress,
    "50%",
  );
});
