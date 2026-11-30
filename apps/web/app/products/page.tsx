"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCart } from "@/components/cart-provider";
import { formatPrice } from "@/lib/utils";

type Product = { id: number; name: string; price: number };

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const { setCount, refresh } = useCart();

  useEffect(() => {
    fetch("/api/products").then((r) => r.json()).then(setProducts);
    refresh();
  }, [refresh]);

  async function add(id: number) {
    const res = await fetch("/api/cart", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ productId: id }),
    });
    const data = await res.json();
    setCount(data.count);
  }

  return (
    <div>
      <h1 data-testid="products-title" className="mb-6 text-2xl font-bold">
        Products
      </h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <Card key={p.id} data-testid="product-card">
            <CardContent className="space-y-2 pt-4">
              <div className="font-medium">{p.name}</div>
              <div className="font-semibold text-indigo-600">{formatPrice(p.price)}</div>
              <Button data-testid="add-to-cart" size="sm" className="w-full" onClick={() => add(p.id)}>
                Add to cart
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
