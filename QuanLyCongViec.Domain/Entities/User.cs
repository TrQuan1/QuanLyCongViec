using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;

namespace QuanLyCongViec.Domain.Entities
{
        public class User
        {
            public int Id { get; set; }
            public string UserName { get; set; } = string.Empty;
            public string PasswordHash { get; set; } = string.Empty;
            public string? FullName { get; set; }
            public string? Role { get; set; }

          
            public int UnitId { get; set; }
            public bool IsActive { get; set; } = true;
            public DateTime CreatedAt { get; set; } = DateTime.Now;

            public virtual Unit? Unit { get; set; }
            public virtual ICollection<Task> Tasks { get; set; } = new List<Task>();
        }
    
}
