using QuanLyCongViec.Application.DTOs;
using System.Threading.Tasks;

namespace QuanLyCongViec.Application.Interfaces
{
    public interface ITaskService
    {
        Task<IEnumerable<TaskDto>> GetAllTasksAsync();
        Task<bool> UpdateTaskProgressAsync(UpdateProgressDto progressDto);
        Task<bool> CreateTaskAsync(CreateTaskDto taskDto);
        Task<bool> UpdateTaskAsync(int id, CreateTaskDto taskDto);
        Task<bool> DeleteTaskAsync(int id);
        Task<bool> ApproveTaskAsync(int id, int adminId);
        Task<bool> RejectTaskAsync(int id, int adminId);
    }
}