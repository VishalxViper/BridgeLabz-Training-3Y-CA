// Q3. Monthly Expense Tracker
// Categories: [food, travel, rent, bills, leisure]
const categories = ["Food", "Travel", "Rent", "Bills", "Leisure"];
const monthlyExpenses = [4500, 2200, 12000, 3100, 1800];

// Dynamic update example: add extra food expense
monthlyExpenses[0] += 500;

let totalExpense = 0;
for (let i = 0; i < monthlyExpenses.length; i++) {
  totalExpense += monthlyExpenses[i];
}

const averageExpense = totalExpense / monthlyExpenses.length;

// Add 10% tax using arithmetic and assignment operators
const taxRate = 0.10;
let finalAmountAfterTax = totalExpense;
finalAmountAfterTax += totalExpense * taxRate;

console.log("Category Breakdown:", categories.map((cat, idx) => `${cat}: ${monthlyExpenses[idx].toFixed(2)}`).join(", "));
console.log(`Total Expense: ${totalExpense.toFixed(2)}`);
console.log(`Average Monthly Expense: ${averageExpense.toFixed(2)}`);
console.log(`Final Amount After 10% Tax: ${finalAmountAfterTax.toFixed(2)}`);
