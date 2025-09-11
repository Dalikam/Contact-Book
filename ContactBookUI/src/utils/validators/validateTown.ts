import { validateNameField } from "./sharedValidators";

export function validateTown(town: unknown, options: Record<string, any> = {}): string | null {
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
