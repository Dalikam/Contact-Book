import { isEmpty, asTrimmedString, countDigits } from "./sharedValidators.js";

export function validatePhoneNumber(phoneNumber, { required = true, minDigits = 7 } = {}) {
  if (isEmpty(phoneNumber)) return required ? "Required" : null;
  const s = asTrimmedString(phoneNumber);

  if (!/^[+()0-9\s\-]+$/.test(s)) return "Invalid phone";
  if (countDigits(s) < minDigits) return `Phone number must contain at least ${minDigits} digits`;
  return null;
}
