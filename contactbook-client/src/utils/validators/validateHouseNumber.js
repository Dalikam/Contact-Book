import { isEmpty, asTrimmedString } from "./sharedValidators.js";

export function validateHouseNumber(houseNumber, { required = true } = {}) {
  if (isEmpty(houseNumber)) return required ? "Required" : null;
  const n = asTrimmedString(houseNumber);

  const re = /^[0-9]+[A-Za-z]?([/][0-9A-Za-z]+)?(-[0-9]+)?$/u;
  if (!re.test(n)) return "Invalid house number";
  if (n.length > 20) return "House number is too long";
  return null;
}
