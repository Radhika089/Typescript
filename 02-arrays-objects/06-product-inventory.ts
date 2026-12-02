// Q6. Product Inventory

// Create a Product interface with:
// - id
// - name
// - price
// - quantity

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

const products: Product[] = [
  {
    id: 1,
    name: "Laptop",
    price: 20000,
    quantity: 50,
  },
  {
    id: 2,
    name: "Keyboard",
    price: 500,
    quantity: 10,
  },
  {
    id: 3,
    name: "Mouse",
    price: 100,
    quantity: 100,
  },
];

// Write functions to:

// - Calculate total inventory value.

let totalInventoryValue = 0;

for (const product of products) {
  let productValue = product.quantity * product.price;

  totalInventoryValue += productValue;
}
console.log(`Total inventory value of product is : ${totalInventoryValue}`);

// - Find products below a given price.

let filterPrice = products.filter((product) => product.price < 5000);
console.log(filterPrice);

// - Find a product by ID.

function findProductById(id: number): Product | string {
  let productById = products.find((product) => product.id === id);

  if (productById === undefined) {
    return "Id not found";
  }

  return productById;
}

console.log(findProductById(2));
console.log(findProductById(12));

// - Update a product's quantity.

function updateQty(id: number, newQuantity: number): string {
  const product = products.find((product) => product.id === id);

  if (product) {
    product.quantity = newQuantity;
    return "Quantity updated successfully!";
  } else {
    return "Product not found!";
  }
}
console.log(updateQty(1, 60));
console.log(products);
console.log(updateQty(45, 20));
