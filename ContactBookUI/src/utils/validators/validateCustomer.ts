import { validatorsByField } from "./validatorIndex";

export function validateCustomer(customer: Record<string, any>): Record<string, string> {
  const errors: Record<string, string> = {};

  for (const [fieldName, validator] of Object.entries(validatorsByField)) {
    const errorMessage = (validator as (v: any) => string | null)(customer?.[fieldName]);
    if (errorMessage) errors[fieldName] = errorMessage;
  }

  return errors;
}
