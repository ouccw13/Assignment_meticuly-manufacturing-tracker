using Microsoft.EntityFrameworkCore;
using meticuly_tracker_api;
using meticuly_tracker_api.Models;
using meticuly_tracker_api.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite($"Data Source={Path.Combine(builder.Environment.ContentRootPath, "Meticuly.db")}"));
builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy =>
        policy.WithOrigins("http://localhost:3000")
            .AllowAnyHeader()
            .AllowAnyMethod());
});
builder.Services.AddControllers();
builder.Services.AddScoped<ManufacturingService>();
builder.Services.AddOpenApi();

var app = builder.Build();

await using (var scope = app.Services.CreateAsyncScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    await dbContext.Database.EnsureCreatedAsync();

    await dbContext.Database.OpenConnectionAsync();
    var hasProductNameColumn = false;
    try
    {
        await using var command = dbContext.Database.GetDbConnection().CreateCommand();
        command.CommandText = "PRAGMA table_info('Orders');";
        await using var reader = await command.ExecuteReaderAsync();
        while (await reader.ReadAsync())
        {
            if (reader.GetString(1) == nameof(ManufacturingOrder.ProductName))
            {
                hasProductNameColumn = true;
                break;
            }
        }
    }
    finally
    {
        await dbContext.Database.CloseConnectionAsync();
    }

    if (!hasProductNameColumn)
    {
        await dbContext.Database.ExecuteSqlRawAsync(
            "ALTER TABLE \"Orders\" ADD COLUMN \"ProductName\" TEXT NOT NULL DEFAULT '';");
    }

    if (!await dbContext.Resources.AnyAsync())
    {
        dbContext.Resources.AddRange(
            new Resource { Name = "Titanium Powder", CurrentStock = 2000, MaxStock = 2000, Unit = "grams" },
            new Resource { Name = "Biocompatible Resin", Unit = "ml", CurrentStock = 1500, MaxStock = 1500 },
             new Resource { Name = "Argon Gas", Unit = "liters", CurrentStock = 500, MaxStock = 500 },
            new Resource { Name = "Engineering Labour", CurrentStock = 100, MaxStock = 100, Unit = "hours" },
            new Resource { Name = "3D Printer Time", CurrentStock = 100, MaxStock = 100, Unit = "hours" });
    }

    await dbContext.SaveChangesAsync();
}

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseCors("Frontend");
app.UseHttpsRedirection();
app.MapControllers();

app.Run();
