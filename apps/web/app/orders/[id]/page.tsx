"use client";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check, ChevronLeft } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import type { Order } from "@/lib/store";
import { cn, formatDate, formatPrice } from "@/lib/utils";
import { Guard } from "@/components/guard";
import { Button, buttonVariants } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { OrderSummary } from "@/components/order-summary";
import { StatusBadge } from "@/components/status-badge";

const STEPS = ["PENDING", "CONFIRMED", "SHIPPED", "DELIVERED"] as const;

function OrderDetail({ id }: { id: string }) {
  const placed = useSearchParams().get("placed");
  const [order, setOrder] = useState<Order | null>(null);
  const [missing, setMissing] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api<{ order: Order }>(`/api/orders/${id}`).then((d) => setOrder(d.order)).catch((e: ApiError) => setMissing(e.message));
  }, [id]);

  async function cancel() {
    setError("");
    try {
      setOrder((await api<{ order: Order }>(`/api/orders/${id}/cancel`, { method: "POST" })).order);
    } catch (err) {
      setError((err as ApiError).message);
    }
  }

  if (missing) {
    return (
      <div data-testid="order-missing" className="mx-auto max-w-md py-16 text-center">
        <h1 className="text-2xl font-semibold">{missing}</h1>
        <Link href="/orders" className={buttonVariants({ className: "mt-6" })}>Back to your orders</Link>
      </div>
    );
  }
  if (!order) return <div className="py-24 text-center text-sm text-muted">Loading…</div>;
  const reached = STEPS.indexOf(order.status as (typeof STEPS)[number]);

  return (
    <div>
      <Link href="/orders" className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-ink">
        <ChevronLeft className="h-4 w-4" /> Your orders
      </Link>
      {placed && order.status === "PENDING" && (
        <Notice kind="success" data-testid="order-success" className="mt-4 flex items-center gap-2 text-base">
          <Check className="h-5 w-5" /> Thank you! Your order has been placed.
        </Notice>
      )}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold">Order <span data-testid="order-id">{order.id}</span></h1>
          <p className="mt-1 text-sm text-muted">Placed {formatDate(order.createdAt)} · {order.payment === "COD" ? "Cash on delivery" : "Card"}</p>
        </div>
        <StatusBadge status={order.status} data-testid="order-status" />
      </div>

      {order.status !== "CANCELLED" && (
        <ol data-testid="order-progress" className="panel mt-6 grid grid-cols-4 p-4 text-center text-xs font-semibold sm:text-sm">
          {STEPS.map((s, i) => (
            <li key={s} data-reached={i <= reached} className={cn("border-t-4 pt-3", i <= reached ? "border-brand text-brand-dark" : "border-line text-muted")}>
              {s}
            </li>
          ))}
        </ol>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="panel overflow-x-auto">
          <table data-testid="order-items" className="table-base">
            <thead><tr><th>Product</th><th>Price</th><th>Qty</th><th className="text-right">Total</th></tr></thead>
            <tbody>
              {order.items.map((i) => (
                <tr key={i.productId} data-testid="order-item">
                  <td className="font-semibold">{i.name}</td>
                  <td>{formatPrice(i.price)}</td>
                  <td>{i.qty}</td>
                  <td className="text-right font-semibold">{formatPrice(i.price * i.qty)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <aside className="space-y-6">
          <div className="panel p-5">
            <OrderSummary t={order} />
          </div>
          <div className="panel p-5 text-sm" data-testid="order-shipping">
            <h2 className="text-base font-semibold">Ship to</h2>
            <p className="mt-2 font-medium">{order.shippingInfo.fullName}</p>
            <p className="text-muted">{order.shippingInfo.phone}</p>
            <p className="text-muted">{order.shippingInfo.address}, {order.shippingInfo.city}</p>
          </div>
          {order.status === "PENDING" ? (
            <Button data-testid="cancel-order" variant="danger" className="w-full" onClick={cancel}>Cancel order</Button>
          ) : (
            order.status !== "CANCELLED" && <p data-testid="cancel-unavailable" className="text-center text-xs text-muted">This order can no longer be cancelled.</p>
          )}
          {error && <Notice kind="error" data-testid="order-error">{error}</Notice>}
        </aside>
      </div>
    </div>
  );
}

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  return (
    <Guard>
      <Suspense>
        <OrderDetail id={params.id} />
      </Suspense>
    </Guard>
  );
}
