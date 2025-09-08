using Microsoft.EntityFrameworkCore;
using ContactBookApi.Models;

namespace ContactBookApi.Data
{
    public class AppDbContext : DbContext
    {
        public DbSet<Customer> Customers { get; set; } = null!;

        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        { }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Customer>()
                .Property<int>("Id");
            base.OnModelCreating(modelBuilder);
        }
    }
}
