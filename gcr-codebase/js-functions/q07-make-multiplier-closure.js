// Q7. Closures: makeMultiplier(multiplier)

function makeMultiplier(multiplier) {
  // Inner function forms a closure over `multiplier`
  return function (number) {
    return number * multiplier;
  };
}

const double = makeMultiplier(2);
const triple = makeMultiplier(3);

console.log("triple(5):", triple(5));   // 15
console.log("double(8):", double(8));   // 16

/*
  HOW CLOSURE WORKS IN THIS EXAMPLE:
  When `makeMultiplier(3)` runs, it creates a lexical environment storing `multiplier = 3`
  and returns the inner anonymous function. Even after `makeMultiplier` finishes executing
  and pops off the call stack, the returned function (`triple`) retains a live reference
  (closure) to `multiplier = 3`, allowing `triple(5)` to compute `5 * 3 = 15`.
*/
