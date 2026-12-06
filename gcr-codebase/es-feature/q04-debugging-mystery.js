"use strict";

// Q4 - Debugging Mystery
/*
  WHY THE ORIGINAL CODE FAILED:
  Under "use strict", assigning a value to an undeclared variable (`greeting = "Welcome"`)
  throws a ReferenceError instead of silently creating a property on the global object.

  HOW SCOPE RULES CHANGED BEHAVIOR:
  Declaring `const greeting` (or `let greeting`) inside `showMessage()` confines the variable
  to the function's local block/lexical scope, preventing accidental global namespace pollution.

  VS CODE DEBUGGER OBSERVATIONS:
  - Watch Variable: `greeting` -> initially `<not available>` before declaration, then `"Welcome"` inside `showMessage()`.
  - Call Stack: `showMessage` -> `(anonymous)` (module/script entry point).
*/

function showMessage() {
  const greeting = "Welcome"; // Properly declared in local function scope
  console.log(greeting);
}

showMessage();
