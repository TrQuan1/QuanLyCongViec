using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using QuanLyCongViec.Application.DTOs;
using QuanLyCongViec.Application.Interfaces;

namespace QuanLyCongViec.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class TasksController : ControllerBase
    {
        private readonly ITaskService _taskService;
        public TasksController(ITaskService taskService) => _taskService = taskService;

        [HttpGet]
        public async Task<ActionResult<IEnumerable<TaskDto>>> GetTasks()
        {
            var tasks = await _taskService.GetAllTasksAsync();
            return Ok(tasks);
        }

        [HttpPost("UpdateProgress")]
        [Authorize(Roles = "Admin,Employee")]
        public async Task<IActionResult> UpdateProgress([FromBody] UpdateProgressDto progressDto)
        {
            var result = await _taskService.UpdateTaskProgressAsync(progressDto);
            if (result) return Ok(new { message = "Cập nhật thành công!" });
            return BadRequest("Lỗi khi cập nhật tiến độ.");
        }

        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> CreateTask([FromBody] CreateTaskDto taskDto)
        {
            var result = await _taskService.CreateTaskAsync(taskDto);
            if (result) return Ok(new { message = "Giao việc thành công!" });
            return BadRequest("Không thể tạo công việc.");
        }

        
        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")] 
        public async Task<IActionResult> UpdateTask(int id, [FromBody] CreateTaskDto taskDto)
        {
            var result = await _taskService.UpdateTaskAsync(id, taskDto);
            if (result) return Ok(new { message = "Cập nhật thành công!" });
            return BadRequest("Lỗi cập nhật.");
        }

       
        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")] 
        public async Task<IActionResult> DeleteTask(int id)
        {
            var result = await _taskService.DeleteTaskAsync(id);
            if (result) return Ok(new { message = "Xóa thành công!" });
            return BadRequest("Lỗi xóa công việc.");
        }

        [HttpPatch("{id}/approve")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> ApproveTask(int id, [FromQuery] int adminId)
        {
            // Gọi thông qua Service thay vì gọi Repository trực tiếp
            var result = await _taskService.ApproveTaskAsync(id, adminId);

            if (result)
                return Ok(new { message = "Đã phê duyệt công việc thành công!" });

            return BadRequest("Công việc không ở trạng thái chờ duyệt hoặc không tồn tại.");
        }

        [HttpPatch("{id}/reject")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> RejectTask(int id, [FromQuery] int adminId)
        {
            // Gọi Service xử lý từ chối
            var result = await _taskService.RejectTaskAsync(id, adminId);

            if (result)
                return Ok(new { message = "Đã từ chối báo cáo. Yêu cầu nhân viên làm lại!" });

            return BadRequest("Không thể từ chối công việc này.");
        }
    }
}