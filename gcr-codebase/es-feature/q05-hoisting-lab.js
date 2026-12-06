"use strict";

// Q5 - Hoisting Lab: The Sequence Trap
/*
  HOISTING MEMORY STATE IN ORIGINAL CODE:
  1. `var score = 50` -> Declaration `var score` is hoisted to the top and initialized to `undefined`.
     Logging `score` before assignment prints `undefined` (no error).
  2. `function announce()` -> Full function declaration is hoisted with its body, so `announce()` runs fine.
  3. `let status = "ready"` -> Hoisted into the Temporal Dead Zone (TDZ) without initialization.
     Calling `startGame()` before `let status = "ready"` executes throws:
     ReferenceError: Cannot access 'status' before initialization.
*/

console.log("=== 1. Fixed Version (Declarations Placed Before Usage) ===");
var score = 50;
let status = "ready";

function announce() {
  console.log("Game started");
}

function startGame() {
  console.log("Status:", status);
}

console.log("Score:", score);
announce();
startGame();

console.log("\n=== 2. Arrow Function Comparison ===");
/*
  ARROW FUNCTION HOISTING DIFFERENCE:
  Arrow functions assigned to `const` or `let` are NOT hoisted as callable functions.
  They remain in the Temporal Dead Zone until their assignment line executes.
  Calling `announceArrow()` before its `const` declaration throws a ReferenceError.
*/
const announceArrow = () => {
  console.log("Game started (arrow function)");
};

const startGameArrow = () => {
  console.log("Status (arrow function):", status);
};

announceArrow();
startGameArrow();
