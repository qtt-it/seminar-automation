import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { db } from "@/lib/store";
import { SESSION_COOKIE } from "@/lib/server";
export const dynamic = "force-dynamic";

export async function POST() {
  const token = cookies().get(SESSION_COOKIE)?.value;
  if (token) delete db().sessions[token];
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", { path: "/", maxAge: 0 });
  return res;
}
