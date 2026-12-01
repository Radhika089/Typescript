"use strict";
// Q3. Find the Largest Number
// Create a function that accepts an array of numbers and returns the largest number.
// Handle an empty array appropriately.
function largestNumber(arr) {
    if (arr.length === 0) {
        return null;
    }
    let largest = arr[0];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > largest) {
            largest = arr[i];
        }
    }
    return largest;
}
console.log(largestNumber([]));
console.log(largestNumber([5]));
console.log(largestNumber([1, 2, 3, 4, 5]));
console.log(largestNumber([9, 7, 5, 3, 1]));
console.log(largestNumber([-10, -5, -2, -20]));
console.log(largestNumber([-5, 0, 5]));
console.log(largestNumber([5, 5, 5, 5]));
console.log(largestNumber([100, -100, 0, 50]));
