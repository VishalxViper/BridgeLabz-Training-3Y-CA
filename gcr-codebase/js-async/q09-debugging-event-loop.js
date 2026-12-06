// Q9 - Debugging the Event Loop

/*
  PREDICTED OUTPUT ORDER (Before Running):
  1. "Script start"          (Synchronous call stack)
  2. "Script end"            (Synchronous call stack)
  3. "Promise callback"      (Microtask queue drained before macrotask queue)
  4. "Timeout callback"      (Macrotask queue runs after microtasks complete)

  EXPLANATION:
  Even with a 0ms delay, `setTimeout` queues a macrotask whereas `Promise.resolve().then(...)`
  queues a microtask. Synchronous code finishes first, then all pending microtasks run before
  the Event Loop moves to the next macrotask.
*/

console.log("Script start");

setTimeout(() => console.log("Timeout callback"), 0);

Promise.resolve().then(() => console.log("Promise callback"));

console.log("Script end");
