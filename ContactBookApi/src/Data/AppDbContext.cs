using ContactBookApi.src.Models;
using Microsoft.EntityFrameworkCore;

namespace ContactBookApi.src.Data
{
    public class AppDbContext : DbContext
    {
        public DbSet<Customer> Customers { get; set; } = null!;

        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Customer>()
                .HasKey(c => c.Id);

            modelBuilder.Entity<Customer>()
                .Property(c => c.Id)
                .HasDefaultValueSql("lower(hex(randomblob(16)))");

            base.OnModelCreating(modelBuilder);
        }
    }
}
