using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using QuanLyCongViec.Domain.Entities;
using QuanLyCongViec.Infrastructure.Persistence;

[Authorize]
[Route("api/[controller]")]
[ApiController]
public class UnitsController : ControllerBase
{
    private readonly AppDbContext _context;

    public UnitsController(AppDbContext context)
    {
        _context = context;
    }

    // 1. Lấy danh sách
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Unit>>> GetUnits()
    {
        return await _context.Units.ToListAsync();
    }

    // 2. Thêm mới
    [HttpPost]
    public async Task<ActionResult<Unit>> CreateUnit(Unit unit)
    {
        _context.Units.Add(unit);
        await _context.SaveChangesAsync();
        return Ok(unit);
    }

    // 3. SỬA (Update)
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateUnit(int id, Unit unit)
    {
        if (id != unit.Id) return BadRequest();
        _context.Entry(unit).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    // 4. XÓA (Delete)
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteUnit(int id)
    {
        var unit = await _context.Units.FindAsync(id);
        if (unit == null) return NotFound();

        _context.Units.Remove(unit);
        await _context.SaveChangesAsync();

        return NoContent(); // Xóa thành công
    }
}