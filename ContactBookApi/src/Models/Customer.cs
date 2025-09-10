using System;
using System.ComponentModel.DataAnnotations;

namespace ContactBookApi.src.Models
{
    public class Customer
    {
        public Guid Id { get; set; }

        [Required] public string FirstName { get; set; } = string.Empty;
        [Required] public string LastName { get; set; } = string.Empty;
        [Required] public string StreetName { get; set; } = string.Empty;
        [Required] public string HouseNumber { get; set; } = string.Empty;
        public string? ApartmentNumber { get; set; }
        [Required] public string PostalCode { get; set; } = string.Empty;
        [Required] public string Town { get; set; } = string.Empty;
        [Required] public string PhoneNumber { get; set; } = string.Empty;
        [Required] public DateTime DateOfBirth { get; set; }
    }
}
