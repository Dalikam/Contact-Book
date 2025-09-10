using System;

namespace ContactBookApi.src.Dtos
{
    public record CustomerDto(
        Guid Id,
        string FirstName,
        string LastName,
        string StreetName,
        string HouseNumber,
        string? ApartmentNumber,
        string PostalCode,
        string Town,
        string PhoneNumber,
        DateTime DateOfBirth
    );
}
