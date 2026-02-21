namespace QuanLyCongViec.Application.DTOs
{
    public class UpdateProgressDto
    {
        public int TaskId { get; set; }
        public int Percentage { get; set; }
        public string? Description { get; set; }
        public int UserId { get; set; }
        //lưu đường dẫn file sau khi upload xong
        public string? FilePath { get; set; }
    }
}