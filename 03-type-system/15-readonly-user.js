"use strict";
// Q15. Readonly User
// Try modifying each property and observe TypeScript's behaviour.
const user = {
    id: 1,
    name: "Radhika",
    email: "radhika@gmail.com",
};
user.id = 12; // TypeScript error
user.name = "Radhika Bansal"; // Allowed
user.email = "new@gmail.com"; // Allowed
console.log((user.email = undefined));
