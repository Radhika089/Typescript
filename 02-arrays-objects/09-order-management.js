"use strict";
// Q9. Order Management
// Create an enum:
var OrderStatus;
(function (OrderStatus) {
    OrderStatus[OrderStatus["Pending"] = 0] = "Pending";
    OrderStatus[OrderStatus["Shipped"] = 1] = "Shipped";
    OrderStatus[OrderStatus["Delivered"] = 2] = "Delivered";
    OrderStatus[OrderStatus["Cancelled"] = 3] = "Cancelled";
})(OrderStatus || (OrderStatus = {}));
const order = {
    orderId: 1,
    customerName: "Liza",
    amount: 2000,
    status: OrderStatus.Pending,
};
// Write a function that returns different messages depending on order status.
function getOrderMessage(order) {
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
