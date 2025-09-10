using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using ContactBookApi.src.Dtos;
using ContactBookApi.src.Repositories;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;

namespace ContactBookApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CustomersController : ControllerBase
    {
        private readonly ICustomerRepository _repo;
        private readonly ILogger<CustomersController> _logger;

        public CustomersController(ICustomerRepository repo, ILogger<CustomersController> logger)
        {
            _repo = repo;
            _logger = logger;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var all = await _repo.GetAllAsync();
            var dtos = all.ConvertAll(c => new CustomerDto(
                c.Id, c.FirstName, c.LastName, c.StreetName, c.HouseNumber,
                c.ApartmentNumber, c.PostalCode, c.Town, c.PhoneNumber, c.DateOfBirth));
            return Ok(dtos);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CustomerCreateDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            var updated = await _repo.AddAsync(new[] { dto });
            var dtos = updated.ConvertAll(c => new CustomerDto(
                c.Id, c.FirstName, c.LastName, c.StreetName, c.HouseNumber,
                c.ApartmentNumber, c.PostalCode, c.Town, c.PhoneNumber, c.DateOfBirth));
            return Ok(dtos);
        }

        [HttpPut("{id:guid}")]
        public async Task<IActionResult> Update(Guid id, [FromBody] CustomerUpdateDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            if (id != dto.Id) return BadRequest("Id mismatch");

            var updated = await _repo.UpdateAsync(new[] { dto });
            var dtos = updated.ConvertAll(c => new CustomerDto(
                c.Id, c.FirstName, c.LastName, c.StreetName, c.HouseNumber,
                c.ApartmentNumber, c.PostalCode, c.Town, c.PhoneNumber, c.DateOfBirth));
            return Ok(dtos);
        }

        [HttpPost("batch")]
        public async Task<IActionResult> ApplyBatch([FromBody] BatchDto batch)
        {
            try
            {
                var updatedAll = await _repo.ApplyBatchAsync(batch);
                var dtos = updatedAll.ConvertAll(c => new CustomerDto(
                    c.Id, c.FirstName, c.LastName, c.StreetName, c.HouseNumber,
                    c.ApartmentNumber, c.PostalCode, c.Town, c.PhoneNumber, c.DateOfBirth));
                return Ok(dtos);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to apply batch");
                return StatusCode(500, "Failed to apply changes");
            }
        }

        [HttpDelete("{id:guid}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var updated = await _repo.DeleteAsync(new[] { id });
            return NoContent();
        }
    }
}
