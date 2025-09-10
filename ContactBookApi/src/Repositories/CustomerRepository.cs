// Repositories/CustomerRepository.cs
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using ContactBookApi.src.Data;
using ContactBookApi.src.Dtos;
using ContactBookApi.src.Models;
using ContactBookApi.src.Repositories;
using Microsoft.EntityFrameworkCore;

namespace ContactBookApi.src.Repositories
{
    public class CustomerRepository : ICustomerRepository
    {
        private readonly AppDbContext _db;

        public CustomerRepository(AppDbContext db)
        {
            _db = db;
        }

        public async Task<List<Customer>> GetAllAsync()
        {
            return await _db.Customers.AsNoTracking().ToListAsync();
        }

        public async Task<Customer?> GetByIdAsync(Guid id)
        {
            return await _db.Customers.FindAsync(id);
        }

        public async Task<List<Customer>> AddAsync(IEnumerable<CustomerCreateDto> toAdd)
        {
            if (toAdd == null) return await GetAllAsync();

            foreach (var dto in toAdd)
            {
                var entity = new Customer
                {
                    Id = Guid.NewGuid(),
                    FirstName = dto.FirstName,
                    LastName = dto.LastName,
                    StreetName = dto.StreetName,
                    HouseNumber = dto.HouseNumber,
                    ApartmentNumber = dto.ApartmentNumber,
                    PostalCode = dto.PostalCode,
                    Town = dto.Town,
                    PhoneNumber = dto.PhoneNumber,
                    DateOfBirth = dto.DateOfBirth
                };
                _db.Customers.Add(entity);
            }

            await _db.SaveChangesAsync();
            return await GetAllAsync();
        }

        public async Task<List<Customer>> UpdateAsync(IEnumerable<CustomerUpdateDto> toUpdate)
        {
            if (toUpdate == null) return await GetAllAsync();

            foreach (var dto in toUpdate)
            {
                var existing = await _db.Customers.FindAsync(dto.Id);
                if (existing == null) continue;
                existing.FirstName = dto.FirstName;
                existing.LastName = dto.LastName;
                existing.StreetName = dto.StreetName;
                existing.HouseNumber = dto.HouseNumber;
                existing.ApartmentNumber = dto.ApartmentNumber;
                existing.PostalCode = dto.PostalCode;
                existing.Town = dto.Town;
                existing.PhoneNumber = dto.PhoneNumber;
                existing.DateOfBirth = dto.DateOfBirth;
                _db.Customers.Update(existing);
            }

            await _db.SaveChangesAsync();
            return await GetAllAsync();
        }

        public async Task<List<Customer>> DeleteAsync(IEnumerable<Guid> ids)
        {
            if (ids == null) return await GetAllAsync();

            var toDelete = await _db.Customers.Where(c => ids.Contains(c.Id)).ToListAsync();
            if (toDelete.Count > 0)
            {
                _db.Customers.RemoveRange(toDelete);
                await _db.SaveChangesAsync();
            }

            return await GetAllAsync();
        }

        public async Task<List<Customer>> ApplyBatchAsync(BatchDto batch)
        {
            using var tx = await _db.Database.BeginTransactionAsync();

            try
            {
                if (batch.DeletedIds is { Count: > 0 })
                {
                    var toDelete = await _db.Customers.Where(c => batch.DeletedIds.Contains(c.Id)).ToListAsync();
                    if (toDelete.Count > 0) _db.Customers.RemoveRange(toDelete);
                }

                if (batch.Updated is { Count: > 0 })
                {
                    foreach (var dto in batch.Updated)
                    {
                        var existing = await _db.Customers.FindAsync(dto.Id);
                        if (existing == null) continue;
                        existing.FirstName = dto.FirstName;
                        existing.LastName = dto.LastName;
                        existing.StreetName = dto.StreetName;
                        existing.HouseNumber = dto.HouseNumber;
                        existing.ApartmentNumber = dto.ApartmentNumber;
                        existing.PostalCode = dto.PostalCode;
                        existing.Town = dto.Town;
                        existing.PhoneNumber = dto.PhoneNumber;
                        existing.DateOfBirth = dto.DateOfBirth;
                        _db.Customers.Update(existing);
                    }
                }

                if (batch.Added is { Count: > 0 })
                {
                    foreach (var dto in batch.Added)
                    {
                        var entity = new Customer
                        {
                            Id = Guid.NewGuid(),
                            FirstName = dto.FirstName,
                            LastName = dto.LastName,
                            StreetName = dto.StreetName,
                            HouseNumber = dto.HouseNumber,
                            ApartmentNumber = dto.ApartmentNumber,
                            PostalCode = dto.PostalCode,
                            Town = dto.Town,
                            PhoneNumber = dto.PhoneNumber,
                            DateOfBirth = dto.DateOfBirth
                        };
                        _db.Customers.Add(entity);
                    }
                }

                await _db.SaveChangesAsync();
                await tx.CommitAsync();

                return await GetAllAsync();
            }
            catch
            {
                await tx.RollbackAsync();
                throw;
            }
        }
    }
}
