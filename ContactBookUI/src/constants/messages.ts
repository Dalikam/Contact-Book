export type ValidateMessages = {
  required: string;

  tooShort: (fieldLabel: string, min: number) => string;
  tooLong: (fieldLabel: string, max: number) => string;

  invalidPattern: (fieldLabel: string) => string;

  startsOrEndsWithSeparator: (fieldLabel: string) => string;
  consecutiveSeparators: (fieldLabel: string) => string;

  invalidDate: (fieldLabel?: string) => string;
  dateInFuture: (fieldLabel?: string) => string;

  tooYoung: (fieldLabel: string, min: number) => string;
  tooOld: (fieldLabel: string, max: number) => string;

  mustStartAndEndWithLetter: (fieldLabel: string) => string;

  invalidConsecutiveSpecialCharacters: (fieldLabel: string) => string;

  invalidCharacters: (fieldLabel: string) => string;

  invalidPhone: string;
  phoneTooShort: (minDigits: number) => string;

  invalidHouseNumber: string;
  houseNumberTooLong: (max: number) => string;

  invalidPostalCode: string;
  postalCodeTooShort: (min: number) => string;
};

export const validateMessages: ValidateMessages = {
  required: "is required",

  tooShort: (fieldLabel, min) =>
    `${fieldLabel} must be at least ${min} character${min > 1 ? "s" : ""}`,

  tooLong: (fieldLabel, max) =>
    `${fieldLabel} must be at most ${max} character${max > 1 ? "s" : ""}`,

  invalidPattern: (fieldLabel) => `Invalid ${fieldLabel.toLowerCase()}`,

  startsOrEndsWithSeparator: (fieldLabel) =>
    `${fieldLabel} must not start or end with a separator`,

  consecutiveSeparators: (fieldLabel) =>
    `${fieldLabel} contains invalid consecutive separators`,

  invalidDate: (fieldLabel = "Date") => `${fieldLabel} is invalid`,

  dateInFuture: (fieldLabel = "Date") =>
    `${fieldLabel} must not be in the future`,

  tooYoung: (fieldLabel, min) =>
    `${fieldLabel} must represent age at least ${min}`,

  tooOld: (fieldLabel, max) =>
    `${fieldLabel} must represent age at most ${max}`,

  mustStartAndEndWithLetter: (fieldLabel) =>
    `${fieldLabel} must start and end with a letter`,

  invalidCharacters: (fieldLabel) => 
    `${fieldLabel} contains invalid characters`,

  invalidConsecutiveSpecialCharacters: (fieldLabel) =>
    `${fieldLabel} contains invalid consecutive special characters`,

  invalidPhone: "Invalid phone number",
  phoneTooShort: (minDigits) =>
    `Phone number must contain at least ${minDigits} digits`,

  invalidHouseNumber: "Invalid house number",
  houseNumberTooLong: (max) => `House number must be at most ${max} characters`,

  invalidPostalCode: "Invalid postal code",
  postalCodeTooShort: (min) => `Postal code must be at least ${min} characters`,
};
