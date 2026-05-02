namespace IoTFleet.API.Models
{
    public class SensorData
    {
        public int Id { get; set; }
        public int DeviceId { get; set; }
        public double Fuel { get; set; }
        public double Temperature { get; set; }
        public double Lat { get; set; }
        public double Lng { get; set; }
        public DateTime Timestamp { get; set; }
    }
}