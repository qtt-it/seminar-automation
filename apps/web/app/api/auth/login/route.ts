import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { db, publicUser } from "@/lib/store";
import { MAX_FAILED_LOGINS } from "@/lib/rules";
import { SESSION_COOKIE, body, fail } from "@/lib/server";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const { username = "", password = "" } = await body<{ username?: string; password?: string }>(req);
  const errors: Record<string, string> = {};
  if (!username.trim()) errors.username = "Username is required";
  if (!password) errors.password = "Password is required";
  if (Object.keys(errors).length) return fail(400, "Please fill in all fields", errors);

  const d = db();
  const user = d.users.find((u) => u.username === username.trim());
  if (user?.locked) return fail(423, "This account has been locked. Contact support.");
  if (!user || user.password !== password) {
    if (user) {
      d.failedLogins[user.username] = (d.failedLogins[user.username] ?? 0) + 1;
      if (d.failedLogins[user.username] >= MAX_FAILED_LOGINS) {
        user.locked = true;
        return fail(423, "Too many failed attempts. This account has been locked.");
      }
    }
    return fail(401, "Invalid username or password");
  }
  d.failedLogins[user.username] = 0;
  const token = randomUUID();
  d.sessions[token] = user.username;
  const res = NextResponse.json({ user: publicUser(user) });
  res.cookies.set(SESSION_COOKIE, token, { httpOnly: true, sameSite: "lax", path: "/" });
  return res;
}
