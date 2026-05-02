using Microsoft.AspNetCore.Mvc;
using IoTFleet.API.Services;
using IoTFleet.API.Models;

namespace IoTFleet.API.Controllers
{
    [ApiController]
    [Route("api/auth")]
    public class AuthController : ControllerBase
    {
        private readonly JwtService _jwt;

        public AuthController(JwtService jwt)
        {
            _jwt = jwt;
        }

        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginRequest data)
        {
            string user = data.Username;

            if (user == "admin")
            {
                var token = _jwt.Generate(user);
                return Ok(new { token });
            }

            return Unauthorized();
        }
    }
}