// Q19. Getters and Setters

// Create a Product class.

// Requirements:
// - Private price property.
// - Getter to retrieve price.
// - Setter to update price.
// - Price cannot be negative.

class Product {
  private _price: number;

  constructor(price: number) {
    if (price < 0) {
      throw new Error("Price cannot be negative");
    }
    this._price = price;
  }

  get price(): number {
    return this._price;
  }

  set price(value: number) {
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
