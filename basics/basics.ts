// Q1. User Profile

// Create a variable for a user with:
// - Name: string
// - Age: number
// - IsAdmin: boolean
// - Email: string or undefined
// Explicitly annotate all types.

let name: string = "Radhika";
let age: number = 55;
let isAdmin: boolean = true;
let email: string | undefined = undefined;

// Q2. Type-safe Calculator

// Create a function calculate that accepts two numbers and an operation (add, subtract, multiply, divide) and returns a number.

// Handle division by zero.

type operation = "add" | "subtract" | "multiply" | "divide";

function calculate(a: number, b: number, op: operation) {
  switch (op) {
    case "add":
      return a + b;

    case "subtract":
      return a - b;

    case "divide":
      if (b === 0) throw new Error("cannot divide by zero");
      return a / b;

    case "multiply":
      return a * b;

    default:
      throw new Error("Invalid operation");
  }
}

console.log(calculate(5, 8, "add"));

// Part 2 – Arrays and tuples (7 min)
// Q3. Product Inventory

// Create an array of products where each product has a name and price.

// Write a function that returns the total inventory value.

let products = [
  { name: "Laptop", price: 20000 },
  { name: "Mouse", price: 400 },
  { name: "keyboard", price: 800 },
];

function getTotalValue(products: { name: string; price: number }[]): number {
  return products.reduce((total, product) => total + product.price, 0);
}

console.log(getTotalValue(products));

// ! notes
// how we take array as an argument ->
// products: { name: string; price: number }[]
// interface Product {
//   name: string;
//   price: number;
// }
// and then in function it will be use as products:Products[]
// !end

// Q4. Tuple Practice

// Create a tuple representing a user:
// - ID: number
// - Name: string
// - IsActive: boolean
// Create two users and access their individual values.

let user: [number, string, boolean] = [500, "Radhika", true];
let user2: [number, string, boolean] = [501, "Sahil", false];

console.log(user[0]);
console.log(user2[0]);
console.log(user[2]);

// Part 3 – Enums, Any, Unknown, Void (10 min)
// Q5. Order Status Enum

// Create an enum OrderStatus with:
// - Pending
// - Shipped
// - Delivered
// - Cancelled
// Create a function that accepts an order status and returns a meaningful message.
enum OrderStatus {
  Pending = "Pending",
  Shipped = "Shipped",
  Delivered = "Delivered",
  Cancelled = "Cancelled",
}

function checkOrderStatus(status: OrderStatus): string {
  switch (status) {
    case OrderStatus.Pending:
      return "Status is pending";

    case OrderStatus.Shipped:
      return "Status is shipped";

    case OrderStatus.Delivered:
      return "Status is delivered";

    case OrderStatus.Cancelled:
      return "Status is cancelled";

    default:
      throw new Error("Status not matched");
  }
}

console.log(checkOrderStatus(OrderStatus.Delivered));

// Q6. Any vs Unknown

// Create two variables:
// - One using any
// - One using unknown
// Try accessing properties or calling methods on both.

// Observe the difference. Then safely handle the unknown value using type checking.

let a: any = "Hello";
let b: unknown = "Hello";

console.log(a.toUpperCase());
if (typeof b === "string") {
  console.log(b.toUpperCase());
}
// Q7. Void

// Create a function logMessage that accepts a string and prints it. Explicitly define its return type.

function logMessage(parameter: string): void {
  console.log(parameter);
}

logMessage("Hii");

// Part 4 – Type inference and annotations (5 min)
// Q8. Inference Challenge

// Create variables without explicitly specifying their types.
// let username = "Radhika";
// let age = 22;
// let isLoggedIn = true;

// Try assigning values of different types afterwards.

// Explain what TypeScript does and why.

let username = "Radhika";
let age1 = 22;
let isLoggedIn = true;

// username = 100;
// age1 = "twenty-two";
// isLoggedIn = "yes";
// ! it gives error as typescript creates the type by itself according to the data

// Q9. Function Annotations

// Create a function that accepts an array of numbers and returns the largest number.

// Explicitly annotate parameters and return type. Handle an empty array.

// Part 5 – Interfaces and type aliases (12 min)
// Q10. Employee Management

// Create an Employee interface with:
// - id: number
// - name: string
// - salary: number
// - department: string
// - isActive: boolean
// Create two employee objects.

