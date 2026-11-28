namespace meticuly_tracker_api.Models;

public class ManufacturingOrder
{
    public static DateTime GetBangkokNow()
    {
        var bangkokZone = TimeZoneInfo.FindSystemTimeZoneById("SE Asia Standard Time");
        return TimeZoneInfo.ConvertTimeFromUtc(DateTime.UtcNow, bangkokZone);
    }
    public int Id { get; set; }
    public required string OrderCode { get; set; }
    public required string PatientName { get; set; }
    public string ProductName { get; set; } = string.Empty;
    public int CurrentStep { get; set; }
    public DateTime CreatedAt { get; set; } = GetBangkokNow();
}
