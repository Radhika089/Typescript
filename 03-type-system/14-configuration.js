"use strict";
// Q14. Configuration Object
// Configuration without databaseUrl
const obj1 = {
    appName: "Laptop",
    port: 3306,
    debug: true,
};
// Configuration with databaseUrl
const obj2 = {
    appName: "Laptop",
    port: 3306,
    debug: true,
    databaseUrl: "localhost:3306",
};
console.log(obj1);
console.log(obj2);
