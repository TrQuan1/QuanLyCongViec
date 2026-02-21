namespace QuanLyCongViec.Application.DTOs
{
    public class CreateTaskDto
    {
        public string Title { get; set; } = string.Empty;
        public string? Description { get; set; }
        public DateTime Deadline { get; set; }
        public int CreatedBy { get; set; } // ID của người giao việc
        public int? AssigneeId { get; set; }
    }
}