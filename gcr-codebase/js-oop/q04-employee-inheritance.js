// Q4. Employee Inheritance & Runtime Polymorphism
"use strict";

class Employee {
  constructor(name, department) {
    this.name = name;
    this.department = department;
  }

  work() {
    console.log(`${this.name} is executing core tasks in the ${this.department} department.`);
  }
}

class Manager extends Employee {
  constructor(name, department, teamSize) {
    super(name, department);
    this.teamSize = teamSize;
  }

  // Override Employee.prototype.work()
  work() {
    console.log(
      `${this.name} (Manager) is leading ${this.teamSize} engineers and planning sprints in ${this.department}.`
    );
  }
}

// Mixed collection of Employee and Manager instances
const staffMembers = [
  new Employee("Rohan", "Cloud Infrastructure"),
  new Manager("Ananya", "DevOps & SRE", 8),
  new Employee("Meera", "Backend Engineering"),
  new Manager("Vikram", "Platform Security", 5),
];

// Runtime polymorphism: the same `member.work()` call resolves dynamically to each object's class method
staffMembers.forEach((member) => member.work());
