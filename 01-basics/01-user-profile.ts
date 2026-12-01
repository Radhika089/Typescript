// Q1. User Profile

// Create a user with:
// - Name: string
// - Age: number
// - IsAdmin: boolean
// - Email: string or undefined
// Explicitly annotate every property.

interface User {
  name: string;
  age: number;
  isAdmin: boolean;
  email: string | undefined;
}

const user: User = {
  name: "Radhika",
  age: 22,
  isAdmin: false,
  email: "radhika@example.com"
} 

console.log(user);
