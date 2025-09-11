import { validateNameField } from "./sharedValidators";

export function validateLastName(lastName: unknown, options: Record<string, any> = {}): string | null {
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
