"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/admin", label: "Overview", id: "admin-tab-overview" },
  { href: "/admin/products", label: "Products", id: "admin-tab-products" },
  { href: "/admin/orders", label: "Orders", id: "admin-tab-orders" },
];

export function AdminTabs() {
  const pathname = usePathname();
  return (
    <div className="mb-6">
      <p className="eyebrow">Back office</p>
      <nav aria-label="Admin" className="mt-2 flex gap-1 border-b border-line">
        {tabs.map((t) => (
          <Link key={t.href} href={t.href} data-testid={t.id} className={cn("-mb-px border-b-2 px-4 py-2.5 text-sm font-semibold", pathname === t.href ? "border-brand text-brand-dark" : "border-transparent text-muted hover:text-ink")}>
            {t.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
