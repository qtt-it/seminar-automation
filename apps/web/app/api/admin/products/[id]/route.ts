import { NextResponse } from "next/server";
import { db } from "@/lib/store";
import { validateProduct, type Category } from "@/lib/rules";
import { body, currentUser, fail, forbidden, unauthorized } from "@/lib/server";
export const dynamic = "force-dynamic";

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const user = currentUser();
  if (!user) return unauthorized();
  if (user.role !== "admin") return forbidden();
  const product = db().products.find((p) => p.id === Number(params.id));
  if (!product) return fail(404, "Product not found");
  const v = await body<{ name?: string; category?: string; price?: unknown; stock?: unknown; description?: string }>(req);
  const errors = validateProduct(v);
  if (Object.keys(errors).length) return fail(400, "Please correct the highlighted fields", errors);
  product.name = v.name!.trim();
  product.category = v.category as Category;
  product.price = Number(v.price);
  product.stock = Number(v.stock);
  if (v.description !== undefined) product.description = v.description.trim() || product.description;
  return NextResponse.json({ product });
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const user = currentUser();
  if (!user) return unauthorized();
  if (user.role !== "admin") return forbidden();
  const d = db();
  const id = Number(params.id);
  if (!d.products.some((p) => p.id === id)) return fail(404, "Product not found");
  d.products = d.products.filter((p) => p.id !== id);
  for (const cart of Object.values(d.carts)) cart.lines = cart.lines.filter((l) => l.productId !== id);
  return NextResponse.json({ ok: true });
}
