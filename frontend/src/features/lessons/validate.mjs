import { text, id, choice } from "../../validators/fields.mjs";
import { statuses } from "../../constants/statuses.mjs";
export function validateUpdate(input) {
  return { id: id(input.id), status: choice(input.status, statuses) };
}
export function validateRecord(input) {
  const title = text(input.title),
    parentId = id(input.parentId);
  const minutes = String(input.minutes);
  if (!/^[0-9]{1,3}$/.test(minutes) || Number(minutes) < 1)
    throw new RangeError("Expected 1 to 999 minutes");
  return { parentId, title, minutes, content: text(input.content, 10000) };
}
