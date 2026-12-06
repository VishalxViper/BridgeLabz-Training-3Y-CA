// Q5. Prototype Inheritance: Person -> Student

// Parent constructor
function Person(name) {
  this.name = name;
}

Person.prototype.printName = function () {
  console.log(`Name: ${this.name}`);
};

// Child constructor inheriting from Person
function Student(name, branch) {
  // Call Person constructor with Student's `this` context
  Person.call(this, name);
  this.branch = branch;
}

// Link Student.prototype to inherit from Person.prototype
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

Student.prototype.printBranch = function () {
  console.log(`Branch: ${this.branch}`);
};

const student1 = new Student("Vishal", "Cloud Computing & DevOps");

// Call methods from both Student.prototype and Person.prototype
student1.printName();
student1.printBranch();

// Demonstrate prototype chain lookup
console.log("student1 instanceof Student:", student1 instanceof Student); // true
console.log("student1 instanceof Person:", student1 instanceof Person);   // true
console.log("Object.getPrototypeOf(student1) === Student.prototype:", Object.getPrototypeOf(student1) === Student.prototype);
console.log("Object.getPrototypeOf(Student.prototype) === Person.prototype:", Object.getPrototypeOf(Student.prototype) === Person.prototype);
