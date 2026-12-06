// Q3. Arrow Function vs. Normal Function `this` Binding

// Part 1: Object with method written as an arrow function
const userWithArrow = {
  name: "Vishal",
  showName: () => {
    console.log("Arrow function output:", this.name);
  },
};

/*
  WHY `this.name` IS UNDEFINED IN THE ARROW FUNCTION:
  Arrow functions do NOT have their own `this` binding. Instead, they lexically inherit
  `this` from the enclosing scope where the object literal was created (the global/module scope),
  where `this.name` is undefined.
*/
userWithArrow.showName(); // undefined

// Part 2: Fixed using a regular function method
const userWithNormalFunction = {
  name: "Vishal",
  showName: function () {
    console.log("Normal function output:", this.name);
  },
};

// When invoked as `userWithNormalFunction.showName()`, `this` refers to `userWithNormalFunction`
userWithNormalFunction.showName(); // "Vishal"
