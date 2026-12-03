"use strict";
// Q16. Bank Account
// Create a BankAccount class.
class BankAccount {
    accountHolder;
    balance;
    // Properties:
    // - accountHolder
    // - private balance
    constructor(accountHolder, balance = 0) {
        this.accountHolder = accountHolder;
        this.balance = balance;
    }
    // Methods:
    // - deposit()
    deposit(amount) {
        if (amount <= 0) {
            return;
        }
        this.balance += amount;
    }
    // - withdraw()
    withdraw(amount) {
        if (amount <= 0) {
            return;
        }
        if (amount > this.balance) {
            return;
        }
        this.balance -= amount;
    }
    // - getBalance()
    getBalance() {
        return this.balance;
    }
}
// Requirements:
// - Don't allow negative deposits.
// - Don't allow withdrawal beyond available balance.
// - Balance should not be directly accessible outside the class.
const account1 = new BankAccount("Radhika");
console.log("Account Holder:", account1.accountHolder);
console.log("Initial Balance:", account1.getBalance());
account1.deposit(5000);
console.log("After deposit:", account1.getBalance());
account1.deposit(-500);
console.log("After negative deposit:", account1.getBalance());
account1.withdraw(2000);
console.log("After withdrawal:", account1.getBalance());
account1.withdraw(5000);
console.log("After excessive withdrawal:", account1.getBalance());
account1.withdraw(3000);
console.log("After withdrawing remaining balance:", account1.getBalance());
