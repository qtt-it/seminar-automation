"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCart } from "@/components/cart-provider";

export default function CheckoutPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [done, setDone] = useState("");
  const { setCount } = useCart();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ firstName, lastName, address }),
    });
    const data = await res.json();
    if (res.ok) {
      setCount(0);
      setDone(data.message);
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Shipping details</CardTitle>
        </CardHeader>
        <CardContent>
          {done ? (
            <p data-testid="order-success" className="text-lg font-semibold text-green-600">
              {done}
            </p>
          ) : (
            <form onSubmit={onSubmit} className="space-y-3">
              <Input data-testid="first-name" placeholder="First name" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
              <Input data-testid="last-name" placeholder="Last name" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
              <Input data-testid="address" placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} required />
              <Button data-testid="place-order" type="submit" className="w-full">
                Place order
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
