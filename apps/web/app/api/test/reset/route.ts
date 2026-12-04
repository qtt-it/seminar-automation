import { NextResponse } from "next/server";
import { resetDb } from "@/lib/store";
import { fail } from "@/lib/server";
export const dynamic = "force-dynamic";

// Test hook: puts the store back to its seed data so each test case starts
// from the same state. Set DISABLE_TEST_API=1 to switch it off.
export async function POST() {
  if (process.env.DISABLE_TEST_API === "1") return fail(404, "Not found");
  resetDb();
  return NextResponse.json({ ok: true });
}
