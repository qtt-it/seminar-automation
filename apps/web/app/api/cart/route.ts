import { NextResponse } from "next/server";
import { cartView, db, getCart, maxQty } from "@/lib/store";
import { body, currentUser, fail, unauthorized } from "@/lib/server";
export const dynamic = "force-dynamic";

export async function GET() {
  const user = currentUser();
  if (!user) return unauthorized();
  return NextResponse.json(cartView(user.username));
}

// Add a product (qty defaults to 1) on top of what the cart already holds.
export async function POST(req: Request) {
  const user = currentUser();
  if (!user) return unauthorized();
  const { productId, qty = 1 } = await body<{ productId?: number; qty?: number }>(req);
  const product = db().products.find((p) => p.id === Number(productId));
  if (!product) return fail(404, "Product not found");
  if (!Number.isInteger(qty) || qty < 1) return fail(400, "Quantity must be at least 1");
  if (product.stock === 0) return fail(409, "This product is out of stock");
  const cart = getCart(user.username);
  const line = cart.lines.find((l) => l.productId === product.id);
  const wanted = (line?.qty ?? 0) + qty;
  if (wanted > maxQty(product)) return fail(409, `You can buy at most ${maxQty(product)} of this item`);
  if (line) line.qty = wanted;
  else cart.lines.push({ productId: product.id, qty });
  return NextResponse.json(cartView(user.username));
}

// Set the quantity of a line to an exact value.
export async function PATCH(req: Request) {
  const user = currentUser();
  if (!user) return unauthorized();
  const { productId, qty } = await body<{ productId?: number; qty?: number }>(req);
  const cart = getCart(user.username);
  const line = cart.lines.find((l) => l.productId === Number(productId));
  const product = db().products.find((p) => p.id === Number(productId));
  if (!line || !product) return fail(404, "Item is not in the cart");
  if (!Number.isInteger(qty) || (qty as number) < 1) return fail(400, "Quantity must be at least 1");
  if ((qty as number) > maxQty(product)) return fail(409, `You can buy at most ${maxQty(product)} of this item`);
  line.qty = qty as number;
  return NextResponse.json(cartView(user.username));
}

export async function DELETE(req: Request) {
  const user = currentUser();
  if (!user) return unauthorized();
  const id = Number(new URL(req.url).searchParams.get("productId"));
  const cart = getCart(user.username);
  cart.lines = cart.lines.filter((l) => l.productId !== id);
  if (cart.lines.length === 0) cart.coupon = null;
  return NextResponse.json(cartView(user.username));
}
