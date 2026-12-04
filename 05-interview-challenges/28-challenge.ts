// Q28. Constructor
class User {
  constructor(public name: string) {}
}

const user = new User("Radhika");
console.log(user.name);

// What does public name do inside the constructor?

// public name creates a class property automatically.
// It also assigns the constructor value to that property.
// Without public, name is only a constructor parameter.
