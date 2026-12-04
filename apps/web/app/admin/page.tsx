"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { AdminTabs } from "@/components/admin-tabs";
import { Guard } from "@/components/guard";

type Stats = { products: number; outOfStock: number; lowStock: number; orders: number; pending: number; revenue: number; customers: number };

function Overview() {
  const [s, setS] = useState<Stats | null>(null);
  useEffect(() => {
    api<Stats>("/api/admin/stats").then(setS);
  }, []);
  const tiles = s
    ? [
        { id: "stat-revenue", label: "Revenue", value: formatPrice(s.revenue), note: "Excludes cancelled orders" },
        { id: "stat-orders", label: "Orders", value: s.orders, note: `${s.pending} waiting for confirmation` },
        { id: "stat-products", label: "Products", value: s.products, note: `${s.outOfStock} out of stock · ${s.lowStock} low` },
        { id: "stat-customers", label: "Customers", value: s.customers, note: "Registered accounts" },
      ]
    : [];
  return (
    <div>
      <AdminTabs />
      <h1 data-testid="admin-title" className="text-3xl font-semibold">Store overview</h1>
      <div data-testid="admin-stats" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((t) => (
          <div key={t.id} className="panel p-5">
            <p className="text-sm text-muted">{t.label}</p>
            <p data-testid={t.id} className="mt-1 font-display text-3xl font-semibold">{t.value}</p>
            <p className="mt-2 text-xs text-muted">{t.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AdminPage() {
  return (
    <Guard admin>
      <Overview />
    </Guard>
  );
}
