namespace meticuly_tracker_api.Models;

public class ResourceLog
{
    public static DateTime GetBangkokNow()
    {
        var bangkokZone = TimeZoneInfo.FindSystemTimeZoneById("SE Asia Standard Time");
        return TimeZoneInfo.ConvertTimeFromUtc(DateTime.UtcNow, bangkokZone);
    }   
    public int Id { get; set; }
    public DateTime Timestamp { get; set; } = GetBangkokNow();
    public required string OrderCode { get; set; }
    public required string StepName { get; set; }
    public required string ResourceName { get; set; }
    public decimal AmountUsed { get; set; }
}
