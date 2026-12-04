import { NextResponse } from "next/server";
import { db, publicUser, type User } from "@/lib/store";
import { validateRegister } from "@/lib/rules";
import { body, fail } from "@/lib/server";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const v = await body<{ username?: string; name?: string; email?: string; password?: string; confirm?: string }>(req);
  const errors = validateRegister(v);
  if (Object.keys(errors).length) return fail(400, "Please correct the highlighted fields", errors);
  const d = db();
  const username = v.username!.trim();
  if (d.users.some((u) => u.username.toLowerCase() === username.toLowerCase())) {
    return fail(409, "Please correct the highlighted fields", { username: "This username is already taken" });
  }
  const user: User = { username, password: v.password!, name: v.name!.trim(), email: v.email!.trim(), phone: "", role: "customer", locked: false };
  d.users.push(user);
  return NextResponse.json({ user: publicUser(user) }, { status: 201 });
}
