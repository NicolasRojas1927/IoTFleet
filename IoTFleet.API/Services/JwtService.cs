using System.Text;
using System.Security.Cryptography;

namespace IoTFleet.API.Services
{
    public class JwtService
    {
        private string key = "super_secret_key";

        public string Generate(string username)
        {
            var header = Convert.ToBase64String(
                Encoding.UTF8.GetBytes("{\"alg\":\"HS256\",\"typ\":\"JWT\"}"));

            var payload = Convert.ToBase64String(
                Encoding.UTF8.GetBytes($"{{\"user\":\"{username}\"}}"));

            var signature = Convert.ToBase64String(
                new HMACSHA256(Encoding.UTF8.GetBytes(key))
                .ComputeHash(Encoding.UTF8.GetBytes($"{header}.{payload}")));

            return $"{header}.{payload}.{signature}";
        }

        public bool Validate(string token)
        {
            try
            {
                var parts = token.Split('.');
                if (parts.Length != 3) return false;

                var header = parts[0];
                var payload = parts[1];
                var signature = parts[2];

                var computedSignature = Convert.ToBase64String(
                    new HMACSHA256(Encoding.UTF8.GetBytes(key))
                    .ComputeHash(Encoding.UTF8.GetBytes($"{header}.{payload}"))
                );

                return signature == computedSignature;
            }
            catch
            {
                return false;
            }
        }
    }
}