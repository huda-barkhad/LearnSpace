import { check } from "../core/security.mjs";
export function oneOf(v, allowed) {
  check(allowed.includes(v), 400, "Invalid selection");
  return v;
}
export function id(v) {
  check(Number.isSafeInteger(v) && v > 0, 400, "Invalid record id");
  return v;
}
