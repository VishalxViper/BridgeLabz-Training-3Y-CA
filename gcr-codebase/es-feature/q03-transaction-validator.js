"use strict";

// Q3 - Transaction Validator
// Custom error classes for clean categorization
class NegativeAmountError extends Error {
  constructor(message) {
    super(message);
    this.name = "NegativeAmountError";
  }
}

class MissingFieldError extends Error {
  constructor(message) {
    super(message);
    this.name = "MissingFieldError";
  }
}

class NullTransactionError extends Error {
  constructor(message) {
    super(message);
    this.name = "NullTransactionError";
  }
}

const transactions = [
  { id: 1, amount: 2000 },
  { id: 2, amount: -500 },
  { id: 3 },
  null,
];

const validTransactions = [];
const invalidTransactions = [];

for (let i = 0; i < transactions.length; i++) {
  const tx = transactions[i];

  // Tip for VS Code Debugger: Set a breakpoint on the next line to inspect `i`, `tx`, `validTransactions`, and `invalidTransactions`
  try {
    if (tx === null || tx === undefined) {
      throw new NullTransactionError(`Entry at index ${i} is null or undefined.`);
    }

    if (tx.id === undefined || tx.amount === undefined) {
      throw new MissingFieldError(`Transaction at index ${i} is missing 'id' or 'amount'.`);
    }

    if (typeof tx.amount !== "number" || tx.amount < 0) {
      throw new NegativeAmountError(`Transaction ID ${tx.id} has a negative amount (${tx.amount}).`);
    }

    validTransactions.push(tx);
  } catch (err) {
    invalidTransactions.push({
      index: i,
      errorType: err.name,
      message: err.message,
      rawEntry: tx,
    });
  }
}

console.log("=== Transaction Validation Summary ===");
console.log(`Successful Transactions (${validTransactions.length}):`, validTransactions);
console.log(`Failed Transactions (${invalidTransactions.length}):`);
console.table(invalidTransactions);
