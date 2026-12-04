"use client";
import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import { useSession } from "./session";
import { buttonVariants } from "./ui/button";

// Wraps pages that need a signed-in user. Visitors are sent to /login and
// brought back afterwards; signed-in customers on an admin page see a 403.
export function Guard({ children, admin = false }: { children: ReactNode; admin?: boolean }) {
  const { user, ready } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (ready && !user) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
  }, [ready, user, router, pathname]);

  if (!ready || !user) {
    return <div data-testid="page-loading" className="py-24 text-center text-sm text-muted">Loading…</div>;
  }
  if (admin && user.role !== "admin") {
    return (
      <div data-testid="access-denied" className="panel mx-auto max-w-md p-8 text-center">
        <ShieldAlert className="mx-auto h-10 w-10 text-danger" strokeWidth={1.5} />
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-danger">Error 403</p>
        <h1 className="mt-1 text-2xl font-semibold">Access denied</h1>
        <p className="mt-2 text-sm text-muted">This area is for store administrators only.</p>
        <Link href="/products" className={buttonVariants({ variant: "outline", className: "mt-6" })}>
          Back to the shop
        </Link>
      </div>
    );
  }
  return <>{children}</>;
}