// Write a function that accepts an Employee and returns their annual salary.

interface Employee {
  id: number;
  name: string;
  salary: number;
  department: string;
  isActive: boolean;
}
let employee1: Employee = {
  id: 1,
  name: "Radhika",
  salary: 25000,
  department: "Development",
  isActive: true,
};

let employee2: Employee = {
  id: 2,
  name: "Aman",
  salary: 30000,
  department: "Testing",
  isActive: true,
};

function annualSalary(employee: Employee): number {
  return employee.salary * 12;
}

console.log(annualSalary(employee1));
console.log(annualSalary(employee2));

// Q11. Interface Extension

// Create:
// - Person interface (name, age)
// - Developer interface extending Person (programmingLanguage, experience)
// Create a developer object.

interface Person {
  name: string;
  age: number;
}

interface Developer extends Person {
  programmingLanguage: string;
  experience: number;
}

let developer1: Developer = {
  name: "Radhika",
  age: 22,
  programmingLanguage: "Javascript",
  experience: 2,
};

console.log(developer1.name);
console.log(developer1.programmingLanguage);

// Q12. Type Alias

// Create a type alias named Product containing:
// - id
// - name
// - price
// - category
// Create an array of products and a function that filters products by category.

type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
};

let products1: Product[] = [
  { id: 1, name: "Laptop", price: 20000, category: "Electronics" },
  { id: 2, name: "Mouse", price: 500, category: "Electronics" },
  { id: 3, name: "Chair", price: 2000, category: "Furniture" },
];

function filterByCategory(products: Product[], category: string) {
  return products.filter((product) => product.category === category);
}

console.log(filterByCategory(products1, "Electronics"));

// Part 6 – Intersection types (8 min)
// Q13. User + Permissions System

// Create two type aliases:
type User = {
  id: number;
  name: string;
};

type Permissions = {
  canEdit: boolean;
  canDelete: boolean;
};

// Now:
// 1. Create an intersection type Admin combining both.
// 2. Create an admin object.
// 3. Write a function that accepts an Admin.
// 4. Return a message based on whether the admin has permission to delete.

type Admin = User & Permissions;

let admin: Admin = {
  id: 1,
  name: "Liza",
  canEdit: true,
  canDelete: false,
};

function Admin(obj: Admin): string {
  return obj.canDelete
    ? "Admin has permission to delete"
    : "Admin doesn't have permission to delete";
}

// Final challenge – Combine everything (10 min)
// Real-world exercise
// Build a small Student Management System.

// Requirements:
// 1. Create a Student interface.
interface Student {
  id: number;
  name: string;
  marks: number[];
  status: StudentStatus;
}
// 2. Create a StudentStatus enum.

enum StudentStatus {
  Present = "Present",
  Absent = "Absent",
}
// 3. Student should have an ID, name, marks array and status.

// 6. Create an array of students.

let students: Student[] = [
  {
    id: 1,
    name: "Monika",
    marks: [45, 85, 98],
    status: StudentStatus.Present,
  },
  {
    id: 2,
    name: "Rahul",
    marks: [65, 72, 80],
    status: StudentStatus.Present,
  },
  {
    id: 3,
    name: "Priya",
    marks: [30, 40, 35],
    status: StudentStatus.Absent,
  },
];
// 4. Create a function to calculate average marks.
function calculateAverage(student: Student): number {
  let total = student.marks.reduce((sum, mark) => sum + mark, 0);

  if (student.marks.length === 0) {
    return 0;
  }

  return total / student.marks.length;
}

console.log(calculateAverage(students[0]!)); // 76
console.log(calculateAverage(students[1]!)); // 72.33...
console.log(calculateAverage(students[2]!)); // 35

// 5. Create a function to determine Pass or Fail.

function checkResult(student: Student): string {
  return calculateAverage(student) >= 40 ? "Pass" : "Failed";
}

students.forEach((student) => {
  console.log(student.name, checkResult(student));
});

// 7. Create a function to find a student by ID.

function studentById(id: number): Student | undefined {
  return students.find((student) => student.id === id);
}
console.log(studentById(2));
console.log(studentById(45));

// 8. Handle a student not being found without using any.
// Use type annotations, inference, arrays, interfaces and appropriate return types.

const result = studentById(45);

if (result) {
  console.log(result.name);
} else {
  console.log("Student not found!");
}
