using Microsoft.AspNetCore.Mvc;

namespace QuanLyCongViec.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FilesController : ControllerBase
    {
        private readonly IWebHostEnvironment _env;
        public FilesController(IWebHostEnvironment env) => _env = env;

        [HttpPost("upload")]
        public async Task<IActionResult> UploadFile(IFormFile file) // TUYỆT ĐỐI KHÔNG để [FromForm]
        {
            try
            {
                if (file == null || file.Length == 0) return BadRequest("Không có file.");

                // Hỗ trợ mọi loại file: PDF, Docx, Zip...
                var uploadsPath = Path.Combine(_env.ContentRootPath, "wwwroot", "uploads");
                if (!Directory.Exists(uploadsPath)) Directory.CreateDirectory(uploadsPath);

                // Giữ lại tên gốc nhưng thêm GUID để tránh trùng
                var fileName = $"{Guid.NewGuid()}_{file.FileName}";
                var filePath = Path.Combine(uploadsPath, fileName);

                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await file.CopyToAsync(stream);
                }

                // Trả về đường dẫn để FE dùng ở bước sau
                return Ok(new { filePath = $"/uploads/{fileName}" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Lỗi server: {ex.Message}");
            }
        }
    }
}