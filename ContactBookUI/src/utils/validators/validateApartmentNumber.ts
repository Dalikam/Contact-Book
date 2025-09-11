import {
  isEmpty,
  asTrimmedString,
  normalizeApartmentString,
  isValidApartmentChars,
  startsOrEndsWithApartmentSeparator,
  hasConsecutiveApartmentSeparators,
} from "./sharedValidators";
import { validateMessages } from "../../constants/messages";

export function validateApartmentNumber(
  apartmentNumber: unknown,
  { required = false, minLength = 1, maxLength = 10, fieldLabel = "Apartment number" } = {}
): string | null {
  if (isEmpty(apartmentNumber)) return required ? `${fieldLabel} ${validateMessages.required}` : null;

  const s = normalizeApartmentString(asTrimmedString(apartmentNumber));

  if (s.length < minLength) return validateMessages.tooShort(fieldLabel, minLength);
  if (s.length > maxLength) return validateMessages.tooLong(fieldLabel, maxLength);

  if (!isValidApartmentChars(s)) return validateMessages.invalidPattern(fieldLabel);

  if (startsOrEndsWithApartmentSeparator(s)) return validateMessages.startsOrEndsWithSeparator(fieldLabel);

  if (hasConsecutiveApartmentSeparators(s)) return validateMessages.consecutiveSeparators(fieldLabel);

  return null;
}
