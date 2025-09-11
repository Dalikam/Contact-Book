import { isEmpty, asTrimmedString } from "./sharedValidators";
import { validateMessages } from "../../constants/messages";

export function validatePostalCode(
  postalCode: unknown,
  { required = true, minLength = 3, pattern = null, fieldLabel = "Postal code" } : { required?: boolean; minLength?: number; pattern?: RegExp | null; fieldLabel?: string } = {}
): string | null {
  if (isEmpty(postalCode)) return required ? `${fieldLabel} ${validateMessages.required}` : null;
  const s = asTrimmedString(postalCode);

  if (s.length < minLength) return validateMessages.tooShort(fieldLabel, minLength);
  if (pattern && !pattern.test(s)) return validateMessages.invalidPattern(fieldLabel);
  if (!/^[0-9A-Za-z\s\-]{3,}$/.test(s)) return validateMessages.invalidPostalCode;
  return null;
}
