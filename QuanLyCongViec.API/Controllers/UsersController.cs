using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using QuanLyCongViec.Application.DTOs; 
using QuanLyCongViec.Domain.Entities;
using QuanLyCongViec.Infrastructure.Persistence;

[Authorize]
[Route("api/[controller]")]
[ApiController]
public class UsersController : ControllerBase
{
    private readonly AppDbContext _context;

    public UsersController(AppDbContext context)
    {
        _context = context;
    }

    // 1. Lấy danh sách
    [HttpGet]
    public async Task<ActionResult<IEnumerable<User>>> GetUsers()
    {
        return await _context.Users.Include(u => u.Unit).ToListAsync();
    }

    // 2. Thêm nhân viên mới
    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<User>> CreateUser([FromBody] CreateUserDto dto)
    {
        // Kiểm tra trùng tên
        if (await _context.Users.AnyAsync(u => u.UserName == dto.UserName))
        {
            return BadRequest("Tên đăng nhập đã tồn tại!");
        }

        // Tự chuyển đổi từ DTO sang User Entity
        var newUser = new User
        {
            UserName = dto.UserName,
            PasswordHash = dto.PasswordHash, 
            FullName = dto.FullName,
            UnitId = dto.UnitId,
            Role = dto.Role ?? "Employee", 
            IsActive = true,
            CreatedAt = DateTime.Now
        };

        _context.Users.Add(newUser);
        await _context.SaveChangesAsync();

        return Ok(newUser);
    }

    // 3. Cập nhật nhân viên
    [HttpPut("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateUser(int id, User user)
    {
        if (id != user.Id) return BadRequest();

        var existingUser = await _context.Users.FindAsync(id);
        if (existingUser == null) return NotFound();

        // Cập nhật thông tin
        existingUser.UserName = user.UserName;
        existingUser.FullName = user.FullName;
        existingUser.UnitId = user.UnitId;
        existingUser.Role = user.Role;

        // Chỉ đổi mật khẩu nếu người dùng nhập mới (chuỗi không rỗng)
        if (!string.IsNullOrEmpty(user.PasswordHash))
        {
            existingUser.PasswordHash = user.PasswordHash;
        }

        await _context.SaveChangesAsync();
        return NoContent();
    }

    // 4. Xóa nhân viên
    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeleteUser(int id)
    {
        var user = await _context.Users.FindAsync(id);
        if (user == null) return NotFound();

        _context.Users.Remove(user);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}