import { NextResponse } from "next/server";
import { addToCart, cartSummary } from "@/lib/store";

export async function POST(req: Request) {
  const { productId } = await req.json().catch(() => ({}));
  const id = Number(productId);
  if (!id) return NextResponse.json({ message: "productId required" }, { status: 400 });
  const count = addToCart(id);
  return NextResponse.json({ count });
}

export async function GET() {
  return NextResponse.json(cartSummary());
}
