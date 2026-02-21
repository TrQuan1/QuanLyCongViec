using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace QuanLyCongViec.Domain.Entities
{
    public class TaskAssignee
    {
        public int Id { get; set; }
        public int TaskId { get; set; }
        public int AssigneeId { get; set; }
        public int AssigneeType { get; set; } // 1: User, 2: Unit
    }
}
