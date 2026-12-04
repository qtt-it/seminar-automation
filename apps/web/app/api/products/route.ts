import { NextResponse } from "next/server";
import { db } from "@/lib/store";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const q = (sp.get("q") ?? "").trim().toLowerCase();
  const category = sp.get("category") ?? "";
  const sort = sp.get("sort") ?? "featured";
  let list = [...db().products];
  if (q) list = list.filter((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
  if (category) list = list.filter((p) => p.category === category);
  if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
  else if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
  else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  return NextResponse.json({ products: list, total: list.length });
}
