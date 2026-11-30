"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";

type CartData = {
  items: { productId: number; name: string; price: number; qty: number }[];
  count: number;
  total: number;
};

export default function CartPage() {
  const [cart, setCart] = useState<CartData>({ items: [], count: 0, total: 0 });
  const router = useRouter();

  useEffect(() => {
    fetch("/api/cart").then((r) => r.json()).then(setCart);
  }, []);

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold">Cart</h1>
      {cart.items.length === 0 ? (
        <p className="text-slate-500">Your cart is empty.</p>
      ) : (
        <Card>
          <CardContent className="divide-y divide-slate-100 pt-4">
            {cart.items.map((i) => (
              <div key={i.productId} className="flex items-center justify-between py-3">
                <span>
                  {i.name} <span className="text-slate-400">x{i.qty}</span>
                </span>
                <span className="font-medium">{formatPrice(i.price * i.qty)}</span>
              </div>
            ))}
            <div className="flex items-center justify-between pt-3 font-semibold">
              <span>Total</span>
              <span data-testid="cart-total">{formatPrice(cart.total)}</span>
            </div>
          </CardContent>
        </Card>
      )}
      <Button
        data-testid="checkout-btn"
        className="mt-4"
        disabled={cart.items.length === 0}
        onClick={() => router.push("/checkout")}
      >
        Checkout
      </Button>
    </div>
  );
}
