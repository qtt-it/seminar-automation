import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div data-testid="not-found" className="mx-auto max-w-md py-16 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-2 text-4xl font-semibold">Page not found</h1>
      <p className="mt-3 text-muted">The page you are looking for has moved or never existed.</p>
      <Link href="/products" data-testid="back-to-shop" className={buttonVariants({ className: "mt-8" })}>
        Back to the shop
      </Link>
    </div>
  );
}
