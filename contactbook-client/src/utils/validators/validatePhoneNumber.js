export function validatePhoneNumber(phoneNumber) {
  const trimmedPhone = String(phoneNumber ?? "").trim();
  const phonePattern = /^\+?[0-9 \-()]{7,20}$/;
  if (trimmedPhone === "") return "Required";
  if (!phonePattern.test(trimmedPhone)) return "Invalid phone";
  return null;
}
