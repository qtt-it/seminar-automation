"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import type { Order } from "@/lib/store";
import { formatDate, formatPrice } from "@/lib/utils";
import { Guard } from "@/components/guard";
import { buttonVariants } from "@/components/ui/button";
import { StatusBadge } from "@/components/status-badge";

function Orders() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  useEffect(() => {
    api<{ orders: Order[] }>("/api/orders").then((d) => setOrders(d.orders));
  }, []);
  if (!orders) return <div className="py-24 text-center text-sm text-muted">Loading…</div>;
  return (
    <div>
      <h1 data-testid="orders-title" className="text-3xl font-semibold">Your orders</h1>
      {orders.length === 0 ? (
        <div data-testid="no-orders" className="panel mt-6 p-10 text-center">
          <p className="text-lg font-semibold">No orders yet</p>
          <p className="mt-1 text-sm text-muted">When you place an order it will be listed here.</p>
          <Link href="/products" className={buttonVariants({ className: "mt-5" })}>Start shopping</Link>
        </div>
      ) : (
        <div className="panel mt-6 overflow-x-auto">
          <table data-testid="orders-table" className="table-base">
            <thead>
              <tr><th>Order</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th><th /></tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} data-testid="order-row" data-order-id={o.id}>
                  <td className="font-semibold" data-testid="order-row-id">{o.id}</td>
                  <td className="text-muted">{formatDate(o.createdAt)}</td>
                  <td>{o.items.reduce((s, i) => s + i.qty, 0)}</td>
                  <td className="font-semibold" data-testid="order-row-total">{formatPrice(o.total)}</td>
                  <td><StatusBadge status={o.status} data-testid="order-row-status" /></td>
                  <td className="text-right">
                    <Link href={`/orders/${o.id}`} data-testid="order-view" className="font-semibold text-brand hover:underline">View</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function OrdersPage() {
  return (
    <Guard>
      <Orders />
    </Guard>
  );
}
