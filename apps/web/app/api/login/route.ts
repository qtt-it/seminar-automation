import { NextResponse } from "next/server";
import { credentials } from "@/lib/store";

export async function POST(req: Request) {
  const { username, password } = await req.json().catch(() => ({}));
  if (username === credentials.username && password === credentials.password) {
    return NextResponse.json({ token: "demo-token", user: { username } });
  }
  return NextResponse.json({ message: "Invalid username or password" }, { status: 401 });
}
