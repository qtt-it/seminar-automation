import { NextResponse } from "next/server";
import { clearCart } from "@/lib/store";

// reset the cart between tests
export async function POST() {
  clearCart();
  return NextResponse.json({ count: 0 });
}
