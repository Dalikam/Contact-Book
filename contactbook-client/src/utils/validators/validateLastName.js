import { validateNameField } from "./sharedValidators.js";

export function validateLastName(lastName, options = {}) {
  const opts = {
    fieldLabel: "Last name",
    minLength: 2,
    maxLength: 100,
    allowHyphen: true,
    allowApostrophe: true,
    allowSpace: true,
    allowNumbers: false,
    allowStartAndEndWithNonLetter: false,
    allowConsecutiveNonLetters: false,
    ...options,
  };
  return validateNameField(lastName, opts);
}
