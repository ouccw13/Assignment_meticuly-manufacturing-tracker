using Microsoft.EntityFrameworkCore;
using meticuly_tracker_api.Models;

namespace meticuly_tracker_api;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Resource> Resources => Set<Resource>();
    public DbSet<ManufacturingOrder> Orders => Set<ManufacturingOrder>();
    public DbSet<ResourceLog> ResourceLogs => Set<ResourceLog>();
}