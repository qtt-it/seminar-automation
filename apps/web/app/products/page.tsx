"use client";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, Star } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import { CATEGORIES } from "@/lib/rules";
import type { Product } from "@/lib/store";
import { cn, formatPrice } from "@/lib/utils";
import { useSession } from "@/components/session";
import { Button } from "@/components/ui/button";
import { inputClass } from "@/components/ui/input";
import { Notice } from "@/components/ui/notice";
import { ProductArt } from "@/components/product-art";

function Catalogue() {
  const params = useSearchParams();
  const router = useRouter();
  const { user, setCartCount } = useSession();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [term, setTerm] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState(params.get("category") ?? "");
  const [sort, setSort] = useState(params.get("sort") ?? "featured");
  const [products, setProducts] = useState<Product[] | null>(null);
  const [notice, setNotice] = useState<{ kind: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    const sp = new URLSearchParams();
    if (term) sp.set("q", term);
    if (category) sp.set("category", category);
    if (sort !== "featured") sp.set("sort", sort);
    api<{ products: Product[] }>(`/api/products?${sp}`).then((d) => setProducts(d.products));
  }, [term, category, sort]);

  async function add(p: Product) {
    if (!user) return router.push("/login?next=/products");
    try {
      const cart = await api<{ count: number }>("/api/cart", { method: "POST", body: { productId: p.id } });
      setCartCount(cart.count);
      setNotice({ kind: "success", text: `${p.name} added to cart` });
    } catch (err) {
      setNotice({ kind: "error", text: (err as ApiError).message });
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Catalogue</p>
          <h1 data-testid="products-title" className="mt-1 text-3xl font-semibold">All products</h1>
        </div>
        <p data-testid="result-count" className="text-sm text-muted">
          {products ? `${products.length} ${products.length === 1 ? "product" : "products"}` : "Loading…"}
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center">
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            setTerm(q.trim());
          }}
          className="flex flex-1 gap-2"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted" />
            <input data-testid="search-input" aria-label="Search products" placeholder="Search products" value={q} onChange={(e) => setQ(e.target.value)} className={cn(inputClass, "pl-9")} />
          </div>
          <Button data-testid="search-btn" type="submit" variant="dark">Search</Button>
        </form>
        <select data-testid="sort-select" aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)} className={cn(inputClass, "lg:w-52")}>
          <option value="featured">Featured</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="rating">Top rated</option>
          <option value="name">Name A-Z</option>
        </select>
      </div>

      <div data-testid="category-filter" className="mt-4 flex flex-wrap gap-2">
        {["", ...CATEGORIES].map((c) => (
          <button
            key={c || "all"}
            data-testid={`category-${c || "All"}`}
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
            className={cn("rounded-full border px-3.5 py-1.5 text-sm font-medium", category === c ? "border-ink bg-ink text-white" : "border-line bg-surface text-ink-soft hover:border-ink")}
          >
            {c || "All"}
          </button>
        ))}
      </div>

      {notice && (
        <Notice kind={notice.kind} data-testid="catalogue-notice" className="mt-5">
          {notice.text}
        </Notice>
      )}

      {products && products.length === 0 ? (
        <div data-testid="empty-results" className="panel mt-8 p-10 text-center">
          <p className="text-lg font-semibold">No products match “{term}”</p>
          <p className="mt-1 text-sm text-muted">Check the spelling or try a broader keyword.</p>
          <Button
            data-testid="clear-search"
            variant="outline"
            className="mt-5"
            onClick={() => {
              setQ("");
              setTerm("");
              setCategory("");
            }}
          >
            Clear search
          </Button>
        </div>
      ) : (
        <div data-testid="product-grid" className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {(products ?? []).map((p) => (
            <article key={p.id} data-testid="product-card" data-product-id={p.id} className="panel flex flex-col p-3">
              <Link href={`/products/${p.id}`} data-testid="product-link" className="block">
                <ProductArt category={p.category} />
              </Link>
              <div className="mt-3 flex items-center justify-between text-xs text-muted">
                <span data-testid="product-category">{p.category}</span>
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-sun text-sun" /> {p.rating.toFixed(1)}
                </span>
              </div>
              <Link href={`/products/${p.id}`} data-testid="product-name" className="mt-1 font-semibold leading-snug hover:underline">
                {p.name}
              </Link>
              <div className="mt-auto flex items-center justify-between pt-4">
                <span data-testid="product-price" className="text-lg font-bold">{formatPrice(p.price)}</span>
                {p.stock === 0 ? (
                  <span data-testid="out-of-stock" className="rounded-full bg-ink/10 px-2.5 py-1 text-xs font-bold text-ink-soft">Out of stock</span>
                ) : (
                  <Button data-testid="add-to-cart" size="sm" onClick={() => add(p)}>Add to cart</Button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense>
      <Catalogue />
    </Suspense>
  );
}
