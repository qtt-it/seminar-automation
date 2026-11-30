// in-memory data for the demo shop, shared across route handlers
export type Product = { id: number; name: string; price: number };

export const products: Product[] = [
  { id: 1, name: "Wireless Mouse", price: 24.99 },
  { id: 2, name: "Mechanical Keyboard", price: 79.0 },
  { id: 3, name: "Noise Cancelling Headphones", price: 129.5 },
  { id: 4, name: "USB-C Hub", price: 39.9 },
  { id: 5, name: "Laptop Stand", price: 34.0 },
  { id: 6, name: "Webcam 1080p", price: 49.99 },
];

export const credentials = { username: "demo", password: "demo123" };

// cart is a single global bag, enough for a seminar demo
let cart: { productId: number; qty: number }[] = [];

export function addToCart(productId: number) {
  const line = cart.find((c) => c.productId === productId);
  if (line) line.qty += 1;
  else cart.push({ productId, qty: 1 });
  return cartSummary().count;
}

export function cartSummary() {
  const items = cart.map((c) => {
    const p = products.find((x) => x.id === c.productId);
    return { productId: c.productId, name: p?.name ?? "", price: p?.price ?? 0, qty: c.qty };
  });
  const count = items.reduce((s, i) => s + i.qty, 0);
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  return { items, count, total };
}

export function clearCart() {
  cart = [];
}
