using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace QuanLyCongViec.Domain.Entities
{
    public class ReportReview
    {
        public int Id { get; set; }
        public int ProgressId { get; set; }
        public int ManagerId { get; set; }
        public int Status { get; set; } // 1: Approve, 2: Reject
        public string? Comment { get; set; }
        public DateTime ReviewedAt { get; set; } = DateTime.Now;

        public virtual User Manager { get; set; } = null!;
    }
}
