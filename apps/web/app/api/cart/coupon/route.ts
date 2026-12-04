import { NextResponse } from "next/server";
import { cartView, getCart } from "@/lib/store";
import { COUPONS } from "@/lib/rules";
import { body, currentUser, fail, unauthorized } from "@/lib/server";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const user = currentUser();
  if (!user) return unauthorized();
  const code = String((await body<{ code?: string }>(req)).code ?? "").trim().toUpperCase();
  if (!code) return fail(400, "Enter a coupon code");
  const coupon = COUPONS[code];
  if (!coupon) return fail(404, "Invalid coupon code");
  if (coupon.expired) return fail(410, "This coupon has expired");
  getCart(user.username).coupon = code;
  return NextResponse.json(cartView(user.username));
}

export async function DELETE() {
  const user = currentUser();
  if (!user) return unauthorized();
  getCart(user.username).coupon = null;
  return NextResponse.json(cartView(user.username));
}
