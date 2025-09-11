import { validatorsByField } from "./validatorIndex";

/**
 * customer: object with fields (firstName, lastName, etc.)
 * returns: record fieldName -> error message
 */
export function validateCustomer(customer: Record<string, any>): Record<string, string> {
  const errors: Record<string, string> = {};

  for (const [fieldName, validator] of Object.entries(validatorsByField)) {
    // validator may accept second options param; we call with single arg
    const errorMessage = (validator as (v: any) => string | null)(customer?.[fieldName]);
    if (errorMessage) errors[fieldName] = errorMessage;
  }

  return errors;
}
