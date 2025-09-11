import { validateNameField } from "./sharedValidators";

export function validateStreetName(streetName: unknown, options: Record<string, any> = {}): string | null {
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
