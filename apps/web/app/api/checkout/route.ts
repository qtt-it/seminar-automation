import { NextResponse } from "next/server";
import { clearCart } from "@/lib/store";

export async function POST(req: Request) {
  const { firstName, lastName, address } = await req.json().catch(() => ({}));
  if (!firstName || !lastName || !address) {
    return NextResponse.json({ message: "Missing shipping details" }, { status: 400 });
  }
  clearCart();
  return NextResponse.json({ orderId: "ORD-" + Date.now(), message: "Order placed successfully" });
}
