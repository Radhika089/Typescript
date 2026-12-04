// Q22. Type inference
let score = 100;

// Which assignments work and why?

score = 200; // this will work
score = "excellent"; // this will not

// why?
// TypeScript automatically takes the type from the first value.
// Since score starts with a number, its type becomes number.
// So we can assign another number, but not a string.
