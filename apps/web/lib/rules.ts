// Business rules shared by the UI and the API.
// Every constant here is a boundary that a test case exercises (see docs/test-cases.md).

export const FREE_SHIPPING_FROM = 100; // order value (after discount) that ships for free
export const SHIPPING_FEE = 5;
export const MAX_QTY_PER_LINE = 10;
export const MAX_FAILED_LOGINS = 3;
export const PASSWORD_MIN = 8;

export const CATEGORIES = ["Audio", "Keyboards", "Displays", "Accessories"] as const;
export type Category = (typeof CATEGORIES)[number];

export const ORDER_STATUSES = ["PENDING", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

// Order state machine: which status may follow which.
export const NEXT_STATUS: Record<OrderStatus, OrderStatus[]> = {
  PENDING: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["SHIPPED", "CANCELLED"],
  SHIPPED: ["DELIVERED"],
  DELIVERED: [],
  CANCELLED: [],
};

export const COUPONS: Record<string, { kind: "percent" | "freeship"; value: number; expired?: boolean; label: string }> = {
  SEMINAR10: { kind: "percent", value: 10, label: "10% off the order" },
  FREESHIP: { kind: "freeship", value: 0, label: "Free shipping" },
  SUMMER24: { kind: "percent", value: 20, expired: true, label: "20% off (expired)" },
};

export const round2 = (n: number) => Math.round(n * 100) / 100;

export function priceCart(subtotal: number, coupon?: string | null) {
  const c = coupon ? COUPONS[coupon] : undefined;
  const discount = c && c.kind === "percent" ? round2((subtotal * c.value) / 100) : 0;
  const afterDiscount = round2(subtotal - discount);
  const freeShip = subtotal === 0 || afterDiscount >= FREE_SHIPPING_FROM || c?.kind === "freeship";
  const shipping = freeShip ? 0 : SHIPPING_FEE;
  return { subtotal: round2(subtotal), discount, shipping, total: round2(afterDiscount + shipping) };
}

export type Errors = Record<string, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^0\d{9}$/;

export function validateRegister(v: { username?: string; name?: string; email?: string; password?: string; confirm?: string }): Errors {
  const e: Errors = {};
  const u = (v.username ?? "").trim();
  if (!u) e.username = "Username is required";
  else if (!/^[a-zA-Z0-9]{3,20}$/.test(u)) e.username = "Username must be 3-20 letters or digits";
  if (!(v.name ?? "").trim()) e.name = "Full name is required";
  if (!(v.email ?? "").trim()) e.email = "Email is required";
  else if (!EMAIL.test(v.email!.trim())) e.email = "Enter a valid email address";
  const p = v.password ?? "";
  if (!p) e.password = "Password is required";
  else if (p.length < PASSWORD_MIN) e.password = `Password must be at least ${PASSWORD_MIN} characters`;
  else if (!/[a-zA-Z]/.test(p) || !/\d/.test(p)) e.password = "Password must contain a letter and a digit";
  if (!e.password && v.confirm !== p) e.confirm = "Passwords do not match";
  return e;
}

export function validateShipping(v: { fullName?: string; phone?: string; address?: string; city?: string }): Errors {
  const e: Errors = {};
  if (!(v.fullName ?? "").trim()) e.fullName = "Full name is required";
  const phone = (v.phone ?? "").trim();
  if (!phone) e.phone = "Phone number is required";
  else if (!PHONE.test(phone)) e.phone = "Phone must be 10 digits and start with 0";
  const address = (v.address ?? "").trim();
  if (!address) e.address = "Address is required";
  else if (address.length < 10) e.address = "Address must be at least 10 characters";
  if (!(v.city ?? "").trim()) e.city = "City is required";
  return e;
}

export function validateProfile(v: { name?: string; email?: string; phone?: string }): Errors {
  const e: Errors = {};
  if (!(v.name ?? "").trim()) e.name = "Full name is required";
  if (!(v.email ?? "").trim()) e.email = "Email is required";
  else if (!EMAIL.test(v.email!.trim())) e.email = "Enter a valid email address";
  const phone = (v.phone ?? "").trim();
  if (phone && !PHONE.test(phone)) e.phone = "Phone must be 10 digits and start with 0";
  return e;
}

export function validateProduct(v: { name?: string; category?: string; price?: unknown; stock?: unknown }): Errors {
  const e: Errors = {};
  const name = (v.name ?? "").trim();
  if (!name) e.name = "Product name is required";
  else if (name.length < 3) e.name = "Product name must be at least 3 characters";
  if (!CATEGORIES.includes(v.category as Category)) e.category = "Choose a category";
  const price = Number(v.price);
  if (v.price === "" || v.price == null || Number.isNaN(price)) e.price = "Price is required";
  else if (price <= 0) e.price = "Price must be greater than 0";
  const stock = Number(v.stock);
  if (v.stock === "" || v.stock == null || Number.isNaN(stock)) e.stock = "Stock is required";
  else if (!Number.isInteger(stock) || stock < 0) e.stock = "Stock must be a whole number, 0 or more";
  return e;
}
