import { isEmpty, asTrimmedString } from "./sharedValidators.js";

export function validatePostalCode(postalCode, { required = true, minLength = 3, pattern = null } = {}) {
  if (isEmpty(postalCode)) return required ? "Required" : null;
  const s = asTrimmedString(postalCode);

  if (s.length < minLength) return "Too short";
  if (pattern && !pattern.test(s)) return "Invalid postal code";
  if (!/^[0-9A-Za-z\s\-]{3,}$/.test(s)) return "Invalid postal code";
  return null;
}
