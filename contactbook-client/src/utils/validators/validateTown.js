import { validateNameField } from "./sharedValidators.js";

export function validateTown(town, options = {}) {
  const opts = {
    fieldLabel: "Town",
    minLength: 1,
    maxLength: 100,
    allowHyphen: true,
    allowApostrophe: true,
    allowSpace: true,
    allowNumbers: true,
    allowStartAndEndWithNonLetter: true,
    allowConsecutiveNonLetters: true,
    ...options,
  };
  return validateNameField(town, opts);
}
