// Q6: Employee Management System (Classes + Object Methods)
class Employee {
  constructor(id, name, department, salary) {
    this.id = id;
    this.name = name;
    this.department = department;
    this.salary = salary; // Monthly salary
  }

  getAnnualSalary() {
    return this.salary * 12;
  }

  // Increase monthly salary by given percentage
  applyBonus(percent) {
    if (percent < 0) {
      throw new Error("Bonus percentage cannot be negative.");
    }
    this.salary += (this.salary * percent) / 100;
    return this.salary;
  }
}

const employees = [
  new Employee(1, "Amit Verma", "Engineering", 65000),
  new Employee(2, "Sneha Iyer", "Product", 58000),
  new Employee(3, "Rohan Das", "DevOps", 70000),
  new Employee(4, "Priya Nair", "Design", 52000),
  new Employee(5, "Karan Malhotra", "QA", 48000),
];

// Apply a 10% appraisal bonus to Engineering & DevOps
employees[0].applyBonus(10);
employees[2].applyBonus(10);

const salarySummary = employees.map((emp) => ({
  ID: emp.id,
  Name: emp.name,
  Department: emp.department,
  MonthlySalary: Number(emp.salary.toFixed(2)),
  AnnualSalary: Number(emp.getAnnualSalary().toFixed(2)),
}));

console.table(salarySummary);

// Use reduce() to compute total annual payout of the company
const totalAnnualPayout = employees.reduce(
  (total, emp) => total + emp.getAnnualSalary(),
  0
);

console.log(`Total Company Annual Payout: ₹${totalAnnualPayout.toFixed(2)}`);
