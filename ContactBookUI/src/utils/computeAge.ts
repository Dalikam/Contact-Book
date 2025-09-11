export function computeAge(dobIso?: string | Date | null): string | number {
  if (!dobIso) return "";
  const dob = dobIso instanceof Date ? dobIso : new Date(String(dobIso));
  if (Number.isNaN(dob.getTime())) return "";
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
  return age;
}
