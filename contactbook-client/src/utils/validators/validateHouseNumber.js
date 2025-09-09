import { isEmpty, asTrimmedString } from "./sharedValidators.js";
import { validateMessages } from "../../constants/messages.js";

export function validateHouseNumber(houseNumber, { required = true, maxLength = 20, fieldLabel = "House number" } = {}) {
  if (isEmpty(houseNumber)) return required ? `${fieldLabel} ${validateMessages.required}` : null;

  const n = asTrimmedString(houseNumber);

  // numbers, optional letter, optional slash-part, optional trailing -number
  const re = /^[0-9]+[A-Za-z]?([/][0-9A-Za-z]+)?(-[0-9]+)?$/u;
  if (!re.test(n)) return validateMessages.invalidPattern(fieldLabel) ?? validateMessages.invalidHouseNumber;
  if (n.length > maxLength) return validateMessages.houseNumberTooLong ? validateMessages.houseNumberTooLong(maxLength) : `House number is too long`;
  return null;
}
