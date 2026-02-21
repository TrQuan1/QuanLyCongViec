using System.ComponentModel.DataAnnotations;

namespace QuanLyCongViec.Domain.Entities
{
    public class Notification
    {
        [Key]
        public int Id { get; set; }
        public int UserId { get; set; } // Người nhận thông báo
        public string Message { get; set; } // Nội dung: "Sếp đã duyệt bài..."
        public bool IsRead { get; set; } = false; // Đã xem chưa
        public DateTime CreatedAt { get; set; } = DateTime.Now;
    }
}