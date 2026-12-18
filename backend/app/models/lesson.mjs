import { text, check } from "../core/security.mjs";
import { oneOf } from "../utils/validation.mjs";
export const states = ["Not started", "Studying", "Completed"];
export function validate(input) {
  const title = text(input.title);
  check(
    /^\d{1,3}$/.test(input.minutes) && Number(input.minutes) > 0,
    400,
    "Use 1 to 999 minutes",
  );
  return {
    title,
    content: text(input.content, 10000),
    minutes: Number(input.minutes),
  };
}
