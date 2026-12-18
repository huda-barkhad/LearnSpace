import { check } from "../../core/security.mjs";
import { snapshot } from "../../services/workspace.mjs";
export const toolName = "read_course_lessons";
export function execute(user, name, args) {
  check(
    name === toolName &&
      args &&
      typeof args === "object" &&
      !Array.isArray(args) &&
      !Object.keys(args).length,
    400,
    "Unsupported tool",
  );
  return (parentId) => {
    const { rows, groups } = snapshot(user);
    const group = groups.find((g) => g.id === parentId);
    check(group, 404, "Unknown course");
    return rows
      .filter((r) => r.parentId === group.id)
      .slice(-20)
      .map((row) => ({
        ...row,
        content: row.content.slice(0, 1200),
        ref: String(row.id),
        course: group.title,
        metrics: group.metrics,
      }));
  };
}
