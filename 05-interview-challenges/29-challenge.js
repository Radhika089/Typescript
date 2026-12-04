"use strict";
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
// 1;
// 2;
