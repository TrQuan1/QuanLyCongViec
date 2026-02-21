using Microsoft.EntityFrameworkCore;
using QuanLyCongViec.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace QuanLyCongViec.Infrastructure.Persistence
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        // Khai báo các bảng theo thiết kế
        public DbSet<User> Users { get; set; }
        public DbSet<Unit> Units { get; set; }
        public DbSet<UserUnit> UserUnits { get; set; }

        // Sử dụng alias hoặc tên đầy đủ để tránh lỗi tham chiếu Task
        public DbSet<QuanLyCongViec.Domain.Entities.Task> Tasks { get; set; }

        public DbSet<TaskAssignee> TaskAssignees { get; set; }
        public DbSet<Progress> Progresses { get; set; }
        public DbSet<ReportReview> ReportReviews { get; set; }
        public DbSet<Notification> Notifications { get; set; }
        public DbSet<UploadFile> UploadFiles { get; set; }


        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<User>().ToTable("users");
            modelBuilder.Entity<Unit>().ToTable("units");
            // Sửa dòng này: Phải chỉ rõ Entity Task của bạn để không nhầm với Task của hệ thống
            modelBuilder.Entity<QuanLyCongViec.Domain.Entities.Task>().ToTable("tasks");
            // Cấu hình quan hệ 1-n giữa Unit và User
            modelBuilder.Entity<User>()
                .HasOne(u => u.Unit)
                .WithMany(un => un.Users)
                .HasForeignKey(u => u.UnitId);

            // Cấu hình quan hệ n-n cho UserUnit
            modelBuilder.Entity<UserUnit>()
                .HasKey(uu => new { uu.UserId, uu.UnitId });

            // Cấu hình khóa ngoại cho Task trỏ về User (Người tạo)
            modelBuilder.Entity<QuanLyCongViec.Domain.Entities.Task>()
                .HasOne(t => t.Creator)
                .WithMany(u => u.Tasks)
                .HasForeignKey(t => t.CreatedBy)
                .OnDelete(DeleteBehavior.Restrict);

            // Cấu hình khóa ngoại cho ReportReview trỏ về User (Quản lý duyệt)
            modelBuilder.Entity<ReportReview>()
                .HasOne(r => r.Manager)
                .WithMany()
                .HasForeignKey(r => r.ManagerId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}
