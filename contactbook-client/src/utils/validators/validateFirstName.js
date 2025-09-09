import { validateNameField } from "./sharedValidators.js";

export function validateFirstName(firstName, options = {}) {
  const opts = {
    fieldLabel: "First name",
    minLength: 2,
    maxLength: 50,
    allowHyphen: true,
    allowApostrophe: true,
    allowSpace: true,
    ...options,
  };

  return validateNameField(firstName, opts);
}
