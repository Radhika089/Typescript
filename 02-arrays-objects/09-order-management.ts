// Q9. Order Management

// Create an enum:
enum OrderStatus {
  Pending,
  Shipped,
  Delivered,
  Cancelled,
}

// Create an Order interface with:
// - orderId
// - customerName
// - amount
// - status

interface Order {
  orderId: number;
  customerName: string;
  amount: number;
  status: OrderStatus;
}

const order: Order = {
  orderId: 1,
  customerName: "Liza",
  amount: 2000,
  status: OrderStatus.Pending,
};

// Write a function that returns different messages depending on order status.
function getOrderMessage(order: Order): string {
  switch (order.status) {
    case OrderStatus.Pending:
      return "Your order is being processed.";
    case OrderStatus.Cancelled:
      return "Your order has been cancelled.";
    case OrderStatus.Delivered:
      return "Your order has been delivered.";
    case OrderStatus.Shipped:
      return "Your order is being shipped.";
    default:
      return "Invalid Status";
  }
}

console.log(getOrderMessage(order));
