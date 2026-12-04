// In-memory data store. Kept on globalThis so every route handler and page
// in the same server process sees one copy. POST /api/test/reset re-seeds it,
// which is how the test suites get a clean, known state before each case.
import { type Category, type OrderStatus, MAX_QTY_PER_LINE, priceCart, round2 } from "./rules";

export type Role = "customer" | "admin";
export type User = { username: string; password: string; name: string; email: string; phone: string; role: Role; locked: boolean };
export type Product = { id: number; name: string; category: Category; price: number; stock: number; rating: number; description: string };
export type CartLine = { productId: number; qty: number };
export type Cart = { lines: CartLine[]; coupon: string | null };
export type OrderItem = { productId: number; name: string; price: number; qty: number };
export type Order = {
  id: string;
  username: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  coupon: string | null;
  status: OrderStatus;
  payment: "COD" | "CARD";
  shippingInfo: { fullName: string; phone: string; address: string; city: string; note?: string };
  createdAt: string;
};

type DB = {
  users: User[];
  products: Product[];
  carts: Record<string, Cart>;
  orders: Order[];
  sessions: Record<string, string>;
  failedLogins: Record<string, number>;
  nextProductId: number;
  nextOrderNo: number;
};

function seed(): DB {
  const products: Product[] = [
    { id: 1, name: "Aria Wireless Headphones", category: "Audio", price: 129.5, stock: 14, rating: 4.7, description: "Over-ear headphones with active noise cancelling and a 30-hour battery." },
    { id: 2, name: "Pulse Earbuds", category: "Audio", price: 59.0, stock: 32, rating: 4.4, description: "True wireless earbuds with a pocket charging case and IPX4 splash rating." },
    { id: 3, name: "Studio USB Microphone", category: "Audio", price: 89.9, stock: 3, rating: 4.6, description: "Cardioid condenser microphone for calls, podcasts and voice-over." },
    { id: 4, name: "Tactile 75 Mechanical Keyboard", category: "Keyboards", price: 79.0, stock: 21, rating: 4.8, description: "Hot-swappable 75% layout with tactile switches and PBT keycaps." },
    { id: 5, name: "Slim Bluetooth Keyboard", category: "Keyboards", price: 45.5, stock: 18, rating: 4.2, description: "Low-profile keyboard that pairs with three devices at once." },
    { id: 6, name: "Numeric Keypad", category: "Keyboards", price: 24.0, stock: 0, rating: 4.0, description: "Wireless 22-key number pad for spreadsheets and data entry." },
    { id: 7, name: "Vista 27\" 4K Monitor", category: "Displays", price: 349.0, stock: 7, rating: 4.5, description: "27-inch IPS panel, 4K resolution, USB-C with 65W power delivery." },
    { id: 8, name: "Portable 15.6\" Display", category: "Displays", price: 159.0, stock: 9, rating: 4.3, description: "A second screen that fits in a laptop sleeve. One cable, no power brick." },
    { id: 9, name: "Glide Wireless Mouse", category: "Accessories", price: 24.99, stock: 40, rating: 4.5, description: "Silent-click mouse with a 12-month battery life." },
    { id: 10, name: "7-in-1 USB-C Hub", category: "Accessories", price: 41.0, stock: 26, rating: 4.4, description: "HDMI 4K, 3 USB-A, SD and microSD, 100W pass-through charging." },
    { id: 11, name: "Aluminium Laptop Stand", category: "Accessories", price: 34.0, stock: 15, rating: 4.6, description: "Raises the screen to eye level and folds flat for travel." },
    { id: 12, name: "Webcam 1080p", category: "Accessories", price: 49.99, stock: 11, rating: 4.1, description: "Full HD webcam with autofocus, dual microphones and a privacy shutter." },
  ];
  const users: User[] = [
    { username: "demo", password: "demo123", name: "Demo Customer", email: "demo@minishop.test", phone: "0901234567", role: "customer", locked: false },
    { username: "admin", password: "admin123", name: "Store Admin", email: "admin@minishop.test", phone: "0907654321", role: "admin", locked: false },
    { username: "locked", password: "locked123", name: "Locked User", email: "locked@minishop.test", phone: "", role: "customer", locked: true },
  ];
  return { users, products, carts: {}, orders: [], sessions: {}, failedLogins: {}, nextProductId: 13, nextOrderNo: 1001 };
}

const g = globalThis as unknown as { __minishop?: DB };
export function db(): DB {
  if (!g.__minishop) g.__minishop = seed();
  return g.__minishop;
}
export function resetDb() {
  g.__minishop = seed();
}

export function publicUser(u: User) {
  return { username: u.username, name: u.name, email: u.email, phone: u.phone, role: u.role };
}

export function getCart(username: string): Cart {
  const d = db();
  if (!d.carts[username]) d.carts[username] = { lines: [], coupon: null };
  return d.carts[username];
}

export function cartView(username: string) {
  const cart = getCart(username);
  const items = cart.lines
    .map((l) => {
      const p = db().products.find((x) => x.id === l.productId);
      if (!p) return null;
      return { productId: p.id, name: p.name, category: p.category, price: p.price, stock: p.stock, qty: l.qty, lineTotal: round2(p.price * l.qty) };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);
  const count = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.lineTotal, 0);
  return { items, count, coupon: cart.coupon, ...priceCart(subtotal, cart.coupon) };
}

// Largest quantity a single cart line may hold for this product.
export function maxQty(p: Product) {
  return Math.min(p.stock, MAX_QTY_PER_LINE);
}
