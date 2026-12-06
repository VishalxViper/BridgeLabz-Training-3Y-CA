"use strict";

// Q7 - Smart Calculator
class InvalidOperationError extends Error {
  constructor(message) {
    super(message);
    this.name = "InvalidOperationError";
  }
}

class MathDomainError extends Error {
  constructor(message) {
    super(message);
    this.name = "MathDomainError";
  }
}

const operations = ["add", "divide", "power", "root", "subtract", "modulo"];
const num1 = 25;
const num2 = 0;

const summaryResults = [];

for (let i = 0; i < operations.length; i++) {
  const op = operations[i];

  try {
    let result;

    switch (op) {
      case "add":
        result = num1 + num2;
        break;
      case "subtract":
        result = num1 - num2;
        break;
      case "power":
        result = Math.pow(num1, num2);
        break;
      case "divide":
        if (num2 === 0) {
          throw new MathDomainError("Cannot divide by zero.");
        }
        result = num1 / num2;
        break;
      case "root":
        if (num1 < 0) {
          throw new MathDomainError("Cannot compute real square root of a negative number.");
        }
        result = Math.sqrt(num1);
        break;
      default:
        throw new InvalidOperationError(`Unrecognized operation: "${op}"`);
    }

    summaryResults.push({
      Operation: op,
      Inputs: `${num1}, ${num2}`,
      Status: "Success",
      Output: result,
    });
  } catch (error) {
    summaryResults.push({
      Operation: op,
      Inputs: `${num1}, ${num2}`,
      Status: error.name,
      Output: error.message,
    });
  }
}

console.log("=== Smart Calculator Summary ===");
console.table(summaryResults);
