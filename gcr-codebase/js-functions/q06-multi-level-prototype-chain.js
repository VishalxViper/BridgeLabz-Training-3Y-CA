// Q6. Multi-Level Prototype Chain: Person -> Faculty -> Professor

// Level 1: Person
function Person(name) {
  this.name = name;
}

Person.prototype.introduce = function () {
  console.log(`Person: Hello, my name is ${this.name}.`);
};

// Level 2: Faculty inherits from Person
function Faculty(name, department) {
  Person.call(this, name);
  this.department = department;
}

Faculty.prototype = Object.create(Person.prototype);
Faculty.prototype.constructor = Faculty;

Faculty.prototype.teach = function () {
  console.log(`Faculty: ${this.name} teaches in the ${this.department} department.`);
};

// Level 3: Professor inherits from Faculty
function Professor(name, department, researchArea) {
  Faculty.call(this, name, department);
  this.researchArea = researchArea;
}

Professor.prototype = Object.create(Faculty.prototype);
Professor.prototype.constructor = Professor;

Professor.prototype.publishResearch = function () {
  console.log(`Professor: ${this.name} conducts research in ${this.researchArea}.`);
};

const prof = new Professor("Dr. Sharma", "Computer Science", "Distributed Cloud Systems");

// Professor instance accesses methods across all three levels of the prototype chain
prof.publishResearch(); // Found on Professor.prototype
prof.teach();           // Found on Faculty.prototype
prof.introduce();       // Found on Person.prototype

console.log("Chain check (Professor -> Faculty -> Person):",
  prof instanceof Professor && prof instanceof Faculty && prof instanceof Person
);
