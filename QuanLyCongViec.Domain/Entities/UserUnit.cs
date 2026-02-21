using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace QuanLyCongViec.Domain.Entities
{
    public class UserUnit
    {
        public int UserId { get; set; }
        public int UnitId { get; set; }
        public virtual User User { get; set; } = null!;
        public virtual Unit Unit { get; set; } = null!;
    }
}
