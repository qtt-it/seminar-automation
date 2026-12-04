"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Menu, ShoppingBag, X } from "lucide-react";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";
import { useSession } from "./session";
import { buttonVariants } from "./ui/button";

export function SiteHeader() {
  const { user, ready, cartCount, refresh } = useSession();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const links = [
    { href: "/products", label: "Shop", id: "nav-shop" },
    ...(user ? [{ href: "/orders", label: "Orders", id: "nav-orders" }, { href: "/account", label: "Account", id: "nav-account" }] : []),
    ...(user?.role === "admin" ? [{ href: "/admin", label: "Admin", id: "nav-admin" }] : []),
  ];

  async function logout() {
    await api("/api/auth/logout", { method: "POST" });
    await refresh();
    setOpen(false);
    router.push("/login");
  }

  const linkClass = (href: string) =>
    cn("rounded-md px-3 py-2 text-sm font-medium text-ink-soft hover:bg-ink/5 hover:text-ink", pathname.startsWith(href) && "bg-ink/5 text-ink");

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="container-page flex h-16 items-center gap-4">
        <Link href="/" data-testid="logo" className="font-display text-xl font-bold tracking-tight">
          Mini<span className="text-brand">Shop</span>
        </Link>

        <nav aria-label="Main" data-testid="main-nav" className="ml-4 hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} data-testid={l.id} className={linkClass(l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {ready && user && (
            <span data-testid="user-greeting" className="hidden text-sm text-muted sm:inline">
              Hi, <span className="font-semibold text-ink">{user.name}</span>
            </span>
          )}
          <Link href="/cart" data-testid="cart-link" aria-label={`Cart, ${cartCount} items`} className="relative rounded-md p-2 hover:bg-ink/5">
            <ShoppingBag className="h-5 w-5" strokeWidth={1.75} />
            <span data-testid="cart-badge" className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[11px] font-bold text-white">
              {cartCount}
            </span>
          </Link>
          {ready && !user && (
            <Link href="/login" data-testid="nav-login" className={buttonVariants({ size: "sm", variant: "dark", className: "hidden md:inline-flex" })}>
              Sign in
            </Link>
          )}
          {ready && user && (
            <button onClick={logout} data-testid="logout-btn" className={buttonVariants({ size: "sm", variant: "outline", className: "hidden md:inline-flex" })}>
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          )}
          <button onClick={() => setOpen((v) => !v)} data-testid="mobile-menu-btn" aria-expanded={open} aria-label="Menu" className="rounded-md p-2 hover:bg-ink/5 md:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" data-testid="mobile-menu" className="border-t border-line bg-paper px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} data-testid={`m-${l.id}`} className={linkClass(l.href)}>
                {l.label}
              </Link>
            ))}
            {user ? (
              <button onClick={logout} data-testid="m-logout-btn" className="rounded-md px-3 py-2 text-left text-sm font-medium text-ink-soft hover:bg-ink/5">
                Sign out
              </button>
            ) : (
              <Link href="/login" onClick={() => setOpen(false)} data-testid="m-nav-login" className={linkClass("/login")}>
                Sign in
              </Link>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
