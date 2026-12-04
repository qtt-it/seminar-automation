import Link from "next/link";
import { ArrowRight, PackageCheck, ShieldCheck, Truck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ProductArt } from "@/components/product-art";
import { CATEGORIES, FREE_SHIPPING_FROM } from "@/lib/rules";
import { db } from "@/lib/store";
import { formatPrice } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const products = db().products;
  const picks = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);
  return (
    <div className="space-y-14">
      <section className="grid items-center gap-8 md:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="eyebrow">Desk gear, carefully chosen</p>
          <h1 data-testid="home-title" className="mt-3 text-4xl font-semibold leading-[1.08] sm:text-5xl">
            Everything on your desk, working together.
          </h1>
          <p className="mt-4 max-w-md text-lg text-ink-soft">
            Audio, keyboards, displays and the small things in between. {products.length} products, in stock and ready to ship.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/products" data-testid="home-shop-btn" className={buttonVariants({ size: "lg" })}>
              Browse the shop <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/register" data-testid="home-register-btn" className={buttonVariants({ size: "lg", variant: "outline" })}>
              Create an account
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {CATEGORIES.map((c) => (
            <Link key={c} href={`/products?category=${c}`} data-testid={`home-category-${c}`} className="panel group p-3 transition-colors hover:border-ink">
              <ProductArt category={c} />
              <div className="mt-3 flex items-center justify-between">
                <span className="font-semibold">{c}</span>
                <span className="text-sm text-muted">{products.filter((p) => p.category === c).length} items</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-4 border-y border-line py-6 sm:grid-cols-3">
        {[
          { icon: Truck, title: `Free shipping from ${formatPrice(FREE_SHIPPING_FROM)}`, text: "A flat $5.00 below that." },
          { icon: PackageCheck, title: "Cancel while pending", text: "Changed your mind? Cancel before we confirm." },
          { icon: ShieldCheck, title: "Pay on delivery or by card", text: "Choose at checkout." },
        ].map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-start gap-3">
            <Icon className="mt-0.5 h-5 w-5 text-brand" strokeWidth={1.75} />
            <div>
              <p className="font-semibold">{title}</p>
              <p className="text-sm text-muted">{text}</p>
            </div>
          </div>
        ))}
      </section>

      <section>
        <div className="flex items-end justify-between">
          <div>
            <p className="eyebrow">Top rated</p>
            <h2 className="mt-1 text-2xl font-semibold">Customer favourites</h2>
          </div>
          <Link href="/products?sort=rating" className="text-sm font-semibold text-brand hover:underline">
            See all
          </Link>
        </div>
        <div data-testid="home-featured" className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
          {picks.map((p) => (
            <Link key={p.id} href={`/products/${p.id}`} className="panel p-3 transition-colors hover:border-ink">
              <ProductArt category={p.category} />
              <p className="mt-3 text-sm font-semibold leading-snug">{p.name}</p>
              <p className="mt-1 text-sm text-muted">{formatPrice(p.price)}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
