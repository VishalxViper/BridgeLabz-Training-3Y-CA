# JavaScript Assignment 5 - Functions, Closures, Prototypes & ES6 Classes

Separate `.js` files for Questions 1 through 9 using core ES6+ JavaScript (no external frameworks).

## Included Files
- `q01-greet-user-callback.js` - `greetUser(name, callback)` executing `showEndMessage()`
- `q02-apply-operation-callback.js` - `applyOperation(numbers, operation)` to double and square `[1, 2, 3, 4]`
- `q03-arrow-vs-normal-this.js` - Explaining why `this.name` is `undefined` in an arrow method and fixing it
- `q04-car-prototype-sharing.js` - `Car(brand, model)` sharing `getDetails()` via `Car.prototype`
- `q05-person-student-prototype-inheritance.js` - `Person` -> `Student` prototype inheritance demonstration
- `q06-multi-level-prototype-chain.js` - `Person` -> `Faculty` -> `Professor` multi-level prototype chain
- `q07-make-multiplier-closure.js` - `makeMultiplier(multiplier)` closure factory and explanation
- `q08-custom-array-mymap.js` - Custom `Array.prototype.myMap()` polyfill
- `q09-es6-class-vs-prototype-inheritance.js` - ES6 `class` (`extends` & `super()`) vs prototype inheritance comparison

## How to Run in VS Code
1. Extract `js-assignment-5.zip` and open the `js-assignment-5` folder in VS Code.
2. Open the integrated terminal (`Ctrl + ~`) and run any file with Node.js:
   ```bash
   node q01-greet-user-callback.js
   ```
3. You can also use GitHub Copilot Chat (`@workspace`) to add extra test cases or step through prototypes in the debugger.
