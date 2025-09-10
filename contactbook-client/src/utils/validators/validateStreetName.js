import { validateNameField } from "./sharedValidators.js";

export function validateStreetName(streetName, options = {}) {
  const opts = {
    fieldLabel: "Street name",
    minLength: 2,
    maxLength: 100,
    allowHyphen: true,
    allowApostrophe: true,
    allowSpace: true,
    allowNumbers: true,
    allowStartAndEndWithNonLetter: true,
    allowConsecutiveNonLetters: true,
    ...options,
  };
  return validateNameField(streetName, opts);
}
