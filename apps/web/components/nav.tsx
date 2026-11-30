"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingCart } from "lucide-react";
import { useCart } from "./cart-provider";

export function Nav() {
  const { count } = useCart();
  const router = useRouter();
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/products" className="text-lg font-bold tracking-tight">
          Mini<span className="text-indigo-600">Shop</span>
        </Link>
        <button
          onClick={() => router.push("/cart")}
          className="relative rounded-lg p-2 hover:bg-slate-100"
          aria-label="Cart"
        >
          <ShoppingCart className="h-5 w-5" />
          <span
            data-testid="cart-badge"
            className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1 text-xs font-semibold text-white"
          >
            {count}
          </span>
        </button>
      </div>
    </header>
  );
}
