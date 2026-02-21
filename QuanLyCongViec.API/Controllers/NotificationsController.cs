using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using QuanLyCongViec.Application.Interfaces;
using QuanLyCongViec.Domain.Entities;

namespace QuanLyCongViec.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class NotificationsController : ControllerBase
    {
        private readonly IGenericRepository<Notification> _notifRepo;

        public NotificationsController(IGenericRepository<Notification> notifRepo)
        {
            _notifRepo = notifRepo;
        }

        [HttpGet("{userId}")]
        public async Task<IActionResult> GetMyNotifications(int userId)
        {
            // Lấy tất cả thông báo của User này, sắp xếp mới nhất lên đầu
            var all = await _notifRepo.GetAllAsync();
            var myNotifs = all.Where(n => n.UserId == userId)
                              .OrderByDescending(n => n.CreatedAt)
                              .Take(10) // Lấy 10 cái mới nhất thôi
                              .ToList();
            return Ok(myNotifs);
        }

        
        [HttpPatch("{id}/read")]
        public async Task<IActionResult> MarkAsRead(int id)
        {
            var notif = await _notifRepo.GetByIdAsync(id);
            if (notif == null) return NotFound();

            notif.IsRead = true; // Đánh dấu đã đọc
            await _notifRepo.UpdateAsync(notif);
            await _notifRepo.SaveChangesAsync();

            return Ok(new { message = "Đã đánh dấu đã đọc" });
        }

        
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteNotification(int id)
        {
            await _notifRepo.DeleteAsync(id);
            await _notifRepo.SaveChangesAsync();
            return Ok(new { message = "Đã xóa" });
        }
    }
}