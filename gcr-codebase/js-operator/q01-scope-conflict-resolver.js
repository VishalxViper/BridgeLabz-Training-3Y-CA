// Q1. Scope Conflict Resolver
// Global variable accessible across functions
let bonus = 5000;

function calculateSalary(isPermanent) {
  // Local variable scoped strictly inside calculateSalary
  const salary = 40000;
  let totalSalary = salary;

  if (isPermanent) {
    totalSalary += bonus;
  } else {
    // Demonstrate how changing isPermanent interacts with global scope without corrupting it
    console.log("Contract employee: global bonus remains untouched at", bonus);
  }

  console.log(`isPermanent: ${isPermanent} | Total Salary: ${totalSalary}`);
}

console.log("Initial Global Bonus:", bonus);
calculateSalary(true);
calculateSalary(false);
console.log("Final Global Bonus:", bonus);
