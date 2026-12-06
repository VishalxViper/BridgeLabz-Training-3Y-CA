"use strict";

// Q6 - Pyramid Pattern Generator
const rowLimit = 5; // Default outer loop limit (can be changed or passed via process.argv[2])

console.log(`=== Pyramid Pattern using 'let' (rows = ${rowLimit}) ===`);
for (let i = 1; i <= rowLimit; i++) {
  let rowPattern = "";
  for (let j = 1; j <= i; j++) {
    rowPattern += "*";
  }
  console.log(rowPattern);
}

/*
  OBSERVATION WHEN REPLACING `let` WITH `var`:
  1. `var` is function-scoped (not block-scoped), so `i`, `j`, and `rowPattern` leak outside the loop blocks.
  2. If `rowPattern = ""` is reset each outer iteration, the printed pyramid looks identical,
     HOWEVER if someone forgets to reset `rowPattern` or re-uses `i` in a nested/async callback,
     `var` shares a single binding across all iterations instead of creating a fresh per-iteration binding.
  3. Under "use strict", omitting `let`/`var` (e.g., `for (k = 1; ...)`) immediately throws a ReferenceError.
*/
console.log(`\n=== Pyramid Pattern using 'var' (rows = ${rowLimit}) ===`);
for (var i = 1; i <= rowLimit; i++) {
  var rowPattern = "";
  for (var j = 1; j <= i; j++) {
    rowPattern += "*";
  }
  console.log(rowPattern);
}
console.log("Leaked 'var' counter i after loop ends:", i);
