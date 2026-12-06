// Q6. Event-Based Counter Simulation
let count = 0;

function increment() {
  // Nested helper function showing lexical scope access to count
  function applyStep() {
    count += 1;
  }
  applyStep();
  console.log(`Increment clicked -> count = ${count}`);
}

function decrement() {
  // Nested helper function showing lexical scope access to count
  function applyStep() {
    count -= 1;
  }
  applyStep();
  console.log(`Decrement clicked -> count = ${count}`);
}

// Simulate user click events
increment();
increment();
increment();
decrement();
decrement();
