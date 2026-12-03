// Q17. Employee Class

// Create an Employee class with:
// - public name
// - private salary
// - protected department

class Employee {
  constructor(
    public name: string,
    private salary: number,
    protected department: string,
  ) {}
}

// Create a child class Manager.

class Manager extends Employee {
  showDetails(): string {
    return `Name: ${this.name}, Department: ${this.department}`;
  }
}
// Explore which properties can be accessed from inside and outside the classes.

const manager1 = new Manager("Radhika", 50000, "Engineering");

console.log(manager1.showDetails());
console.log(manager1.salary);
console.log(manager1.department);
console.log(manager1.name);
