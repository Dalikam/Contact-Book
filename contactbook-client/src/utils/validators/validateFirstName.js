export function validateFirstName(firstName) {
  if (firstName === null || firstName === undefined || String(firstName).trim() === "") {
    return "Required";
  }
  return null;
}
