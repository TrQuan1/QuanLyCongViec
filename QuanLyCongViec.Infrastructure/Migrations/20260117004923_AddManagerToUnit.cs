using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace QuanLyCongViec.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class AddManagerToUnit : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Manager",
                table: "units",
                type: "longtext",
                nullable: true)
                .Annotation("MySql:CharSet", "utf8mb4");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Manager",
                table: "units");
        }
    }
}
