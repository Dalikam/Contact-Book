export { validateFirstName } from "./validateFirstName";
export { validateLastName } from "./validateLastName";
export { validateStreetName } from "./validateStreetName";
export { validateTown } from "./validateTown";
export { validateHouseNumber } from "./validateHouseNumber";
export { validateApartmentNumber } from "./validateApartmentNumber";
export { validatePhoneNumber } from "./validatePhoneNumber";
export { validatePostalCode } from "./validatePostalCode";
export { validateDateOfBirth } from "./validateDateOfBirth";

import { validateFirstName } from "./validateFirstName";
import { validateLastName } from "./validateLastName";
import { validateStreetName } from "./validateStreetName";
import { validateTown } from "./validateTown";
import { validateHouseNumber } from "./validateHouseNumber";
import { validateApartmentNumber } from "./validateApartmentNumber";
import { validatePhoneNumber } from "./validatePhoneNumber";
import { validatePostalCode } from "./validatePostalCode";
import { validateDateOfBirth } from "./validateDateOfBirth";

export const validatorsByField: Record<string, (v: any) => string | null> = {
  firstName: validateFirstName,
  lastName: validateLastName,
  streetName: validateStreetName,
  houseNumber: validateHouseNumber,
  apartmentNumber: validateApartmentNumber,
  postalCode: validatePostalCode,
  town: validateTown,
  phoneNumber: validatePhoneNumber,
  dateOfBirth: validateDateOfBirth,
};
