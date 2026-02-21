using System.Text.Json.Serialization;

namespace QuanLyCongViec.Domain.Entities
{
    public class Unit
    {
        public int Id { get; set; }
        public string UnitName { get; set; } // Khớp với MySQL
        public string? Description { get; set; }
        public string? Manager { get; set; } // Khớp với giao diện
        public DateTime CreatedAt { get; set; } = DateTime.Now;

        [JsonIgnore] // Ngắt vòng lặp vô tận gây lỗi 500
        public virtual ICollection<User> Users { get; set; } = new List<User>();
    }
}