export interface Customer {
  id?: string | number;
  firstName: string;
  lastName: string;
  streetName: string;
  houseNumber: string;
  apartmentNumber: string;
  postalCode: string;
  town: string;
  phoneNumber: string;
  dateOfBirth: string;
}

export function emptyCustomer(): Customer {
  return {
    firstName: "",
    lastName: "",
    streetName: "",
    houseNumber: "",
    apartmentNumber: "",
    postalCode: "",
    town: "",
    phoneNumber: "",
    dateOfBirth: "",
  };
}