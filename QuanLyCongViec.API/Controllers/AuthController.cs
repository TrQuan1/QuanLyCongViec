using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.EntityFrameworkCore;
using QuanLyCongViec.Infrastructure.Persistence;
using QuanLyCongViec.Domain.Entities;

[Route("api/[controller]")]
[ApiController]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _context;

    public AuthController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest request)
    {
        // 1. Tìm user trong Database (Khớp Username và Password)
        var user = await _context.Users
            .FirstOrDefaultAsync(u => u.UserName == request.Username && u.PasswordHash == request.Password);

        if (user == null)
        {
            return Unauthorized("Sai tài khoản hoặc mật khẩu!");
        }

        // 2. Nếu tìm thấy -> Tạo Token chứa đầy đủ thông tin (Id, Role)
        var tokenHandler = new JwtSecurityTokenHandler();
        var key = Encoding.ASCII.GetBytes("Chuoi_Mat_Ma_Bi_Mat_Cua_Quan_123456789"); // Khớp Program.cs

        var tokenDescriptor = new SecurityTokenDescriptor
        {
            Subject = new ClaimsIdentity(new[]
            {
                new Claim(ClaimTypes.Name, user.UserName),
                new Claim("id", user.Id.ToString()),    
                new Claim(ClaimTypes.Role, user.Role)   //Gửi Role về để Frontend check isAdmin
            }),
            Expires = DateTime.UtcNow.AddDays(7),
            SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
        };

        var token = tokenHandler.CreateToken(tokenDescriptor);

        // 3. Trả về User Object đầy đủ (để lưu vào LocalStorage)
        return Ok(new
        {
            Token = tokenHandler.WriteToken(token),
            Id = user.Id,
            Username = user.UserName,
            FullName = user.FullName,
            Role = user.Role,
            UnitId = user.UnitId
        });
    }
}

public class LoginRequest
{
    public string Username { get; set; }
    public string Password { get; set; }
}