using System.Collections.Generic;
using System.Threading.Tasks;

namespace QuanLyCongViec.Application.Interfaces
{
    public interface IGenericRepository<T> where T : class
    {
        Task<T?> GetByIdAsync(int id);
        Task<IEnumerable<T>> GetAllAsync(string? includeProperties = null);
        Task AddAsync(T entity);

        //Khai báo phương thức cập nhật
        Task UpdateAsync(T entity);
        Task DeleteAsync(int id);

        //Phải trả về Task<int> để có thể so sánh > 0
        Task<int> SaveChangesAsync();
    }
}