import { isEmpty, tryParseDate } from "./sharedValidators.js";
import { validateMessages } from "../../constants/messages.js";

export function validateDateOfBirth(dateOfBirth, { required = true, minAge = 0, maxAge = 150, fieldLabel = "Date of birth" } = {}) {
  if (isEmpty(dateOfBirth)) return required ? `${fieldLabel} ${validateMessages.required}` : null;

  const parsed = tryParseDate(dateOfBirth);
  if (!parsed) return validateMessages.invalidPattern(fieldLabel);

  const now = new Date();
  if (parsed > now) return validateMessages.dateInFuture ? validateMessages.dateInFuture(fieldLabel) : validateMessages.dateInFuture(fieldLabel);

  let age = now.getFullYear() - parsed.getFullYear();
  const m = now.getMonth() - parsed.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < parsed.getDate())) age--;

  if (age < minAge) return validateMessages.tooYoung(fieldLabel, minAge);
  if (age > maxAge) return validateMessages.tooOld(fieldLabel, maxAge);
  return null;
}
