using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using QuanLyCongViec.Application.Interfaces;
using QuanLyCongViec.Application.Services;
using QuanLyCongViec.Infrastructure.Persistence;
using QuanLyCongViec.Infrastructure.Repositories;
using System.Text;

var builder = WebApplication.CreateBuilder(args);

// --- 1. CẤU HÌNH JWT (MÃ BÍ MẬT DÙNG CHUNG) ---
var secretKey = "Chuoi_Mat_Ma_Bi_Mat_Cua_Quan_123456789";
var key = Encoding.ASCII.GetBytes(secretKey);

builder.Services.AddAuthentication(x => {
    x.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    x.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(x => {
    x.RequireHttpsMetadata = false;
    x.SaveToken = true;
    x.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuerSigningKey = true,
        IssuerSigningKey = new SymmetricSecurityKey(key),
        ValidateIssuer = false,
        ValidateAudience = false
    };
});

// --- 2. CẤU HÌNH CORS (CHO PHÉP REACT TRUY CẬP) ---
builder.Services.AddCors(options => {
    options.AddPolicy("AllowReactApp", policy => {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// --- 3. KẾT NỐI DATABASE MYSQL (ĐÃ ĐIỀN THÔNG TIN CỦA QUÂN) ---
var connectionString = "Server=127.0.0.1;Port=3306;Database=QuanLyCongViecDb;Uid=root;Pwd=truongquan1;";
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString)));

// --- 4. ĐĂNG KÝ DI (DEPENDENCY INJECTION) ---
builder.Services.AddScoped(typeof(IGenericRepository<>), typeof(GenericRepository<>));
builder.Services.AddScoped<ITaskService, TaskService>();
// Nếu Quân có UnitService thì thêm dòng này:
// builder.Services.AddScoped<IUnitService, UnitService>();

var app = builder.Build();

// --- 5. CẤU HÌNH MIDDLEWARE PIPELINE (THỨ TỰ BẮT BUỘC) ---
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowReactApp");

app.UseAuthentication(); // XÁC THỰC DANH TÍNH
app.UseAuthorization();  // KIỂM TRA QUYỀN TRUY CẬP

app.MapControllers();

app.Run();