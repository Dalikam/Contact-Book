import { isEmpty, tryParseDate } from "./sharedValidators.js";

export function validateDateOfBirth(dateOfBirth, { required = true, minAge = 0, maxAge = 120 } = {}) {
  if (isEmpty(dateOfBirth)) return required ? "Required" : null;

  const parsed = tryParseDate(dateOfBirth);
  if (!parsed) return "Invalid date";

  const now = new Date();
  if (parsed > now) return "Date in future";

  const age = Math.floor((now - parsed) / (365.25 * 24 * 3600 * 1000));
  if (age < minAge) return `Age must be at least ${minAge}`;
  if (age > maxAge) return `Age must be at most ${maxAge}`;
  return null;
}
