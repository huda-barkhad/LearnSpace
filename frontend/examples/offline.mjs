import fixtures from "../../backend/fixtures/lessons.json" with { type: "json" };
import { fromFixtures, forParent, summarize } from "../src/index.mjs";
const { groups, rows } = fromFixtures(fixtures);
const reports = groups.map((group) => ({
  course: group.title,
  ...summarize(forParent(rows, group.id)),
}));
console.log(JSON.stringify(reports, null, 2));
