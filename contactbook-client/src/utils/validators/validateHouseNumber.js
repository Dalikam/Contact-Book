export function validateHouseNumber(houseNumber) {
  if (houseNumber === null || houseNumber === undefined || String(houseNumber).trim() === "") {
    return "Required";
  }
  return null;
}
