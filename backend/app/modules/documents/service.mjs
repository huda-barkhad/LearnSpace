import { authorize, check, text } from "../../core/security.mjs";
import { transaction } from "../../database/connection.mjs";
import * as repo from "./repository.mjs";

export function validate(input) {
  const title = text(input.title);
  return { title, text: text(input.text, 60000) };
}
export function add(user, input) {
  authorize(user);
  return transaction(() => repo.insert(user.tenant, validate(input)));
}

export function search(user, query) {
  const tokens = [
    ...new Set(query.toLowerCase().match(/[\p{L}\p{N}]{3,}/gu) || []),
  ].filter(
    (w) => !["the", "what", "are", "how", "and", "for", "from"].includes(w),
  );
  return repo
    .passages(user.tenant)
    .map((r) => ({
      ...r,
      ref: r.source + "." + r.part,
      score: tokens.filter((t) => r.passage.toLowerCase().includes(t)).length,
    }))
    .filter((r) => r.score)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);
}
export function snapshot(user) {
  const rows = repo.list(user.tenant);
  const metrics = {
    documents: rows.length,
    passages: repo.passages(user.tenant).length,
    characters: rows.reduce((s, r) => s + r.text.length, 0),
  };
  return { rows, metrics, role: user.role, workspace: user.tenant };
}
