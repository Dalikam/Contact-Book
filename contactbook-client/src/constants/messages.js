export const validateMessages = {
  required: "is required",

  tooShort: (fieldLabel, min) =>
    `${fieldLabel} must be at least ${min} character${min > 1 ? "s" : ""}`,

  tooLong: (fieldLabel, max) =>
    `${fieldLabel} must be at most ${max} character${max > 1 ? "s" : ""}`,

  invalidPattern: (fieldLabel) =>
    `Invalid ${fieldLabel.toLowerCase()}`,

  startsOrEndsWithSeparator: (fieldLabel) =>
    `${fieldLabel} must not start or end with a separator`,

  consecutiveSeparators: (fieldLabel) =>
    `${fieldLabel} contains invalid consecutive separators`,
};
