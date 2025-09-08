export function validateStreetName(streetName) {
  if (streetName === null || streetName === undefined || String(streetName).trim() === "") {
    return "Required";
  }
  return null;
}
