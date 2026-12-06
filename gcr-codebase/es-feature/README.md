# JavaScript Assignment 3 - Strict Mode, Hoisting, Errors & Debugging

Separate `.js` files for Questions 1 through 10 using `"use strict"`, core ES6+ features, custom error classes, and detailed comments explaining hoisting and debugging behavior.

## Included Files
- `q01-dynamic-data-parser.js` - Type conversion (`Number`, `Boolean`, `String`) and valid/invalid numeric partitioning
- `q02-employee-bonus-calculator.js` - Strict validation, template literals, and `try...catch` bonus calculation
- `q03-transaction-validator.js` - Custom error subclasses (`NegativeAmountError`, `MissingFieldError`, `NullTransactionError`)
- `q04-debugging-mystery.js` - Strict mode undeclared variable fix, watch variable & call stack notes
- `q05-hoisting-lab.js` - `var` vs `let` TDZ hoisting comparison and arrow function rewrite
- `q06-pyramid-pattern-generator.js` - Nested loop pyramid comparing `let` vs `var` scope under `"use strict"`
- `q07-smart-calculator.js` - `switch` calculator throwing `InvalidOperationError` and `MathDomainError`
- `q08-strict-mode-showdown.js` - Sloppy vs strict mode differences and ES6-compliant rewrite
- `q09-json-audit.js` - Line-by-line `JSON.parse` audit with missing key checks and under-18 filtering
- `q10-nested-hoisting-and-closures.js` - Nested execution context hoisting, arrow function comparison, and call stack flow

## How to Run & Debug in VS Code
1. Extract `js-assignment-3.zip` and open the `js-assignment-3` folder in VS Code.
2. Run any script in the terminal (`Ctrl + ~`):
   ```bash
   node q01-dynamic-data-parser.js
   ```
3. To inspect call stacks and watch variables (Q3, Q4, Q6, Q9, Q10), click the left gutter in VS Code to set a red breakpoint and press **F5** (Run and Debug -> Node.js).
