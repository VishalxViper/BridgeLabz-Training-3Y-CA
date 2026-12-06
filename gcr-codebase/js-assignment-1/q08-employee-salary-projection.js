// Q8. Employee Salary Projection
let currentSalary = 50000;
const annualIncrementPercent = 8; // 8% yearly increment
const projectionYears = 5;

const salaryProjectionTable = [];

for (let year = 1; year <= projectionYears; year++) {
  const incrementAmount = currentSalary * (annualIncrementPercent / 100);
  currentSalary += incrementAmount;
  currentSalary = Math.round(currentSalary);

  salaryProjectionTable.push({
    Year: `Year ${year}`,
    IncrementRate: `${annualIncrementPercent}%`,
    ProjectedSalary: currentSalary,
  });
}

console.table(salaryProjectionTable);
