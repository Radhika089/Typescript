"use strict";
// Q22. Type inference
let score = 100;
// Which assignments work and why?
score = 200; // this will work
score = "excellent"; // this will not
// why?
// TypeScript automatically infers the type from the initial value.
// Since score is initialized with a number, TypeScript infers its type as number.
// Therefore, assigning another number works, but assigning a string causes a type error.
