import { NextResponse } from "next/server";
import { publicUser } from "@/lib/store";
import { validateProfile } from "@/lib/rules";
import { body, currentUser, fail, unauthorized } from "@/lib/server";
export const dynamic = "force-dynamic";

export async function GET() {
  const user = currentUser();
  return NextResponse.json({ user: user ? publicUser(user) : null });
}

export async function PATCH(req: Request) {
  const user = currentUser();
  if (!user) return unauthorized();
  const v = await body<{ name?: string; email?: string; phone?: string }>(req);
  const errors = validateProfile(v);
  if (Object.keys(errors).length) return fail(400, "Please correct the highlighted fields", errors);
  user.name = v.name!.trim();
  user.email = v.email!.trim();
  user.phone = (v.phone ?? "").trim();
  return NextResponse.json({ user: publicUser(user) });
}
