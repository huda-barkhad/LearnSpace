import test from "node:test";
import assert from "node:assert/strict";
import { connect } from "../frontend/src/index.mjs";
process.env.DB_FILE = ":memory:";
const { server } = await import("../backend/app/server.mjs");
const { provision } = await import("../backend/app/core/security.mjs");
test("run a LearnSpace workflow against an isolated API", async (t) => {
  const http = server();
  await new Promise((resolve) => http.listen(0, "127.0.0.1", resolve));
  t.after(() => http.close());
  const client = connect({
    baseUrl: "http://127.0.0.1:" + http.address().port,
    key: provision("test", "admin"),
  });
  const group = await client.createCourse({
    title: "Accessible interfaces",
    instructor: "Amina",
  });
  const result = await client.addLesson({
    ...{
      title: "Semantic markup",
      minutes: "5",
      content:
        "Use headings in order so readers can navigate a page by section.",
    },
    parentId: group.createdId,
  });
  const changed = await client.changeStatus({
    id: result.createdId,
    status: "Completed",
  });
  assert.equal(changed.rows[0].status, "Completed");
  assert.equal((await client.refresh()).rows.length, 1);
});
