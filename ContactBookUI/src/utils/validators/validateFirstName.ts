import { validateNameField } from "./sharedValidators";

export function validateFirstName(firstName: unknown, options: Record<string, any> = {}): string | null {
  const opts = {
    fieldLabel: "First name",
    minLength: 2,
    maxLength: 50,
    allowHyphen: true,
    allowApostrophe: true,
    allowSpace: true,
    allowNumbers: false, // corrected typo from 'allownumbers'
    allowStartAndEndWithNonLetter: false,
    allowConsecutiveNonLetters: false,
    ...options,
  };

  return validateNameField(firstName, opts);
}
