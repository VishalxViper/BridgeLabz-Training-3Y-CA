// Q2. Higher-Order Function: applyOperation(numbers, operation)

function applyOperation(numbers, operation) {
  const result = [];
  for (let i = 0; i < numbers.length; i++) {
    // Apply the callback operation to each element
    result.push(operation(numbers[i], i, numbers));
  }
  return result;
}

const sampleNumbers = [1, 2, 3, 4];

// Callback 1: Double each number
const doubleNumber = (num) => num * 2;

// Callback 2: Square each number
const squareNumber = (num) => num * num;

const doubledResults = applyOperation(sampleNumbers, doubleNumber);
const squaredResults = applyOperation(sampleNumbers, squareNumber);

console.log("Original Array:", sampleNumbers);
console.log("Doubled Numbers:", doubledResults); // [2, 4, 6, 8]
console.log("Squared Numbers:", squaredResults); // [1, 4, 9, 16]
