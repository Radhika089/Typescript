"use strict";
// Q19. Getters and Setters
// Create a Product class.
// Requirements:
// - Private price property.
// - Getter to retrieve price.
// - Setter to update price.
// - Price cannot be negative.
class Product {
    _price;
    constructor(price) {
        if (price < 0) {
            throw new Error("Price cannot be negative");
        }
        this._price = price;
    }
    get price() {
        return this._price;
    }
    set price(value) {
        if (value < 0) {
            throw new Error("Price cannot be negative");
        }
        this._price = value;
    }
}
const product1 = new Product(500);
console.log(product1.price); // Getter
product1.price = 800; // Setter
console.log(product1.price); // 800
