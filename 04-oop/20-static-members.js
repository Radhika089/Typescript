"use strict";
// Q20. Static Members
// Create a User class with:
// - Static totalUsers.
// - Instance name.
// - Constructor that increments totalUsers.
// - Static method to return total users.
// Create three users and check the result.
class User {
    name;
    static totalUsers = 0;
    constructor(name) {
        this.name = name;
        User.totalUsers++;
    }
    static getTotalUsers() {
        return this.totalUsers;
    }
}
const user1 = new User("Radhika");
const user2 = new User("Aman");
const user3 = new User("Simran");
console.log(User.getTotalUsers());
