import { NextResponse } from "next/server";
import { db } from "@/lib/store";
import { NEXT_STATUS, type OrderStatus } from "@/lib/rules";
import { body, currentUser, fail, forbidden, unauthorized } from "@/lib/server";
export const dynamic = "force-dynamic";

// Move an order along the state machine defined in lib/rules.ts.
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const user = currentUser();
  if (!user) return unauthorized();
  if (user.role !== "admin") return forbidden();
  const d = db();
  const order = d.orders.find((o) => o.id === params.id);
  if (!order) return fail(404, "Order not found");
  const status = (await body<{ status?: OrderStatus }>(req)).status as OrderStatus;
  if (!NEXT_STATUS[order.status].includes(status)) {
    return fail(409, `An order cannot go from ${order.status} to ${status ?? "nothing"}`);
  }
  if (status === "CANCELLED") {
    for (const item of order.items) {
      const p = d.products.find((x) => x.id === item.productId);
      if (p) p.stock += item.qty;
    }
  }
  order.status = status;
  return NextResponse.json({ order });
}
