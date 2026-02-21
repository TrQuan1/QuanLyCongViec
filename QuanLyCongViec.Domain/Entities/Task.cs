using System.ComponentModel.DataAnnotations.Schema;

namespace QuanLyCongViec.Domain.Entities
{
    public class Task
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string? Description { get; set; }
        public DateTime Deadline { get; set; }
        public int Status { get; set; } // 0: Mới, 1: Đang làm, 2: Hoàn thành

        // Liên kết với người dùng
        public int CreatedBy { get; set; }
        public virtual User? Creator { get; set; } // Navigation property
        public int? AssigneeId { get; set; } // Khóa ngoại (Lưu ID người làm)

        [ForeignKey("AssigneeId")]
        public virtual User? Assignee { get; set; } // Quan hệ (Để lấy thông tin User)
    }
}
