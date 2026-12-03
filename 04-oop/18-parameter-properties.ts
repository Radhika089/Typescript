// Q18. Parameter Properties

// Create a User class using parameter properties.

// It should accept:
// - id
// - name
// - email

class User {
  constructor(
    public id: number,
    public name: string,
    public email: string,
  ) {}
}

// Avoid separately declaring and assigning all three properties.

const user1 = new User(1, "Radhika", "radhika@gmail.com");

console.log(user1.id);
console.log(user1.name);
console.log(user1.email);
