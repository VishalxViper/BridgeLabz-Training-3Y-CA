// Q2 - Task Scheduler: Micro vs Macro Challenge

/*
  WHY MICROTASKS RUN BEFORE MACROTASKS:
  1. Synchronous code executes directly on the Call Stack until empty.
  2. When the Call Stack clears, the Event Loop drains the entire Microtask Queue
     (e.g., Promise.then / catch / finally callbacks and queueMicrotask) before
     picking the next task from the Macrotask / Task Queue (e.g., setTimeout, setInterval).
  3. Any microtask queued while draining the microtask queue also runs before the
     next macrotask is dequeued.
*/

console.log("Start");

// Macrotask (scheduled in the timer/macrotask queue)
setTimeout(() => {
  console.log("Macrotask: setTimeout callback executed");
}, 0);

// Microtask (scheduled in the microtask queue)
Promise.resolve().then(() => {
  console.log("Microtask: Promise.then callback executed");
});

// Synchronous statement on the main call stack
console.log("Synchronous log: Main thread work");

console.log("End");
