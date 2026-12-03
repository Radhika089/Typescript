"use strict";
// Q10. Shopping Cart
const cart = [
    { id: 1, name: "Laptop", price: 50000, quantity: 1 },
    { id: 2, name: "Mouse", price: 500, quantity: 2 },
    { id: 3, name: "Keyboard", price: 1000, quantity: 1 },
];
// Requirements:
// - Add product.
function addProduct(cart, product) {
    cart.push(product);
    return cart;
}
const newProduct = {
    id: 3,
    name: "Keyboard",
    price: 1000,
    quantity: 1,
};
console.log(addProduct(cart, newProduct));
// - Remove product.
function removeProduct(cart, id) {
    return cart.filter((product) => product.id !== id);
}
console.log(removeProduct(cart, 2));
// - Update quantity.
function updateQty(cart, newQuantity, id) {
    const product = cart.find((product) => product.id === id);
    if (product) {
        product.quantity = newQuantity;
    }
    return cart;
}
console.log(updateQty(cart, 21, 1));
// - Calculate subtotal.
function calculateSubtotal(cart) {
    let total = 0;
    for (const product of cart) {
        const subtotal = product.price * product.quantity;
        total += subtotal;
    }
    return total;
}
console.log(calculateSubtotal(cart));
// - Calculate total quantity.
function totalQty(cart) {
    let total = 0;
    for (const product of cart) {
        total += product.quantity;
    }
    return total;
}
console.log(totalQty(cart));
