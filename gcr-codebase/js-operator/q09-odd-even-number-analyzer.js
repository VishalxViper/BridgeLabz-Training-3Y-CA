// Q9. Odd-Even Number Analyzer
const numbers = [];

// Populate numbers 1 to 30 using a loop
for (let i = 1; i <= 30; i++) {
  numbers.push(i);
}

const classifiedResults = [];

for (let i = 0; i < numbers.length; i++) {
  const num = numbers[i];
  let label = "";

  if (num % 3 === 0 && num % 5 === 0) {
    label = "FizzBuzz";
  } else if (num % 2 === 0) {
    label = "Even";
  } else {
    label = "Odd";
  }

  classifiedResults.push(`${num}: ${label}`);
}

console.log(classifiedResults);
