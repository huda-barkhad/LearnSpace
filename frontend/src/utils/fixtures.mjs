import { validateParent } from "../features/courses/validate.mjs";
import {
  validateRecord,
  validateUpdate,
} from "../features/lessons/validate.mjs";

export function fromFixtures(fixtures) {
  const groups = [],
    rows = [];
  for (const fixture of fixtures) {
    const value = validateParent(fixture.group);
    let group = groups.find((g) => g.title === value.title);
    if (!group) {
      group = { ...value, id: groups.length + 1 };
      groups.push(group);
    }
    const row = validateRecord({ ...fixture.record, parentId: group.id });
    row.minutes = Number(row.minutes);
    rows.push({
      ...row,
      ...validateUpdate({ id: rows.length + 1, status: fixture.status }),
    });
  }
  return { groups, rows };
}
