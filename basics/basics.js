"use strict";
// Q1. User Profile
Object.defineProperty(exports, "__esModule", { value: true });
// Create a variable for a user with:
// - Name: string
// - Age: number
// - IsAdmin: boolean
// - Email: string or undefined
// Explicitly annotate all types.
let name = "Radhika";
let age = 55;
let isAdmin = true;
let email = undefined;
function calculate(a, b, op) {
    switch (op) {
        case "add":
            return a + b;
        case "subtract":
            return a - b;
        case "divide":
            if (b === 0)
                throw new Error("cannot divide by zero");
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
function getTotalValue(products) {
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
let user = [500, "Radhika", true];
let user2 = [501, "Sahil", false];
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
var OrderStatus;
(function (OrderStatus) {
    OrderStatus["Pending"] = "Pending";
    OrderStatus["Shipped"] = "Shipped";
    OrderStatus["Delivered"] = "Delivered";
    OrderStatus["Cancelled"] = "Cancelled";
})(OrderStatus || (OrderStatus = {}));
function checkOrderStatus(status) {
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
let a = "Hello";
let b = "Hello";
console.log(a.toUpperCase());
if (typeof b === "string") {
    console.log(b.toUpperCase());
}
// Q7. Void
// Create a function logMessage that accepts a string and prints it. Explicitly define its return type.
function logMessage(parameter) {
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
let employee1 = {
    id: 1,
    name: "Radhika",
    salary: 25000,
    department: "Development",
    isActive: true,
};
let employee2 = {
    id: 2,
    name: "Aman",
    salary: 30000,
    department: "Testing",
    isActive: true,
};
function annualSalary(employee) {
    return employee.salary * 12;
}
console.log(annualSalary(employee1));
console.log(annualSalary(employee2));
let developer1 = {
    name: "Radhika",
    age: 22,
    programmingLanguage: "Javascript",
    experience: 2,
};
console.log(developer1.name);
console.log(developer1.programmingLanguage);
let products1 = [
    { id: 1, name: "Laptop", price: 20000, category: "Electronics" },
    { id: 2, name: "Mouse", price: 500, category: "Electronics" },
    { id: 3, name: "Chair", price: 2000, category: "Furniture" },
];
function filterByCategory(products, category) {
    return products.filter((product) => product.category === category);
}
console.log(filterByCategory(products1, "Electronics"));
let admin = {
    id: 1,
    name: "Liza",
    canEdit: true,
    canDelete: false,
};
function Admin(obj) {
    return obj.canDelete
        ? "Admin has permission to delete"
        : "Admin doesn't have permission to delete";
}
// 2. Create a StudentStatus enum.
var StudentStatus;
(function (StudentStatus) {
    StudentStatus["Present"] = "Present";
    StudentStatus["Absent"] = "Absent";
})(StudentStatus || (StudentStatus = {}));
// 3. Student should have an ID, name, marks array and status.
// 6. Create an array of students.
let students = [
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
function calculateAverage(student) {
    let total = student.marks.reduce((sum, mark) => sum + mark, 0);
    if (student.marks.length === 0) {
        return 0;
    }
    return total / student.marks.length;
}
console.log(calculateAverage(students[0])); // 76
console.log(calculateAverage(students[1])); // 72.33...
console.log(calculateAverage(students[2])); // 35
// 5. Create a function to determine Pass or Fail.
function checkResult(student) {
    return calculateAverage(student) >= 40 ? "Pass" : "Failed";
}
students.forEach((student) => {
    console.log(student.name, checkResult(student));
});
// 7. Create a function to find a student by ID.
function studentById(id) {
    return students.find((student) => student.id === id);
}
console.log(studentById(2));
console.log(studentById(45));
// 8. Handle a student not being found without using any.
// Use type annotations, inference, arrays, interfaces and appropriate return types.
const result = studentById(45);
if (result) {
    console.log(result.name);
}
else {
    console.log("Student not found!");
}
//# sourceMappingURL=basics.js.map