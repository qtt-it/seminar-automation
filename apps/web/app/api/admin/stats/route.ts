import { NextResponse } from "next/server";
import { db } from "@/lib/store";
import { round2 } from "@/lib/rules";
import { currentUser, forbidden, unauthorized } from "@/lib/server";
export const dynamic = "force-dynamic";

export async function GET() {
  const user = currentUser();
  if (!user) return unauthorized();
  if (user.role !== "admin") return forbidden();
  const d = db();
  const live = d.orders.filter((o) => o.status !== "CANCELLED");
  return NextResponse.json({
    products: d.products.length,
    outOfStock: d.products.filter((p) => p.stock === 0).length,
    lowStock: d.products.filter((p) => p.stock > 0 && p.stock <= 5).length,
    orders: d.orders.length,
    pending: d.orders.filter((o) => o.status === "PENDING").length,
    revenue: round2(live.reduce((s, o) => s + o.total, 0)),
    customers: d.users.filter((u) => u.role === "customer").length,
  });
}
