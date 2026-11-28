using Microsoft.EntityFrameworkCore;
using meticuly_tracker_api.Models;

namespace meticuly_tracker_api.Services;

public sealed class ManufacturingService(AppDbContext dbContext)
{
    private static readonly string[] StepNames =
    [
        "3D Design & Modeling",
        "3D Printing (Titanium)",
        "Post-Processing & QC",
        "Completed"
    ];

    // ฟังก์ชันดึงเวลาปัจจุบันของ Bangkok, Thailand (GMT+7)
    public static DateTime GetBangkokNow()
    {
        var bangkokZone = TimeZoneInfo.FindSystemTimeZoneById("SE Asia Standard Time");
        return TimeZoneInfo.ConvertTimeFromUtc(DateTime.UtcNow, bangkokZone);
    }

    public Task<List<Resource>> GetResourcesAsync(CancellationToken cancellationToken) =>
        dbContext.Resources.OrderBy(resource => resource.Id).ToListAsync(cancellationToken);

    public Task<List<ManufacturingOrder>> GetOrdersAsync(CancellationToken cancellationToken) =>
        dbContext.Orders.OrderByDescending(order => order.CreatedAt).ToListAsync(cancellationToken);

    public Task<List<ResourceLog>> GetRecentLogsAsync(CancellationToken cancellationToken) =>
        dbContext.ResourceLogs
            .OrderByDescending(log => log.Timestamp)
            .Take(20)
            .ToListAsync(cancellationToken);

    public async Task<ManufacturingOrder> CreateOrderAsync(
        string patientName,
        string productName,
        CancellationToken cancellationToken)
    {
        await using var transaction = await dbContext.Database.BeginTransactionAsync(cancellationToken);

        var normalizedPatientName = patientName.Trim();
        var existingCaseNumbers = await dbContext.Orders
            .Select(existingOrder => existingOrder.PatientName)
            .ToListAsync(cancellationToken);
        if (existingCaseNumbers.Any(existingCaseNumber =>
                string.Equals(
                    existingCaseNumber.Trim(),
                    normalizedPatientName,
                    StringComparison.OrdinalIgnoreCase)))
        {
            throw new ManufacturingRuleException(
                $"Case/reference \"{normalizedPatientName}\" already exists.");
        }

        var order = new ManufacturingOrder
        {
            OrderCode = $"MET-{DateTime.UtcNow:yyyyMMdd}-{Guid.NewGuid():N}"[..20].ToUpperInvariant(),
            PatientName = normalizedPatientName,
            ProductName = productName.Trim(),
            CurrentStep = 1
        };

        await ConsumeForStepAsync(order, 1, cancellationToken);
        dbContext.Orders.Add(order);
        await dbContext.SaveChangesAsync(cancellationToken);
        await transaction.CommitAsync(cancellationToken);

        return order;
    }

    public async Task<ManufacturingOrder?> AdvanceOrderAsync(int orderId, CancellationToken cancellationToken)
    {
        await using var transaction = await dbContext.Database.BeginTransactionAsync(cancellationToken);

        var order = await dbContext.Orders.SingleOrDefaultAsync(
            item => item.Id == orderId,
            cancellationToken);
        if (order is null)
        {
            return null;
        }

        if (order.CurrentStep >= StepNames.Length)
        {
            throw new ManufacturingRuleException("This order is already completed.");
        }

        var nextStep = order.CurrentStep + 1;
        await ConsumeForStepAsync(order, nextStep, cancellationToken);
        order.CurrentStep = nextStep;
        await dbContext.SaveChangesAsync(cancellationToken);
        await transaction.CommitAsync(cancellationToken);

        return order;
    }

    public async Task<bool> DeleteOrderAsync(int orderId, CancellationToken cancellationToken)
    {
        await using var transaction = await dbContext.Database.BeginTransactionAsync(cancellationToken);

        var order = await dbContext.Orders.SingleOrDefaultAsync(
            item => item.Id == orderId,
            cancellationToken);
        if (order is null)
        {
            return false;
        }

        if (order.CurrentStep != 1)
        {
            throw new ManufacturingRuleException(
                "Only orders before machine production can be deleted.");
        }

        var logs = await dbContext.ResourceLogs
            .Where(log => log.OrderCode == order.OrderCode)
            .ToListAsync(cancellationToken);

        foreach (var log in logs)
        {
            var resource = await dbContext.Resources.SingleOrDefaultAsync(
                item => item.Name == log.ResourceName,
                cancellationToken);
            if (resource is null)
            {
                throw new ManufacturingRuleException(
                    $"Cannot restore {log.ResourceName}: resource was not found.");
            }

            resource.CurrentStock = Math.Min(
                resource.MaxStock,
                resource.CurrentStock + log.AmountUsed);
        }

        dbContext.ResourceLogs.RemoveRange(logs);
        dbContext.Orders.Remove(order);
        await dbContext.SaveChangesAsync(cancellationToken);
        await transaction.CommitAsync(cancellationToken);

        return true;
    }

    public async Task<Resource?> RestockResourceAsync(int resourceId, CancellationToken cancellationToken)
    {
        var resource = await dbContext.Resources.SingleOrDefaultAsync(
            item => item.Id == resourceId,
            cancellationToken);
        if (resource is null)
        {
            return null;
        }

        resource.CurrentStock = resource.MaxStock;
        await dbContext.SaveChangesAsync(cancellationToken);
        return resource;
    }

    private async Task ConsumeForStepAsync(
        ManufacturingOrder order,
        int step,
        CancellationToken cancellationToken)
    {
        switch (step)
        {
            case 1:
                await ConsumeAsync(order, step, "Engineering Labour", 2, cancellationToken);
                break;
            case 2:
                await ConsumeAsync(order, step, "Titanium Powder", 200, cancellationToken);
                await ConsumeAsync(order, step, "Biocompatible Resin", 150, cancellationToken);
                await ConsumeAsync(order, step, "Argon Gas", 10, cancellationToken);
                await ConsumeAsync(order, step, "3D Printer Time", 4, cancellationToken);
                break;
            case 3:
                await ConsumeAsync(order, step, "Engineering Labour", 3, cancellationToken);
                break;
        }
    }

    private async Task ConsumeAsync(
        ManufacturingOrder order,
        int step,
        string resourceName,
        decimal amount,
        CancellationToken cancellationToken)
    {
        var resource = await dbContext.Resources.SingleOrDefaultAsync(
            item => item.Name == resourceName,
            cancellationToken);
        if (resource is null || resource.CurrentStock < amount)
        {
            var available = resource?.CurrentStock ?? 0;
            throw new ManufacturingRuleException(
                $"Insufficient {resourceName}: {available} {resource?.Unit ?? "units"} available; {amount} required.");
        }

        resource.CurrentStock -= amount;
        dbContext.ResourceLogs.Add(new ResourceLog
        {
            OrderCode = order.OrderCode,
            StepName = StepNames[step - 1],
            ResourceName = resource.Name,
            AmountUsed = amount
        });
    }
}

public sealed class ManufacturingRuleException(string message) : Exception(message);