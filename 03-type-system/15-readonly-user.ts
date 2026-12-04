// Q15. Readonly User

// Create an interface where:
// - id cannot be changed.
// - name can be changed.
// - email can optionally be provided.

interface User {
  readonly id: number;
  name: string;
  email?: string;
}

// Try modifying each property and observe TypeScript's behaviour.

const user: User = {
  id: 1,
  name: "Radhika",
  email: "radhika@gmail.com",
};

user.id = 12; // TypeScript error
// prevents reassignment at the TypeScript type-checking level; it does not stop an object at runtime.

user.name = "Radhika Bansal"; // Allowed
user.email = "new@gmail.com"; // Allowed
console.log((user.email = undefined));
