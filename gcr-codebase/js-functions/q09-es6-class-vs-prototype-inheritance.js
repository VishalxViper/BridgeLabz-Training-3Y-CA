// Q9. Person -> Student Inheritance: Prototype Version vs. ES6 Class (extends & super)

// --- 1. Prototype Constructor Version ---
function PersonProto(name) {
  this.name = name;
}

PersonProto.prototype.printName = function () {
  return `Name: ${this.name}`;
};

function StudentProto(name, branch) {
  PersonProto.call(this, name);
  this.branch = branch;
}

StudentProto.prototype = Object.create(PersonProto.prototype);
StudentProto.prototype.constructor = StudentProto;

StudentProto.prototype.printBranch = function () {
  return `Branch: ${this.branch}`;
};

// --- 2. ES6 Class Version with extends and super() ---
class PersonClass {
  constructor(name) {
    this.name = name;
  }

  printName() {
    return `Name: ${this.name}`;
  }
}

class StudentClass extends PersonClass {
  constructor(name, branch) {
    super(name); // Invokes PersonClass constructor
    this.branch = branch;
  }

  printBranch() {
    return `Branch: ${this.branch}`;
  }
}

// Compare instances from both approaches
const protoStudent = new StudentProto("Vishal", "Cloud Computing & DevOps");
const classStudent = new StudentClass("Vishal", "Cloud Computing & DevOps");

console.log("=== Prototype Version ===");
console.log(protoStudent.printName(), "|", protoStudent.printBranch());
console.log("instanceof PersonProto:", protoStudent instanceof PersonProto);

console.log("\n=== ES6 Class Version ===");
console.log(classStudent.printName(), "|", classStudent.printBranch());
console.log("instanceof PersonClass:", classStudent instanceof PersonClass);

console.log(
  "\nEquivalent Output?",
  protoStudent.printName() === classStudent.printName() &&
    protoStudent.printBranch() === classStudent.printBranch()
);
