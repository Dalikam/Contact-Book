import { isEmpty, asTrimmedString } from "./sharedValidators.js";

export function validateApartmentNumber(apartmentNumber, { required = false, minLength = 1, maxLength = 10 } = {}) {
  if (isEmpty(apartmentNumber)) return required ? "Required" : null;

  const s = asTrimmedString(apartmentNumber);

  if (s.length < minLength) return `Apartment number must be at least ${minLength} character${minLength > 1 ? "s" : ""}`;
  if (s.length > maxLength) return `Apartment number must be at most ${maxLength} characters`;

  const validPattern = /^[\p{L}0-9\/\-\s]+$/u;
  if (!validPattern.test(s)) return "Invalid apartment number";

  if (/^[\/\-\s]/.test(s) || /[\/\-\s]$/.test(s)) return "Apartment number must not start or end with a separator";

  if (/[\/\-\s]{2,}/.test(s)) return "Apartment number contains invalid consecutive separators";

  return null;
}
