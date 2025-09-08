export function validateTown(town) {
  if (town === null || town === undefined || String(town).trim() === "") {
    return "Required";
  }
  return null;
}
