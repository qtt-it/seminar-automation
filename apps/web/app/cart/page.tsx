"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import { MAX_QTY_PER_LINE } from "@/lib/rules";
import type { Category } from "@/lib/rules";
import { formatPrice } from "@/lib/utils";
import { Guard } from "@/components/guard";
import { useSession } from "@/components/session";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Notice } from "@/components/ui/notice";
import { OrderSummary } from "@/components/order-summary";
import { ProductArt } from "@/components/product-art";

type Item = { productId: number; name: string; category: Category; price: number; stock: number; qty: number; lineTotal: number };
type CartData = { items: Item[]; count: number; coupon: string | null; subtotal: number; discount: number; shipping: number; total: number };

function Cart() {
  const { setCartCount } = useSession();
  const [cart, setCart] = useState<CartData | null>(null);
  const [code, setCode] = useState("");
  const [couponMsg, setCouponMsg] = useState<{ kind: "success" | "error"; text: string } | null>(null);
  const [error, setError] = useState("");

  const apply = (c: CartData) => {
    setCart(c);
    setCartCount(c.count);
  };
  useEffect(() => {
    api<CartData>("/api/cart").then(apply);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function run(call: Promise<CartData>) {
    setError("");
    try {
      apply(await call);
    } catch (err) {
      setError((err as ApiError).message);
    }
  }
  const setQty = (i: Item, qty: number) => run(api("/api/cart", { method: "PATCH", body: { productId: i.productId, qty } }));
  const remove = (i: Item) => run(api(`/api/cart?productId=${i.productId}`, { method: "DELETE" }));

  async function applyCoupon(e: React.FormEvent) {
    e.preventDefault();
    try {
      const c = await api<CartData>("/api/cart/coupon", { method: "POST", body: { code } });
      apply(c);
      setCouponMsg({ kind: "success", text: `Coupon ${c.coupon} applied` });
      setCode("");
    } catch (err) {
      setCouponMsg({ kind: "error", text: (err as ApiError).message });
    }
  }
  async function removeCoupon() {
    apply(await api<CartData>("/api/cart/coupon", { method: "DELETE" }));
    setCouponMsg(null);
  }

  if (!cart) return <div className="py-24 text-center text-sm text-muted">Loading…</div>;

  if (cart.items.length === 0) {
    return (
      <div data-testid="empty-cart" className="panel mx-auto max-w-md p-10 text-center">
        <ShoppingBag className="mx-auto h-10 w-10 text-muted" strokeWidth={1.25} />
        <h1 className="mt-4 text-2xl font-semibold">Your cart is empty</h1>
        <p className="mt-2 text-sm text-muted">Add something from the shop and it will show up here.</p>
        <Link href="/products" data-testid="continue-shopping" className={buttonVariants({ className: "mt-6" })}>
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 data-testid="cart-title" className="text-3xl font-semibold">Your cart</h1>
      <p className="mt-1 text-sm text-muted" data-testid="cart-count">{cart.count} {cart.count === 1 ? "item" : "items"}</p>
      {error && <Notice kind="error" data-testid="cart-error" className="mt-4">{error}</Notice>}

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        <ul className="panel divide-y divide-line">
          {cart.items.map((i) => {
            const max = Math.min(i.stock, MAX_QTY_PER_LINE);
            return (
              <li key={i.productId} data-testid="cart-item" data-product-id={i.productId} className="flex flex-wrap items-center gap-4 p-4">
                <ProductArt category={i.category} className="aspect-square w-16 shrink-0" iconClassName="h-7 w-7" />
                <div className="min-w-0 flex-1">
                  <Link href={`/products/${i.productId}`} data-testid="cart-item-name" className="font-semibold hover:underline">{i.name}</Link>
                  <p className="text-sm text-muted">{formatPrice(i.price)} each</p>
                </div>
                <div className="inline-flex items-center rounded-md border border-line">
                  <button data-testid="cart-qty-minus" aria-label="Decrease quantity" disabled={i.qty <= 1} onClick={() => setQty(i, i.qty - 1)} className="p-2.5 disabled:opacity-30">
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span data-testid="cart-item-qty" className="w-8 text-center text-sm font-semibold">{i.qty}</span>
                  <button data-testid="cart-qty-plus" aria-label="Increase quantity" disabled={i.qty >= max} onClick={() => setQty(i, i.qty + 1)} className="p-2.5 disabled:opacity-30">
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
                <span data-testid="cart-line-total" className="w-20 text-right font-bold">{formatPrice(i.lineTotal)}</span>
                <button data-testid="cart-remove" aria-label={`Remove ${i.name}`} onClick={() => remove(i)} className="rounded p-2 text-muted hover:bg-danger-soft hover:text-danger">
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            );
          })}
        </ul>

        <aside className="panel h-fit p-5">
          <h2 className="text-lg font-semibold">Summary</h2>
          <form onSubmit={applyCoupon} className="mt-4 flex gap-2">
            <Input data-testid="coupon-input" aria-label="Coupon code" placeholder="Coupon code" value={code} onChange={(e) => setCode(e.target.value)} />
            <Button data-testid="coupon-apply" type="submit" variant="outline">Apply</Button>
          </form>
          {cart.coupon && (
            <p data-testid="coupon-applied" className="mt-2 flex items-center justify-between rounded-md bg-brand-soft px-3 py-2 text-xs font-semibold text-brand-dark">
              {cart.coupon} applied
              <button data-testid="coupon-remove" onClick={removeCoupon} className="underline">Remove</button>
            </p>
          )}
          {couponMsg && (
            <p data-testid="coupon-message" role={couponMsg.kind === "error" ? "alert" : "status"} className={`mt-2 text-sm font-medium ${couponMsg.kind === "error" ? "text-danger" : "text-brand-dark"}`}>
              {couponMsg.text}
            </p>
          )}
          <div className="mt-5">
            <OrderSummary t={cart} showHint />
          </div>
          <Link href="/checkout" data-testid="checkout-btn" className={buttonVariants({ size: "lg", className: "mt-5 w-full" })}>
            Proceed to checkout
          </Link>
        </aside>
      </div>
    </div>
  );
}

export default function CartPage() {
  return (
    <Guard>
      <Cart />
    </Guard>
  );
}
