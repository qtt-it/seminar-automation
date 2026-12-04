import { NextResponse } from "next/server";
import { db } from "@/lib/store";
import { currentUser, forbidden, unauthorized } from "@/lib/server";
export const dynamic = "force-dynamic";

export async function GET() {
  const user = currentUser();
  if (!user) return unauthorized();
  if (user.role !== "admin") return forbidden();
  return NextResponse.json({ orders: [...db().orders].sort((a, b) => b.id.localeCompare(a.id)) });
}
