// Q25. Optional property
interface User {
  name: string;
  age?: number;
}

const user: User = {
  name: "Radhika",
};

// Why is this valid even though age is missing?

// age is optional because we used ?.
// We can provide age when creating the user, but it's not required.
