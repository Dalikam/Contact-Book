import { isEmpty, asTrimmedString } from "./sharedValidators";
import { validateMessages } from "../../constants/messages";

export function validateHouseNumber(
  houseNumber: unknown,
  { required = true, maxLength = 20, fieldLabel = "House number" } = {}
): string | null {
  if (isEmpty(houseNumber)) return required ? `${fieldLabel} ${validateMessages.required}` : null;

  const n = asTrimmedString(houseNumber);

  // numbers, optional letter, optional slash-part, optional trailing -number
  const re = /^[0-9]+[A-Za-z]?([/][0-9A-Za-z]+)?(-[0-9]+)?$/u;
  if (!re.test(n)) return validateMessages.invalidPattern(fieldLabel) ?? validateMessages.invalidHouseNumber;
  if (n.length > maxLength) return validateMessages.houseNumberTooLong(maxLength);
  return null;
}
