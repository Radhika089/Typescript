"use strict";
// Q4. Reverse a String
// Create a function that accepts a string and returns the reversed string.
function reverseString(str) {
    let rev = "";
    for (let i = str.length - 1; i >= 0; i--) {
        rev += str[i];
    }
    return rev;
}
console.log(reverseString(""));
console.log(reverseString("a"));
console.log(reverseString("hello"));
console.log(reverseString("radar"));
console.log(reverseString("12345"));
console.log(reverseString("Hello World"));
