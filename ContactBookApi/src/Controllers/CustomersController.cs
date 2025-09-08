using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ContactBookApi.Data;
using ContactBookApi.Models;

namespace ContactBookApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CustomersController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly ILogger<CustomersController> _logger;

    public CustomersController(AppDbContext db, ILogger<CustomersController> logger)
    {
        _db = db;
        _logger = logger;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var customers = await _db.Customers.AsNoTracking().ToListAsync();
        return Ok(customers);
    }

    public class BatchDto
    {
        public List<Customer>? Added { get; set; }
        public List<Customer>? Updated { get; set; }
        public List<int>? DeletedIds { get; set; }
    }

    [HttpPost("batch")]
    public async Task<IActionResult> ApplyBatch([FromBody] BatchDto dto)
    {
        using var tx = await _db.Database.BeginTransactionAsync();

        try
        {
            if (dto.DeletedIds != null && dto.DeletedIds.Count > 0)
            {
                var toDelete = await _db.Customers.Where(c => dto.DeletedIds.Contains(c.Id)).ToListAsync();
                _db.Customers.RemoveRange(toDelete);
            }

            if (dto.Updated != null && dto.Updated.Count > 0)
            {
                foreach (var updated in dto.Updated)
                {
                    var existing = await _db.Customers.FindAsync(updated.Id);
                    if (existing != null)
                    {
                        existing.FirstName = updated.FirstName;
                        existing.LastName = updated.LastName;
                        existing.StreetName = updated.StreetName;
                        existing.HouseNumber = updated.HouseNumber;
                        existing.ApartmentNumber = updated.ApartmentNumber;
                        existing.PostalCode = updated.PostalCode;
                        existing.Town = updated.Town;
                        existing.PhoneNumber = updated.PhoneNumber;
                        existing.DateOfBirth = updated.DateOfBirth;
                        _db.Customers.Update(existing);
                    }
                }
            }

            if (dto.Added != null && dto.Added.Count > 0)
            {
                foreach (var a in dto.Added)
                {
                    a.Id = 0;
                    _db.Customers.Add(a);
                }
            }

            await _db.SaveChangesAsync();
            await tx.CommitAsync();

            var all = await _db.Customers.AsNoTracking().ToListAsync();
            return Ok(all);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error applying batch");
            await tx.RollbackAsync();
            return StatusCode(500, "Failed to apply changes");
        }
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var c = await _db.Customers.FindAsync(id);
        if (c == null) return NotFound();
        _db.Customers.Remove(c);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
