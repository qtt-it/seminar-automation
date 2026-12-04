import { NextResponse } from "next/server";
import { db } from "@/lib/store";
import { currentUser, fail, forbidden, unauthorized } from "@/lib/server";
export const dynamic = "force-dynamic";

// A customer may cancel only while the order is still PENDING.
export async function POST(_req: Request, { params }: { params: { id: string } }) {
  const user = currentUser();
  if (!user) return unauthorized();
  const d = db();
  const order = d.orders.find((o) => o.id === params.id);
  if (!order) return fail(404, "Order not found");
  if (order.username !== user.username) return forbidden();
  if (order.status !== "PENDING") return fail(409, `An order that is ${order.status} can no longer be cancelled`);
  order.status = "CANCELLED";
  for (const item of order.items) {
    const p = d.products.find((x) => x.id === item.productId);
    if (p) p.stock += item.qty;
  }
  return NextResponse.json({ order });
}
