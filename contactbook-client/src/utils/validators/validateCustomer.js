import { validatorsByField } from "./validatorIndex.js";

export function validateCustomer(customer) {
  const errors = {};

  for (const [fieldName, validator] of Object.entries(validatorsByField)) {
    const errorMessage = validator(customer[fieldName]);
    if (errorMessage) errors[fieldName] = errorMessage;
  }

  return errors;
}
