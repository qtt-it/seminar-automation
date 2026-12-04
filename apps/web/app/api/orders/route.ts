import { NextResponse } from "next/server";
import { cartView, db, getCart, type Order } from "@/lib/store";
import { validateShipping } from "@/lib/rules";
import { body, currentUser, fail, unauthorized } from "@/lib/server";
export const dynamic = "force-dynamic";

export async function GET() {
  const user = currentUser();
  if (!user) return unauthorized();
  const orders = db().orders.filter((o) => o.username === user.username).sort((a, b) => b.id.localeCompare(a.id));
  return NextResponse.json({ orders });
}

// Checkout: turn the cart into an order and take the items out of stock.
export async function POST(req: Request) {
  const user = currentUser();
  if (!user) return unauthorized();
  const v = await body<{ fullName?: string; phone?: string; address?: string; city?: string; note?: string; payment?: string }>(req);
  const view = cartView(user.username);
  if (view.items.length === 0) return fail(400, "Your cart is empty");
  const errors = validateShipping(v);
  if (v.payment !== "COD" && v.payment !== "CARD") errors.payment = "Choose a payment method";
  if (Object.keys(errors).length) return fail(400, "Please correct the highlighted fields", errors);
  const d = db();
  for (const item of view.items) {
    if (item.qty > item.stock) return fail(409, `Only ${item.stock} left of ${item.name}`);
  }
  for (const item of view.items) d.products.find((p) => p.id === item.productId)!.stock -= item.qty;
  const order: Order = {
    id: `ORD-${d.nextOrderNo++}`,
    username: user.username,
    items: view.items.map(({ productId, name, price, qty }) => ({ productId, name, price, qty })),
    subtotal: view.subtotal,
    discount: view.discount,
    shipping: view.shipping,
    total: view.total,
    coupon: view.coupon,
    status: "PENDING",
    payment: v.payment as "COD" | "CARD",
    shippingInfo: { fullName: v.fullName!.trim(), phone: v.phone!.trim(), address: v.address!.trim(), city: v.city!.trim(), note: (v.note ?? "").trim() },
    createdAt: new Date().toISOString(),
  };
  d.orders.push(order);
  const cart = getCart(user.username);
  cart.lines = [];
  cart.coupon = null;
  return NextResponse.json({ order }, { status: 201 });
}
