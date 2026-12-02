// Q5. Count Occurrences

// Given an array:
const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];

// Return an object containing the frequency of each fruit.

// Expected:
// {
//   apple: 3,
//   banana: 2,
//   orange: 1
// }

let frequency: any = {};

//  we can define like this also
//? let frequency: { [key: string]: number } = {};
// - Keys will be strings, like "apple" and "banana".
// - Values will be numbers, like 1, 2, and 3.

for (const fruit of fruits) {
  console.log("Fruit:", fruit);
  console.log("Frequency:", frequency[fruit]);

  if (frequency[fruit] === undefined) {
    frequency[fruit] = 1;
  } else {
    // frequency[fruit] = frequency[fruit] + 1;
    frequency[fruit] += 1;
  }

  console.log("Updated frequency:", frequency[fruit]);
  console.log("----------------");
}

console.log("Final object:", frequency);
