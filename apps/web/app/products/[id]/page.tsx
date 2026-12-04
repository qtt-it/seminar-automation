"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, Minus, Plus, Star } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import { MAX_QTY_PER_LINE } from "@/lib/rules";
import type { Product } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { useSession } from "@/components/session";
import { Button, buttonVariants } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { ProductArt } from "@/components/product-art";

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { user, setCartCount } = useSession();
  const [data, setData] = useState<{ product: Product; related: Product[] } | null>(null);
  const [missing, setMissing] = useState(false);
  const [qty, setQty] = useState(1);
  const [notice, setNotice] = useState<{ kind: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    setQty(1);
    setNotice(null);
    api(`/api/products/${params.id}`).then(setData).catch(() => setMissing(true));
  }, [params.id]);

  if (missing) {
    return (
      <div data-testid="product-missing" className="mx-auto max-w-md py-16 text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-2 text-3xl font-semibold">Product not found</h1>
        <Link href="/products" className={buttonVariants({ className: "mt-6" })}>Back to the shop</Link>
      </div>
    );
  }
  if (!data) return <div className="py-24 text-center text-sm text-muted">Loading…</div>;

  const { product: p, related } = data;
  const max = Math.min(p.stock, MAX_QTY_PER_LINE);
  const soldOut = p.stock === 0;

  async function add() {
    if (!user) return router.push(`/login?next=/products/${p.id}`);
    try {
      const cart = await api<{ count: number }>("/api/cart", { method: "POST", body: { productId: p.id, qty } });
      setCartCount(cart.count);
      setNotice({ kind: "success", text: `Added ${qty} × ${p.name} to cart` });
    } catch (err) {
      setNotice({ kind: "error", text: (err as ApiError).message });
    }
  }

  return (
    <div>
      <Link href="/products" data-testid="back-link" className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-ink">
        <ChevronLeft className="h-4 w-4" /> All products
      </Link>
      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <ProductArt category={p.category} className="aspect-square md:aspect-[4/3]" iconClassName="h-28 w-28" />
        <div>
          <p className="eyebrow" data-testid="detail-category">{p.category}</p>
          <h1 data-testid="detail-name" className="mt-2 text-3xl font-semibold leading-tight">{p.name}</h1>
          <p className="mt-2 inline-flex items-center gap-1 text-sm text-muted">
            <Star className="h-4 w-4 fill-sun text-sun" /> {p.rating.toFixed(1)} rating
          </p>
          <p data-testid="detail-price" className="mt-5 text-3xl font-bold">{formatPrice(p.price)}</p>
          <p data-testid="detail-description" className="mt-4 text-ink-soft">{p.description}</p>

          <p data-testid="stock-status" className={`mt-5 text-sm font-semibold ${soldOut ? "text-danger" : p.stock <= 5 ? "text-sun" : "text-brand"}`}>
            {soldOut ? "Out of stock" : p.stock <= 5 ? `Only ${p.stock} left in stock` : "In stock"}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center rounded-md border border-line bg-surface">
              <button data-testid="qty-minus" aria-label="Decrease quantity" disabled={soldOut || qty <= 1} onClick={() => setQty((n) => n - 1)} className="p-3 disabled:opacity-30">
                <Minus className="h-4 w-4" />
              </button>
              <span data-testid="qty-value" aria-live="polite" className="w-10 text-center font-semibold">{soldOut ? 0 : qty}</span>
              <button data-testid="qty-plus" aria-label="Increase quantity" disabled={soldOut || qty >= max} onClick={() => setQty((n) => n + 1)} className="p-3 disabled:opacity-30">
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <Button data-testid="detail-add" size="lg" disabled={soldOut} onClick={add}>
              {soldOut ? "Unavailable" : "Add to cart"}
            </Button>
          </div>
          {!soldOut && <p className="mt-2 text-xs text-muted">Limit {max} per order.</p>}
          {notice && (
            <Notice kind={notice.kind} data-testid="detail-notice" className="mt-4">
              {notice.text}
            </Notice>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-xl font-semibold">More in {p.category}</h2>
          <div data-testid="related-products" className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3">
            {related.map((r) => (
              <Link key={r.id} href={`/products/${r.id}`} data-testid="related-card" className="panel p-3 hover:border-ink">
                <ProductArt category={r.category} />
                <p className="mt-3 text-sm font-semibold">{r.name}</p>
                <p className="text-sm text-muted">{formatPrice(r.price)}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
