// Repositories/ICustomerRepository.cs
using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using ContactBookApi.src.Dtos;
using ContactBookApi.src.Models;

namespace ContactBookApi.src.Repositories
{
    public interface ICustomerRepository
    {
        Task<List<Customer>> GetAllAsync();
        Task<Customer?> GetByIdAsync(Guid id);
        Task<List<Customer>> AddAsync(IEnumerable<CustomerCreateDto> toAdd);
        Task<List<Customer>> UpdateAsync(IEnumerable<CustomerUpdateDto> toUpdate);
        Task<List<Customer>> DeleteAsync(IEnumerable<Guid> ids);
        Task<List<Customer>> ApplyBatchAsync(BatchDto batch);
    }
}
