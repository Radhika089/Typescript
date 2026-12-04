// Q23. Any vs Unknown
let value1: any = "hello";
let value2: unknown = "hello";

console.log(value1.toUpperCase());
console.log(value2.toUpperCase());

// The second line gives an error because value2 is unknown.
// We need to check its type before using it.
// With any, we can use it directly without checking its type.
