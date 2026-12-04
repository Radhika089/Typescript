// Q21. Abstract Class

// Create an abstract class Payment.

// Requirements:
// - Abstract method processPayment().
// - Normal method paymentStatus().
// - Constructor to accept amount.
// Create two child classes:
// - UPIPayment
// - CardPayment
// Implement processPayment() differently in both.

abstract class Payment {
  constructor(public amount: number) {}

  abstract processPayment(): string;

  paymentStatus(): string {
    return "Payment Pending";
  }
}

class UPIPayment extends Payment {
  constructor(amount: number) {
    super(amount);
  }

  processPayment(): string {
    return "Payment processed through UPI";
  }
}

class CardPayment extends Payment {
  constructor(amount: number) {
    super(amount);
  }

  processPayment(): string {
    return "Payment processed through Card";
  }
}

const upi = new UPIPayment(500);
const card = new CardPayment(1000);

console.log(upi.amount);
console.log(upi.processPayment());
console.log(upi.paymentStatus());

console.log(card.amount);
console.log(card.processPayment());
console.log(card.paymentStatus());
