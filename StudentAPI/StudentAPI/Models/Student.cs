using System.ComponentModel.DataAnnotations;

namespace StudentAPI.Models
{
    public class Student
    {
        public int Id { get; set; }

        [Required]
        public string Name { get; set; }

        [Required]
        public DateTime DOB { get; set; }

        [Required]
        public int TotalMarks { get; set; }

        [Required]
        public float CGPA { get; set; }

        [Required]
        public string Mobile { get; set; }

        public string? Address { get; set; }

        [Required]
        public string Email { get; set; }

        [Required]
        public string Course { get; set; }

        [Required]
        public string GraduationYear { get; set; }
    }
}