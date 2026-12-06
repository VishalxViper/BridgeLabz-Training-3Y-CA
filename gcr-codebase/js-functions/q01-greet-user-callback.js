// Q1. Callback Flow Demonstration: greetUser(name, callback)

// Callback function executed after greeting completes
function showEndMessage() {
  console.log("Welcome to the course!");
}

// Higher-order function accepting a name and a callback function
function greetUser(name, callback) {
  console.log("Step 1: Inside greetUser()");
  console.log(`Hello ${name}`);

  // Verify callback is a valid function before invoking it
  if (typeof callback === "function") {
    console.log("Step 2: Executing callback function...");
    callback();
  }
  console.log("Step 3: greetUser() execution finished.");
}

// Demonstrate callback flow
greetUser("Vishal", showEndMessage);
