import { NextResponse } from "next/server";
import { db, type Product } from "@/lib/store";
import { validateProduct, type Category } from "@/lib/rules";
import { body, currentUser, fail, forbidden, unauthorized } from "@/lib/server";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const user = currentUser();
  if (!user) return unauthorized();
  if (user.role !== "admin") return forbidden();
  const v = await body<{ name?: string; category?: string; price?: unknown; stock?: unknown; description?: string }>(req);
  const errors = validateProduct(v);
  if (Object.keys(errors).length) return fail(400, "Please correct the highlighted fields", errors);
  const d = db();
  const product: Product = {
    id: d.nextProductId++,
    name: v.name!.trim(),
    category: v.category as Category,
    price: Number(v.price),
    stock: Number(v.stock),
    rating: 0,
    description: (v.description ?? "").trim() || "No description yet.",
  };
  d.products.push(product);
  return NextResponse.json({ product }, { status: 201 });
}
