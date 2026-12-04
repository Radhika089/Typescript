// Q29. Static member
class Counter {
  static count = 0;

  constructor() {
    Counter.count++;
  }
}

const a = new Counter();
const b = new Counter();

console.log(Counter.count);

// What is the output and why?

// Output: 2
// Every time we create a new object, the constructor runs.
// It increases the static count by 1.
// Two objects are created, so the final count is 2.
