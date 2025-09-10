import { validateMessages } from "../../constants/messages.js";

export const isEmpty = (v) =>
    v === null || v === undefined || String(v).trim() === "";

export const asTrimmedString = (v) =>
    (v === null || v === undefined ? "" : String(v).trim());

export const normalizeApostrophes = (s) =>
    s.replace(/[\u2018\u2019\u201A\u201B\u2032]/g, "'");

export const startsAndEndsWithLetter = (s) =>
    /^[\p{L}].*[\p{L}]$/u.test(s);

export const hasConsecutiveNonLetters = (s) =>
    /[^\p{L}]{2,}/u.test(s);

export function buildAllowedCharRegex({
    allowHyphen = true,
    allowApostrophe = true,
    allowSpace = true,
    allowNumbers = false
} = {}) {
    let chars = "\\p{L}";
    if (allowNumbers) chars += "0-9";
    if (allowHyphen) chars += "\\-";
    if (allowApostrophe) chars += "'";
    if (allowSpace) chars += " ";
    return new RegExp(`^[${chars}]+$`, "u");
}


export const validateLength = (s, min = 1, max = 100) => {
    if (s.length < min) return `Must be at least ${min} characters`;
    if (s.length > max) return `Must be at most ${max} characters`;
    return null;
};

export const matchesRegex = (s, regex, errMsg = "Invalid format") =>
    regex.test(s) ? null : errMsg;

export const countDigits = (s) => (String(s).match(/\d/g) || []).length;

export function tryParseDate(value) {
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

export const apartmentAllowedPattern = /^[\p{L}0-9\/\-\s]+$/u;
export const apartmentSeparatorChars = "/\\-\\s";
export const apartmentLeadingOrTrailingSeparatorPattern = new RegExp(`^[${apartmentSeparatorChars}]|[${apartmentSeparatorChars}]$`);
export const apartmentConsecutiveSeparatorPattern = new RegExp(`[${apartmentSeparatorChars}]{2,}`);

export function startsOrEndsWithApartmentSeparator(s) {
    return apartmentLeadingOrTrailingSeparatorPattern.test(s);
}
export function hasConsecutiveApartmentSeparators(s) {
    return apartmentConsecutiveSeparatorPattern.test(s);
}
export function isValidApartmentChars(s) {
    return apartmentAllowedPattern.test(s);
}
export function normalizeApartmentString(s) {
    if (s == null) return "";
    return String(s).replace(/\u00A0|\u2007|\u202F/g, " ").trim();
}

export function validateNameField(value, opts = {}) {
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
