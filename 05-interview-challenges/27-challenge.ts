// Q27. Intersection type
type A = {
  name: string;
};

type B = {
  age: number;
};

type C = A & B;

// What properties must an object of type C contain?

const person: C = {
  name: "Radhika",
  age: 22,
};

// C combines both A and B.
// So an object of type C must have both name and age.
