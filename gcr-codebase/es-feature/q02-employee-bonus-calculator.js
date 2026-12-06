"use strict";

// Q2 - Employee Bonus Calculator
const employees = [
  { name: "Amit", salary: "45000", years: "5" },
  { name: "Sara", salary: "38000", years: "2" },
  { name: "Kiran", salary: "52000", years: "7" },
];

for (let i = 0; i < employees.length; i++) {
  try {
    const emp = employees[i];

    // Validate required properties exist
    if (!emp || typeof emp.name !== "string" || emp.salary === undefined || emp.years === undefined) {
      throw new Error(`Missing required employee properties at index ${i}`);
    }

    // Explicit numeric conversion
    const numericSalary = Number(emp.salary);
    const numericYears = Number(emp.years);

    if (!Number.isFinite(numericSalary) || !Number.isFinite(numericYears) || numericSalary < 0 || numericYears < 0) {
      throw new Error(`Invalid numeric salary or years for employee "${emp.name}"`);
    }

    // Calculate bonus: 10% if years > 3, otherwise 5%
    const bonusRate = numericYears > 3 ? 0.1 : 0.05;
    const bonus = numericSalary * bonusRate;
    const totalCompensation = numericSalary + bonus;

    console.log(
      `Employee: ${emp.name} | Base Salary: $${numericSalary.toFixed(2)} | Experience: ${numericYears} yrs | Bonus (${bonusRate * 100}%): $${bonus.toFixed(2)} | Total: $${totalCompensation.toFixed(2)}`
    );
  } catch (error) {
    console.error(`[Employee Processing Error]: ${error.message}`);
  }
}
