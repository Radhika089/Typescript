// Q10. Shopping Cart

// Create a shopping cart using interfaces and arrays.

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

const cart: CartItem[] = [
  { id: 1, name: "Laptop", price: 50000, quantity: 1 },
  { id: 2, name: "Mouse", price: 500, quantity: 2 },
  { id: 3, name: "Keyboard", price: 1000, quantity: 1 },
];

// Requirements:
// - Add product.

function addProduct(cart: CartItem[], product: CartItem): CartItem[] | string {
  const isDuplicate = cart.some((item) => item.id === product.id);

  if (isDuplicate) {
    return "Id should be unique";
  }

  cart.push(product);
  return cart;
}

const newProduct: CartItem = {
  id: 3,
  name: "Keyboard",
  price: 1000,
  quantity: 1,
};

console.log(addProduct(cart, newProduct));

// - Remove product.
function removeProduct(cart: CartItem[], id: number): CartItem[] {
  return cart.filter((product) => product.id !== id);
}

console.log(removeProduct(cart, 2));

// - Update quantity.
function updateQty(
  cart: CartItem[],
  id: number,
  newQuantity: number,
): CartItem[] {
  const product = cart.find((product) => product.id === id);

  if (product) {
    product.quantity = newQuantity;
  }

  return cart;
}

console.log(updateQty(cart, 21, 1));

// - Calculate subtotal.

function calculateSubtotal(cart: CartItem[]): number {
  let total = 0;
  for (const product of cart) {
    const subtotal = product.price * product.quantity;

    total += subtotal;
  }

  return total;
}

console.log(calculateSubtotal(cart));

// - Calculate total quantity.

function totalQty(cart: CartItem[]): number {
  let total = 0;
  for (const product of cart) {
    total += product.quantity;
  }
  return total;
}

console.log(totalQty(cart));
