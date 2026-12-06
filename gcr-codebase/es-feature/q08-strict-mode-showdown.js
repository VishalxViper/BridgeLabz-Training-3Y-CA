"use strict";

// Q8 - Strict Mode Showdown
/*
  COMPARISON: WITHOUT vs. WITH "use strict"

  1. Duplicate parameter names: `function demo(a, a) {}`
     - Sloppy (non-strict) mode: Allowed; the second parameter `a` overwrites the first (`10`).
     - Strict mode: Throws `SyntaxError: Duplicate parameter name not allowed in this context` at parse time.

  2. Undeclared assignment: `total = 10;`
     - Sloppy mode: Silently creates a global property `globalThis.total = 10`.
     - Strict mode: Throws `ReferenceError: total is not defined`.

  3. Deleting an unqualified identifier: `delete total;`
     - Sloppy mode: Returns `true` if `total` was an implicit global property, or `false` if declared with `var`.
     - Strict mode: Throws `SyntaxError: Delete of an unqualified identifier in strict mode`.

  WHY STRICT MODE MAKES THESE ILLEGAL:
  Strict mode eliminates silent JavaScript pitfalls that cause accidental global state leaks,
  ambiguous parameter bindings, and bugs that are hard to trace during optimization.
*/

// Correct ES6 Version under "use strict"
function demo(firstValue, secondValue) {
  console.log("Distinct ES6 parameters:", firstValue, secondValue);
  return firstValue + secondValue;
}

let total = 10;
const sumResult = demo(5, 10);
total += sumResult;

console.log("Properly scoped total:", total);
// Instead of `delete total`, reassign to `null` or `undefined` when clearing a variable:
total = null;
console.log("Cleared total safely:", total);
