"use strict";

// Q10 - Nested Hoisting and Closures
/*
  PREDICTED OUTPUT OF ORIGINAL CODE:
  Line 1 (`console.log(count)` inside `outer`): prints `undefined`
  Line 2 (`console.log(count)` inside `inner`): prints `undefined`

  EXPLANATION OF SEPARATE HOISTING EXECUTION CONTEXTS:
  - When `outer()` is invoked, a new Execution Context is created for `outer`.
    Its local `var count` declaration is hoisted to the top of `outer` with value `undefined`.
    So `console.log(count)` logs `undefined`, and then `count` becomes `5`.
  - When `inner()` is invoked, a separate Execution Context is created for `inner`.
    Because `inner` has its own `var count = 10`, that local `var count` shadows `outer`'s `count`
    and is hoisted to the top of `inner` as `undefined`! Thus `inner` logs `undefined` (not `5`).

  VS CODE CALL STACK FLOW:
  1. `(anonymous)` pushes `outer()` onto the Call Stack.
  2. `outer()` logs `undefined`, assigns `count = 5`, and pushes `inner()` onto the Call Stack.
  3. `inner()` logs `undefined`, assigns local `count = 10`, and pops off the Call Stack.
  4. `outer()` finishes and pops off the Call Stack.
*/

console.log("=== 1. Original Function Declarations ===");
function outer() {
  console.log("outer count before assignment:", count); // undefined
  var count = 5;

  function inner() {
    console.log("inner count before assignment:", count); // undefined (shadowed by inner's own var count)
    var count = 10;
  }

  inner();
}
outer();

console.log("\n=== 2. Inner Converted to Arrow Function ===");
/*
  ARROW FUNCTION BEHAVIOR NOTE:
  - If `innerArrow` still declares its own `var count = 10`, variable hoisting inside `innerArrow`
    still shadows `outer`'s `count` and prints `undefined`.
  - However, if `innerArrow` does NOT redeclare `count`, it lexically closes over `outer`'s `count`
    and logs `5`! Also, `const innerArrow = () => {}` is not hoisted like a function declaration,
    so it must be defined above `innerArrow()`.
*/
function outerWithArrow() {
  var count = 5;

  const innerArrowShadowed = () => {
    console.log("innerArrow (with own var count):", count); // undefined
    var count = 10;
  };

  const innerArrowClosure = () => {
    console.log("innerArrow (lexical closure over outer count):", count); // 5
  };

  innerArrowShadowed();
  innerArrowClosure();
}
outerWithArrow();
