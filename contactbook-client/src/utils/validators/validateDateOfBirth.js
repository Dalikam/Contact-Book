export function validateDateOfBirth(dateOfBirth) {
  if (dateOfBirth === null || dateOfBirth === undefined || String(dateOfBirth).trim() === "") {
    return "Required";
  }
  const parsedDate = new Date(dateOfBirth);
  if (isNaN(parsedDate.getTime())) return "Invalid date";
  if (parsedDate > new Date()) return "Date in future";
  return null;
}
