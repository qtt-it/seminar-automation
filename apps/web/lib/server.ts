// Helpers for route handlers: session lookup and consistent JSON errors.
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { db, type User } from "./store";

export const SESSION_COOKIE = "minishop_session";

export function currentUser(): User | null {
  const token = cookies().get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const username = db().sessions[token];
  return db().users.find((u) => u.username === username) ?? null;
}

export function fail(status: number, message: string, errors?: Record<string, string>) {
  return NextResponse.json({ message, ...(errors ? { errors } : {}) }, { status });
}

export const unauthorized = () => fail(401, "Please sign in to continue");
export const forbidden = () => fail(403, "You do not have permission to do this");

export async function body<T = Record<string, unknown>>(req: Request): Promise<T> {
  return (await req.json().catch(() => ({}))) as T;
}
