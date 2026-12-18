export function text(value, max = 120) {
  if (typeof value !== "string" || !value.trim() || value.length > max)
    throw new TypeError("Expected non-empty text up to " + max + " characters");
  return value.trim();
}
export function id(value) {
  if (!Number.isSafeInteger(value) || value < 1)
    throw new RangeError("Expected a positive ID");
  return value;
}
export function choice(value, options) {
  if (!options.includes(value))
    throw new RangeError("Choose one of " + options.join(", "));
  return value;
}
