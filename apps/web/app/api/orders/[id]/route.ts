import { NextResponse } from "next/server";
import { db } from "@/lib/store";
import { currentUser, fail, forbidden, unauthorized } from "@/lib/server";
export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const user = currentUser();
  if (!user) return unauthorized();
  const order = db().orders.find((o) => o.id === params.id);
  if (!order) return fail(404, "Order not found");
  if (order.username !== user.username && user.role !== "admin") return forbidden();
  return NextResponse.json({ order });
}
