"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { validateShipping } from "@/lib/rules";
import { cn, formatPrice } from "@/lib/utils";
import { Guard } from "@/components/guard";
import { useSession } from "@/components/session";
import { Button, buttonVariants } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Notice } from "@/components/ui/notice";
import { OrderSummary } from "@/components/order-summary";

type CartData = { items: { productId: number; name: string; qty: number; lineTotal: number }[]; count: number; coupon: string | null; subtotal: number; discount: number; shipping: number; total: number };

function Checkout() {
  const { user, setCartCount } = useSession();
  const router = useRouter();
  const [cart, setCart] = useState<CartData | null>(null);
  const [v, setV] = useState({ fullName: user?.name ?? "", phone: user?.phone ?? "", address: "", city: "", note: "" });
  const [payment, setPayment] = useState<"COD" | "CARD">("COD");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) => setV({ ...v, [k]: e.target.value });

  useEffect(() => {
    api<CartData>("/api/cart").then(setCart);
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const found = validateShipping(v);
    setErrors(found);
    if (Object.keys(found).length) return;
    setLoading(true);
    try {
      const { order } = await api("/api/orders", { method: "POST", body: { ...v, payment } });
      setCartCount(0);
      router.push(`/orders/${order.id}?placed=1`);
    } catch (err) {
      const e = err as ApiError;
      setErrors(e.errors ?? {});
      if (!Object.keys(e.errors ?? {}).length) setError(e.message);
      setLoading(false);
    }
  }

  if (!cart) return <div className="py-24 text-center text-sm text-muted">Loading…</div>;
  if (cart.items.length === 0) {
    return (
      <div data-testid="checkout-empty" className="panel mx-auto max-w-md p-10 text-center">
        <h1 className="text-2xl font-semibold">Nothing to check out</h1>
        <p className="mt-2 text-sm text-muted">Your cart is empty. Add a product before checking out.</p>
        <Link href="/products" className={buttonVariants({ className: "mt-6" })}>Go to the shop</Link>
      </div>
    );
  }

  return (
    <div>
      <h1 data-testid="checkout-title" className="text-3xl font-semibold">Checkout</h1>
      <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <section className="panel p-5">
            <h2 className="text-lg font-semibold">Shipping details</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Full name" name="fullName" value={v.fullName} onChange={set("fullName")} error={errors.fullName} />
              <Field label="Phone" name="phone" inputMode="numeric" value={v.phone} onChange={set("phone")} error={errors.phone} hint="10 digits, starting with 0" />
              <div className="sm:col-span-2">
                <Field label="Address" name="address" value={v.address} onChange={set("address")} error={errors.address} />
              </div>
              <Field label="City" name="city" value={v.city} onChange={set("city")} error={errors.city} />
              <Field label="Delivery note (optional)" name="note" value={v.note} onChange={set("note")} />
            </div>
          </section>

          <section className="panel p-5">
            <h2 className="text-lg font-semibold">Payment method</h2>
            <div role="radiogroup" aria-label="Payment method" className="mt-4 grid gap-3 sm:grid-cols-2">
              {([["COD", "Cash on delivery", "Pay the courier when it arrives"], ["CARD", "Card", "Charged when the order is confirmed"]] as const).map(([value, title, text]) => (
                <label key={value} data-testid={`payment-${value}`} className={cn("flex cursor-pointer items-start gap-3 rounded-md border p-4", payment === value ? "border-brand bg-brand-soft" : "border-line bg-surface")}>
                  <input type="radio" name="payment" value={value} checked={payment === value} onChange={() => setPayment(value)} className="mt-1 accent-[#0f6b5c]" />
                  <span>
                    <span className="block font-semibold">{title}</span>
                    <span className="block text-sm text-muted">{text}</span>
                  </span>
                </label>
              ))}
            </div>
          </section>
        </div>

        <aside className="panel h-fit p-5">
          <h2 className="text-lg font-semibold">Order summary</h2>
          <ul data-testid="checkout-items" className="mt-4 space-y-2 border-b border-line pb-4 text-sm">
            {cart.items.map((i) => (
              <li key={i.productId} className="flex justify-between gap-3">
                <span className="text-ink-soft">{i.qty} × {i.name}</span>
                <span className="font-medium">{formatPrice(i.lineTotal)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <OrderSummary t={cart} />
          </div>
          {error && <Notice kind="error" data-testid="checkout-error" className="mt-4">{error}</Notice>}
          <Button data-testid="place-order" type="submit" size="lg" className="mt-5 w-full" disabled={loading}>
            {loading ? "Placing order…" : "Place order"}
          </Button>
        </aside>
      </form>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Guard>
      <Checkout />
    </Guard>
  );
}
