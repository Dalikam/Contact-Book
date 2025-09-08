export function validatePostalCode(postalCode) {
  if (postalCode === null || postalCode === undefined || String(postalCode).trim() === "") {
    return "Required";
  }
  const trimmed = String(postalCode).trim();
  if (trimmed.length < 3) return "Too short";
  return null;
}
