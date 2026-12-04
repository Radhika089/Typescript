// Q26. Interface extension
interface A {
  name: string;
}

interface B extends A {
  age: number;
}

const person: B = {
  name: "Radhika",
  age: 22,
};

// Which properties must the object contain?

// B extends A, so it gets the name property from A.
// B also has its own age property.
// Therefore, the object must contain both name and age.
