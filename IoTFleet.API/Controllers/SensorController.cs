using Microsoft.AspNetCore.Mvc;
using IoTFleet.API.Data;
using IoTFleet.API.Models;
using IoTFleet.API.Hubs;
using Microsoft.AspNetCore.SignalR;
using IoTFleet.API.Services;

namespace IoTFleet.API.Controllers
{
    [ApiController]
    [Route("api/sensor")]
    public class SensorController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IHubContext<VehicleHub> _hub;
        private readonly JwtService _jwtService;

        public SensorController(
            AppDbContext context,
            IHubContext<VehicleHub> hub,
            JwtService jwtService
)
        {
            _context = context;
            _hub = hub;
            _jwtService = jwtService;
        }

        [HttpPost]
        public async Task<IActionResult> Add([FromBody] SensorData data)
        {
            var authHeader = Request.Headers["Authorization"].ToString();

            if (string.IsNullOrEmpty(authHeader) || !authHeader.StartsWith("Bearer "))
                return Unauthorized();

            var token = authHeader.Replace("Bearer ", "");

            if (!_jwtService.Validate(token))
                return Unauthorized();

            data.Timestamp = DateTime.UtcNow;

            _context.SensorData.Add(data);
            await _context.SaveChangesAsync();

            var last = _context.SensorData
                .Where(x => x.DeviceId == data.DeviceId)
                .OrderByDescending(x => x.Timestamp)
                .Take(5)
                .ToList();

            double avg = last.Count > 1
                ? last.Zip(last.Skip(1), (a, b) => Math.Abs(a.Fuel - b.Fuel)).Average()
                : 0.1;

            if (avg == 0) avg = 0.1;

            double autonomy = data.Fuel / avg;
            bool alert = autonomy < 1;

            await _hub.Clients.All.SendAsync("vehicle:update", new
            {
                deviceId = data.DeviceId,
                fuel = data.Fuel,
                temperature = data.Temperature,
                lat = data.Lat,
                lng = data.Lng,
                alert
            });

            return Ok(new { alert });
        }
    }
}