//? Q2. Type-safe Calculator

// Create a calculator that accepts:
// - Two numbers
// - Operation: add, subtract, multiply, divide
// Requirements:
// - Return a number.
// - Handle division by zero.
// - Restrict operations to valid values.

type Operation = "+" | "-" | "*" | "/";

function calculator(a: number, b: number, operation: Operation) {
  let result: number;
  switch (operation) {
    case "+":
      result = a + b;
      return result;
    case "-":
      result = a - b;
      return result;
    case "/":
      if (b === 0) throw new Error("B cannot be zero");
      result = a / b;
      return result;
    case "*":
      result = a * b;
      return result;
    default:
      throw new Error("Invalid");
  }
}

console.log(calculator(7, 8, "+"));
console.log(calculator(10, 5, "-"));
console.log(calculator(10, 5, "*"));
console.log(calculator(10, 5, "/"));
console.log(calculator(10, 0, "/"));
