// Q4. Constructor Function Car & Prototype Method Sharing

function Car(brand, model) {
  this.brand = brand;
  this.model = model;
}

// Attach shared method to Car.prototype so all instances share a single function reference
Car.prototype.getDetails = function () {
  console.log(`Car Brand: ${this.brand} | Model: ${this.model}`);
};

const car1 = new Car("Toyota", "Camry");
const car2 = new Car("Hyundai", "Ioniq 5");

car1.getDetails();
car2.getDetails();

// Verify both instances share the exact same prototype method reference in memory
console.log("Same getDetails method reference?", car1.getDetails === car2.getDetails); // true
console.log("car1 owns getDetails directly?", Object.prototype.hasOwnProperty.call(car1, "getDetails")); // false
