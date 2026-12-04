import { NextResponse } from "next/server";
import { db } from "@/lib/store";
import { fail } from "@/lib/server";
export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const product = db().products.find((p) => p.id === Number(params.id));
  if (!product) return fail(404, "Product not found");
  const related = db().products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);
  return NextResponse.json({ product, related });
}
