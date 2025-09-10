using System;
using System.Collections.Generic;

namespace ContactBookApi.src.Dtos
{
    public class BatchDto
    {
        public List<CustomerCreateDto>? Added { get; set; }
        public List<CustomerUpdateDto>? Updated { get; set; }
        public List<Guid>? DeletedIds { get; set; }
    }
}
