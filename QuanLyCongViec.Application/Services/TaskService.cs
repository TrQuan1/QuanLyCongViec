using QuanLyCongViec.Application.DTOs;
using QuanLyCongViec.Application.Interfaces;
using QuanLyCongViec.Domain.Entities;
using static QuanLyCongViec.Application.DTOs.TaskDto;
using ProgressEntity = QuanLyCongViec.Domain.Entities.Progress;
using TaskEntity = QuanLyCongViec.Domain.Entities.Task;

namespace QuanLyCongViec.Application.Services
{
    public class TaskService : ITaskService
    {
        private readonly IGenericRepository<TaskEntity> _taskRepository;
        private readonly IGenericRepository<ProgressEntity> _progressRepository;
        private readonly IGenericRepository<Notification> _notifRepository;

        public TaskService(IGenericRepository<TaskEntity> taskRepository, IGenericRepository<ProgressEntity> progressRepository, IGenericRepository<Notification> notifRepository)
        {
            _taskRepository = taskRepository;
            _progressRepository = progressRepository;
            _notifRepository = notifRepository;
        }

        // 1. LẤY DANH SÁCH
        public async Task<IEnumerable<TaskDto>> GetAllTasksAsync()
        {
            var tasks = await _taskRepository.GetAllAsync("Assignee");
            var allProgress = await _progressRepository.GetAllAsync();

            var taskDtos = tasks.Select(t => {
                // Lọc các báo cáo của công việc này
                var taskReports = allProgress
                    .Where(p => p.TaskId == t.Id)
                    .OrderByDescending(p => p.UpdatedAt)
                    .ToList();

                return new TaskDto
                {
                    Id = t.Id,
                    Title = t.Title,
                    Description = t.Description,
                    Deadline = t.Deadline,
                    Status = t.Status,

                    // LẤY THÔNG TIN NGƯỜI LÀM 
                    AssigneeId = t.AssigneeId,
                    // Nếu có Assignee thì lấy tên, không thì báo "Chưa giao"
                    AssigneeName = t.Assignee != null ? t.Assignee.FullName : "Chưa giao",
                    

                    // Lấy % mới nhất
                    PercentComplete = taskReports.FirstOrDefault()?.Percentage ?? 0,

                    Reports = taskReports.Select(r => new ProgressReportDto 
                    {
                        Percentage = r.Percentage,
                        Description = r.Description,
                        UpdatedAt = r.UpdatedAt
                    }).ToList()
                };
            }).OrderByDescending(t => t.Id).ToList(); // Sắp xếp việc mới nhất lên đầu

            return taskDtos;
        }

        // 2. TẠO CÔNG VIỆC
        public async Task<bool> CreateTaskAsync(CreateTaskDto taskDto)
        {
            var newTask = new TaskEntity
            {
                Title = taskDto.Title,
                Description = taskDto.Description,
                Deadline = taskDto.Deadline,
                CreatedBy = taskDto.CreatedBy,
                Status = 1, // Mặc định trạng thái Doing

                // --- MỚI: LƯU ID NGƯỜI ĐƯỢC GIAO ---
                AssigneeId = taskDto.AssigneeId
                // -----------------------------------
            };

            await _taskRepository.AddAsync(newTask);
            return await _taskRepository.SaveChangesAsync() > 0;
        }

        public async Task<bool> UpdateTaskAsync(int id, CreateTaskDto taskDto)
        {
            var task = await _taskRepository.GetByIdAsync(id);
            if (task == null) return false;

            // Cập nhật thông tin
            task.Title = taskDto.Title;
            task.Description = taskDto.Description;
            task.Deadline = taskDto.Deadline;

            // Cập nhật người làm (Nếu có thay đổi)
            if (taskDto.AssigneeId.HasValue)
            {
                task.AssigneeId = taskDto.AssigneeId;
            }

            await _taskRepository.UpdateAsync(task);
            return await _taskRepository.SaveChangesAsync() > 0;
        }

        public async Task<bool> DeleteTaskAsync(int id)
        {
            // Lưu ý: Nếu Database chưa cài Cascade Delete, bạn có thể cần xóa Reports trước
            // Nhưng ở mức cơ bản, ta gọi hàm Delete của Repo là đủ
            await _taskRepository.DeleteAsync(id);
            return await _taskRepository.SaveChangesAsync() > 0;
        }

        // 3. CẬP NHẬT TIẾN ĐỘ
        public async Task<bool> UpdateTaskProgressAsync(UpdateProgressDto progressDto)
        {
            var task = await _taskRepository.GetByIdAsync(progressDto.TaskId);
            if (task == null) return false;

            // Tạo bản ghi tiến độ mới
            var progress = new ProgressEntity
            {
                TaskId = progressDto.TaskId,
                Percentage = progressDto.Percentage,
                Description = progressDto.Description + (string.IsNullOrEmpty(progressDto.FilePath) ? "" : $" [Minh chứng: {progressDto.FilePath}]"),
                UserId = progressDto.UserId,
                UpdatedAt = DateTime.Now
            };
            await _progressRepository.AddAsync(progress);

            // Cập nhật trạng thái Task
            if (progressDto.Percentage >= 100)
                task.Status = 3; // Chờ duyệt
            else
                task.Status = 1; // Đang làm

            await _taskRepository.UpdateAsync(task);
            return await _taskRepository.SaveChangesAsync() > 0; // Lưu cả 2 bảng cùng lúc
        }

        // 4. PHÊ DUYỆT
        public async Task<bool> ApproveTaskAsync(int id, int adminId)
        {
            var task = await _taskRepository.GetByIdAsync(id);
            if (task == null || task.Status != 3) return false;

            task.Status = 2; // Hoàn thành

            var approveLog = new ProgressEntity
            {
                TaskId = id,
                UserId = adminId,
                Description = "✅ Admin đã phê duyệt báo cáo.",
                Percentage = 100,
                UpdatedAt = DateTime.Now
            };

            if (task.AssigneeId.HasValue) // Chỉ báo nếu có người làm
            {
                await _notifRepository.AddAsync(new Notification
                {
                    UserId = task.AssigneeId.Value,
                    Message = $"✅ Công việc '{task.Title}' của bạn đã được PHÊ DUYỆT!",
                    CreatedAt = DateTime.Now,
                    IsRead = false
                });
            }

            await _progressRepository.AddAsync(approveLog);
            await _taskRepository.UpdateAsync(task);
            return await _taskRepository.SaveChangesAsync() > 0;
        }

        // 5. TỪ CHỐI
        public async Task<bool> RejectTaskAsync(int id, int adminId)
        {
            var task = await _taskRepository.GetByIdAsync(id);
            if (task == null) return false;

            task.Status = 1; // Quay về đang làm

            var rejectLog = new ProgressEntity
            {
                TaskId = id,
                UserId = adminId,
                Description = "❌ Admin từ chối báo cáo. Yêu cầu làm lại!",
                Percentage = 0,
                UpdatedAt = DateTime.Now
            };

            if (task.AssigneeId.HasValue)
            {
                await _notifRepository.AddAsync(new Notification
                {
                    UserId = task.AssigneeId.Value,
                    Message = $"❌ Công việc '{task.Title}' bị TỪ CHỐI.",
                    CreatedAt = DateTime.Now,
                    IsRead = false
                });
            }

            await _progressRepository.AddAsync(rejectLog);
            await _taskRepository.UpdateAsync(task);
            return await _taskRepository.SaveChangesAsync() > 0;
        }
    }
}