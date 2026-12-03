"use strict";
// Q13. API Response
// Write a function that safely checks whether the data is a string before accessing string methods.
function processData(data) {
    if (typeof data === "string") {
        return data.toUpperCase();
    }
    else {
        return "Data is not a string";
    }
}
console.log(processData("Hii"));
