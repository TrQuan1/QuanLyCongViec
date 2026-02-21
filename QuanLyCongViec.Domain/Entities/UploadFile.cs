using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace QuanLyCongViec.Domain.Entities
{
    public class UploadFile
    {
        public int Id { get; set; }
        public string FileName { get; set; } = string.Empty;
        public string FilePath { get; set; } = string.Empty;
        public long FileSize { get; set; }
        public string? ContentType { get; set; }
        public int? TaskId { get; set; }
        public int? ProgressId { get; set; }
        public DateTime UploadedAt { get; set; } = DateTime.Now;
    }
}
