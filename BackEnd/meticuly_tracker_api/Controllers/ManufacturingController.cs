using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;
using meticuly_tracker_api.Services;

namespace meticuly_tracker_api.Controllers;

[ApiController]
[Route("api/manufacturing")]
public sealed class ManufacturingController(ManufacturingService manufacturingService) : ControllerBase
{
    [HttpGet("resources")]
    public async Task<IActionResult> GetResources(CancellationToken cancellationToken) =>
        Ok(await manufacturingService.GetResourcesAsync(cancellationToken));

    [HttpGet("orders")]
    public async Task<IActionResult> GetOrders(CancellationToken cancellationToken) =>
        Ok(await manufacturingService.GetOrdersAsync(cancellationToken));

    [HttpGet("logs")]
    public async Task<IActionResult> GetRecentLogs(CancellationToken cancellationToken) =>
        Ok(await manufacturingService.GetRecentLogsAsync(cancellationToken));

    [HttpPost("orders")]
    public async Task<IActionResult> CreateOrder(
        CreateOrderRequest request,
        CancellationToken cancellationToken)
    {
        try
        {
            return Ok(await manufacturingService.CreateOrderAsync(
                request.PatientName,
                request.ProductName,
                cancellationToken));
        }
        catch (ManufacturingRuleException exception)
        {
            return BadRequest(new { message = exception.Message });
        }
    }

    [HttpPost("orders/{orderId:int}/advance")]
    public async Task<IActionResult> AdvanceOrder(int orderId, CancellationToken cancellationToken)
    {
        try
        {
            var order = await manufacturingService.AdvanceOrderAsync(orderId, cancellationToken);
            return order is null ? NotFound() : Ok(order);
        }
        catch (ManufacturingRuleException exception)
        {
            return BadRequest(new { message = exception.Message });
        }
    }

    [HttpDelete("orders/{orderId:int}")]
    public async Task<IActionResult> DeleteOrder(int orderId, CancellationToken cancellationToken)
    {
        try
        {
            var deleted = await manufacturingService.DeleteOrderAsync(orderId, cancellationToken);
            return deleted ? NoContent() : NotFound();
        }
        catch (ManufacturingRuleException exception)
        {
            return BadRequest(new { message = exception.Message });
        }
    }

    [HttpPost("resources/{resourceId:int}/restock")]
    public async Task<IActionResult> RestockResource(int resourceId, CancellationToken cancellationToken)
    {
        var resource = await manufacturingService.RestockResourceAsync(resourceId, cancellationToken);
        return resource is null ? NotFound() : Ok(resource);
    }
}

public sealed class CreateOrderRequest {
    [Required]
    [StringLength(100, MinimumLength = 1)]
    public string PatientName { get; init; } = string.Empty;

    [Required]
    [StringLength(150, MinimumLength = 1)]
    public string ProductName { get; init; } = "ไม่ระบุสินค้า";
}
   