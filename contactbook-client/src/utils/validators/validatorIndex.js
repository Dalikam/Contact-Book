import { validateFirstName } from "./validateFirstName.js";
import { validateLastName } from "./validateLastName.js";
import { validateStreetName } from "./validateStreetName.js";
import { validateTown } from "./validateTown.js";
import { validateHouseNumber } from "./validateHouseNumber.js";
import { validateApartmentNumber } from "./validateApartmentNumber.js";
import { validatePhoneNumber } from "./validatePhoneNumber.js";
import { validatePostalCode } from "./validatePostalCode.js";
import { validateDateOfBirth } from "./validateDateOfBirth.js";

export { validateFirstName } from "./validateFirstName.js";
export { validateLastName } from "./validateLastName.js";
export { validateStreetName } from "./validateStreetName.js";
export { validateTown } from "./validateTown.js";
export { validateHouseNumber } from "./validateHouseNumber.js";
export { validateApartmentNumber } from "./validateApartmentNumber.js";
export { validatePhoneNumber } from "./validatePhoneNumber.js";
export { validatePostalCode } from "./validatePostalCode.js";
export { validateDateOfBirth } from "./validateDateOfBirth.js";

export const validatorsByField = {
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
