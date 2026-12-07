// Q1. Student Result Processing (reduce + Classes)
"use strict";

class Student {
  constructor(name, marks) {
    if (!Array.isArray(marks) || marks.length === 0) {
      throw new Error(`Marks for ${name} must be a non-empty array.`);
    }
    this.name = name;
    this.marks = marks;
  }

  // Calculate average marks using reduce()
  calculateAverage() {
    const total = this.marks.reduce((sum, score) => sum + score, 0);
    return Number((total / this.marks.length).toFixed(2));
  }

  // Return grade (A / B / C / F) based on average
  getGrade() {
    const avg = this.calculateAverage();
    if (avg >= 85) return "A";
    if (avg >= 70) return "B";
    if (avg >= 50) return "C";
    return "F";
  }

  getReport() {
    return {
      Name: this.name,
      Marks: this.marks.join(", "),
      Average: this.calculateAverage(),
      Grade: this.getGrade(),
    };
  }
}

// Test the class for 3 students
const students = [
  new Student("Aarav", [92, 88, 95, 84, 90]),
  new Student("Diya", [74, 68, 79, 72, 76]),
  new Student("Kabir", [42, 48, 39, 51, 45]),
];

console.table(students.map((student) => student.getReport()));
