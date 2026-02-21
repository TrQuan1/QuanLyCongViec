namespace QuanLyCongViec.Application.DTOs
{
    public class CreateUserDto
    {
        public string UserName { get; set; }
        public string PasswordHash { get; set; } // Ở đây KHÔNG có [JsonIgnore] nên sẽ nhận được pass
        public string FullName { get; set; }
        public int UnitId { get; set; }
        public string Role { get; set; }
    }
}