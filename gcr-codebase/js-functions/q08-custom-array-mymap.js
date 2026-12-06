// Q8. Custom Array Prototype Method: Array.prototype.myMap

Array.prototype.myMap = function (callback, thisArg) {
  if (typeof callback !== "function") {
    throw new TypeError(`${callback} is not a function`);
  }

  const mappedArray = [];

  for (let i = 0; i < this.length; i++) {
    // Preserve sparse array behavior just like native Array.prototype.map
    if (i in this) {
      mappedArray[i] = callback.call(thisArg, this[i], i, this);
    }
  }

  return mappedArray;
};

const nums = [1, 2, 3];
const doubled = nums.myMap((num) => num * 2);
const indexedLabels = nums.myMap((num, index) => `Item ${index}: ${num * 10}`);

console.log("Original:", nums);
console.log("[1, 2, 3].myMap(num => num * 2):", doubled); // [2, 4, 6]
console.log("With index parameter:", indexedLabels);
