"use client";
import { useEffect, useState } from "react";
import { api, ApiError } from "@/lib/api";
import { NEXT_STATUS, type OrderStatus } from "@/lib/rules";
import type { Order } from "@/lib/store";
import { formatDate, formatPrice } from "@/lib/utils";
import { AdminTabs } from "@/components/admin-tabs";
import { Guard } from "@/components/guard";
import { Button } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { StatusBadge } from "@/components/status-badge";

const ACTION: Partial<Record<OrderStatus, string>> = { CONFIRMED: "Confirm", SHIPPED: "Mark shipped", DELIVERED: "Mark delivered", CANCELLED: "Cancel" };

function Orders() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState("");
  const load = () => api<{ orders: Order[] }>("/api/admin/orders").then((d) => setOrders(d.orders));
  useEffect(() => {
    load();
  }, []);

  async function move(o: Order, status: OrderStatus) {
    setError("");
    try {
      await api(`/api/admin/orders/${o.id}`, { method: "PATCH", body: { status } });
      await load();
    } catch (err) {
      setError((err as ApiError).message);
    }
  }

  return (
    <div>
      <AdminTabs />
      <h1 data-testid="admin-orders-title" className="text-3xl font-semibold">Orders</h1>
      {error && <Notice kind="error" data-testid="admin-orders-error" className="mt-4">{error}</Notice>}
      {orders && orders.length === 0 ? (
        <div data-testid="admin-no-orders" className="panel mt-6 p-10 text-center text-sm text-muted">No orders have been placed yet.</div>
      ) : (
        <div className="panel mt-6 overflow-x-auto">
          <table data-testid="admin-orders-table" className="table-base">
            <thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th><th className="text-right">Next step</th></tr></thead>
            <tbody>
              {(orders ?? []).map((o) => (
                <tr key={o.id} data-testid="admin-order-row" data-order-id={o.id}>
                  <td className="font-semibold">{o.id}</td>
                  <td>{o.username}</td>
                  <td className="text-muted">{formatDate(o.createdAt)}</td>
                  <td className="font-semibold">{formatPrice(o.total)}</td>
                  <td><StatusBadge status={o.status} data-testid="admin-order-status" /></td>
                  <td className="whitespace-nowrap text-right">
                    {NEXT_STATUS[o.status].length === 0 ? (
                      <span data-testid="no-actions" className="text-xs text-muted">No further action</span>
                    ) : (
                      <span className="inline-flex gap-2">
                        {NEXT_STATUS[o.status].map((s) => (
                          <Button key={s} data-testid={`to-${s}`} size="sm" variant={s === "CANCELLED" ? "danger" : "outline"} onClick={() => move(o, s)}>{ACTION[s]}</Button>
                        ))}
                      </span>
                    )}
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

export default function AdminOrdersPage() {
  return (
    <Guard admin>
      <Orders />
    </Guard>
  );
}
