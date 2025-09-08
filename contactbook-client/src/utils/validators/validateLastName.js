export function validateLastName(lastName) {
  if (lastName === null || lastName === undefined || String(lastName).trim() === "") {
    return "Required";
  }
  return null;
}
