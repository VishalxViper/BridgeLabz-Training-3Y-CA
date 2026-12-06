// Q9. Random Math Quiz Generator
const operators = ["+", "-", "*", "/"];

const num1 = Math.floor(Math.random() * 20) + 1;
const num2 = Math.floor(Math.random() * 20) + 1;
const randomOperator = operators[Math.floor(Math.random() * operators.length)];

let correctAnswer;

switch (randomOperator) {
  case "+":
    correctAnswer = num1 + num2;
    break;
  case "-":
    correctAnswer = num1 - num2;
    break;
  case "*":
    correctAnswer = num1 * num2;
    break;
  case "/":
    correctAnswer = (num1 / num2).toFixed(2);
    break;
  default:
    correctAnswer = "Invalid operator";
}

// Simulated user answer for automatic evaluation
const userAnswer = correctAnswer;
const isUserCorrect = String(userAnswer) === String(correctAnswer);

console.log(`Question: What is ${num1} ${randomOperator} ${num2}?`);
console.log(`Correct Answer: ${correctAnswer}`);
console.log(`User Answer: ${userAnswer} -> ${isUserCorrect ? "Correct!" : "Incorrect!"}`);
