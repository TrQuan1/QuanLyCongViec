using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace QuanLyCongViec.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class AddAssigneeToTask : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "AssigneeId",
                table: "tasks",
                type: "int",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_tasks_AssigneeId",
                table: "tasks",
                column: "AssigneeId");

            migrationBuilder.AddForeignKey(
                name: "FK_tasks_users_AssigneeId",
                table: "tasks",
                column: "AssigneeId",
                principalTable: "users",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_tasks_users_AssigneeId",
                table: "tasks");

            migrationBuilder.DropIndex(
                name: "IX_tasks_AssigneeId",
                table: "tasks");

            migrationBuilder.DropColumn(
                name: "AssigneeId",
                table: "tasks");
        }
    }
}
