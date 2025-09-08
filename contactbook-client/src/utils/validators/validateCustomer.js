import { validateFirstName } from "./validateFirstName";
import { validateLastName } from "./validateLastName";
import { validateStreetName } from "./validateStreetName";
import { validateHouseNumber } from "./validateHouseNumber";
import { validateApartmentNumber } from "./validateApartmentNumber";
import { validatePostalCode } from "./validatePostalCode";
import { validateTown } from "./validateTown";
import { validatePhoneNumber } from "./validatePhoneNumber";
import { validateDateOfBirth } from "./validateDateOfBirth";

/**
 * Run all per-field validators and return an errors object:
 * { firstName: "Required", phoneNumber: "Invalid phone", ... }
 * Empty object => no errors.
 */
export function validateCustomer(customer) {
  const errors = {};

  const firstNameError = validateFirstName(customer.firstName);
  if (firstNameError) errors.firstName = firstNameError;

  const lastNameError = validateLastName(customer.lastName);
  if (lastNameError) errors.lastName = lastNameError;

  const streetNameError = validateStreetName(customer.streetName);
  if (streetNameError) errors.streetName = streetNameError;

  const houseNumberError = validateHouseNumber(customer.houseNumber);
  if (houseNumberError) errors.houseNumber = houseNumberError;

  const apartmentNumberError = validateApartmentNumber(customer.apartmentNumber);
  if (apartmentNumberError) errors.apartmentNumber = apartmentNumberError;

  const postalCodeError = validatePostalCode(customer.postalCode);
  if (postalCodeError) errors.postalCode = postalCodeError;

  const townError = validateTown(customer.town);
  if (townError) errors.town = townError;

  const phoneNumberError = validatePhoneNumber(customer.phoneNumber);
  if (phoneNumberError) errors.phoneNumber = phoneNumberError;

  const dateOfBirthError = validateDateOfBirth(customer.dateOfBirth);
  if (dateOfBirthError) errors.dateOfBirth = dateOfBirthError;

  return errors;
}
