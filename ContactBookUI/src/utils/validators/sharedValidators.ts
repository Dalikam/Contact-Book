import { validateMessages } from "../../constants/messages";

export const isEmpty = (v: unknown): boolean =>
  v === null || v === undefined || String(v).trim() === "";

export const asTrimmedString = (v: unknown): string =>
  v === null || v === undefined ? "" : String(v).trim();

export const normalizeApostrophes = (s: string): string =>
  s.replace(/[\u2018\u2019\u201A\u201B\u2032]/g, "'");

export const startsAndEndsWithLetter = (s: string): boolean =>
  /^[\p{L}].*[\p{L}]$/u.test(s);

export const hasConsecutiveNonLetters = (s: string): boolean =>
  /[^\p{L}]{2,}/u.test(s);

export function buildAllowedCharRegex({
  allowHyphen = true,
  allowApostrophe = true,
  allowSpace = true,
  allowNumbers = false,
}: {
  allowHyphen?: boolean;
  allowApostrophe?: boolean;
  allowSpace?: boolean;
  allowNumbers?: boolean;
} = {}): RegExp {
  let chars = "\\p{L}";
  if (allowNumbers) chars += "0-9";
  if (allowHyphen) chars += "\\-";
  if (allowApostrophe) chars += "'";
  if (allowSpace) chars += " ";
  return new RegExp(`^[${chars}]+$`, "u");
}

export const validateLength = (s: string, min = 1, max = 100): string | null => {
  if (s.length < min) return `Must be at least ${min} characters`;
  if (s.length > max) return `Must be at most ${max} characters`;
  return null;
};

export const matchesRegex = (s: string, regex: RegExp, errMsg = "Invalid format"): string | null =>
  regex.test(s) ? null : errMsg;

export const countDigits = (s: unknown): number => (String(s).match(/\d/g) || []).length;

export function tryParseDate(value: unknown): Date | null {
  if (!value) return null;
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value;
  const str = asTrimmedString(value);

  const iso = new Date(str);
  if (!Number.isNaN(iso.getTime())) return iso;

  const dotMatch = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(str);
  if (dotMatch) {
    const [, d, m, y] = dotMatch;
    const dt = new Date(Number(y), Number(m) - 1, Number(d));
    if (!Number.isNaN(dt.getTime())) return dt;
  }
  return null;
}

/* ---- apartment helpers ---- */
export const apartmentAllowedPattern = /^[\p{L}0-9\/\-\s]+$/u;
export const apartmentSeparatorChars = "/\\-\\s";
export const apartmentLeadingOrTrailingSeparatorPattern = new RegExp(
  `^[${apartmentSeparatorChars}]|[${apartmentSeparatorChars}]$`
);
export const apartmentConsecutiveSeparatorPattern = new RegExp(`[${apartmentSeparatorChars}]{2,}`);

export function startsOrEndsWithApartmentSeparator(s: string): boolean {
  return apartmentLeadingOrTrailingSeparatorPattern.test(s);
}
export function hasConsecutiveApartmentSeparators(s: string): boolean {
  return apartmentConsecutiveSeparatorPattern.test(s);
}
export function isValidApartmentChars(s: string): boolean {
  return apartmentAllowedPattern.test(s);
}
export function normalizeApartmentString(s: unknown): string {
  if (s == null) return "";
  return String(s).replace(/\u00A0|\u2007|\u202F/g, " ").trim();
}

/* ---- name field validator (generic) ---- */
export type NameFieldOptions = {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  allowHyphen?: boolean;
  allowApostrophe?: boolean;
  allowSpace?: boolean;
  allowNumbers?: boolean;
  allowStartAndEndWithNonLetter?: boolean;
  allowConsecutiveNonLetters?: boolean;
  fieldLabel?: string;
};

export function validateNameField(value: unknown, opts: NameFieldOptions = {}): string | null {
  const {
    required = true,
    minLength = 2,
    maxLength = 50,
    allowHyphen = true,
    allowApostrophe = true,
    allowSpace = true,
    allowNumbers = false,
    allowStartAndEndWithNonLetter = false,
    allowConsecutiveNonLetters = false,
    fieldLabel = "Field",
  } = opts;

  if (isEmpty(value)) return required ? `${fieldLabel} ${validateMessages.required}` : null;

  const raw = asTrimmedString(value);
  const normalized = normalizeApostrophes(raw);

  const lenErr = validateLength(normalized, minLength, maxLength);
  if (lenErr) return `${fieldLabel}: ${lenErr}`;

  if (!allowStartAndEndWithNonLetter && !startsAndEndsWithLetter(normalized)) {
    return `${fieldLabel} must start and end with a letter`;
  }

  if (!allowConsecutiveNonLetters && hasConsecutiveNonLetters(normalized)) {
    return `${fieldLabel} contains invalid consecutive special characters`;
  }

  const allowed = buildAllowedCharRegex({ allowHyphen, allowApostrophe, allowSpace, allowNumbers });
  if (!allowed.test(normalized)) {
    return `${fieldLabel} contains invalid characters`;
  }

  return null;
}
