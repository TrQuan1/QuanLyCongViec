using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace QuanLyCongViec.Application.DTOs
{
    public class TaskDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string? Description { get; set; }
        public DateTime Deadline { get; set; }
        public int Status { get; set; }
        public int PercentComplete { get; set; }
        public List<ProgressReportDto> Reports { get; set; } = new();
        public int? AssigneeId { get; set; }
        public string AssigneeName { get; set; } 
        // DTO phụ để chứa thông tin báo cáo
        public class ProgressReportDto
        {
            public int Percentage { get; set; }
            public string? Description { get; set; }
            public DateTime UpdatedAt { get; set; }
        }
    }
}
