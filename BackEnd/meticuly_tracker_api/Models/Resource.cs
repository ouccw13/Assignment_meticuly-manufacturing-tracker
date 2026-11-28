namespace meticuly_tracker_api.Models;

public class Resource
{
    public int Id { get; set; }
    public required string Name { get; set; }
    public decimal CurrentStock { get; set; }
    public decimal MaxStock { get; set; }
    public required string Unit { get; set; }
}
