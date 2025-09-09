import { isEmpty, asTrimmedString, countDigits } from "./sharedValidators.js";
import { validateMessages } from "../../constants/messages.js";

export function validatePhoneNumber(phoneNumber, { required = true, minDigits = 7, fieldLabel = "Phone number" } = {}) {
  if (isEmpty(phoneNumber)) return required ? `${fieldLabel} ${validateMessages.required}` : null;
  const s = asTrimmedString(phoneNumber);

  if (!/^[+()0-9\s\-]+$/.test(s)) return validateMessages.invalidPhone;
  if (countDigits(s) < minDigits) return validateMessages.phoneTooShort(minDigits);
  return null;
}
