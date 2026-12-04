import { FREE_SHIPPING_FROM } from "@/lib/rules";
import { formatPrice } from "@/lib/utils";

type Totals = { subtotal: number; discount: number; shipping: number; total: number; coupon?: string | null };

// The money block shared by cart, checkout and order detail.
export function OrderSummary({ t, showHint = false }: { t: Totals; showHint?: boolean }) {
  const remaining = FREE_SHIPPING_FROM - (t.subtotal - t.discount);
  return (
    <dl data-testid="order-summary" className="space-y-2 text-sm">
      <div className="flex justify-between">
        <dt className="text-muted">Subtotal</dt>
        <dd data-testid="summary-subtotal">{formatPrice(t.subtotal)}</dd>
      </div>
      {t.discount > 0 && (
        <div className="flex justify-between text-brand-dark">
          <dt>Discount{t.coupon ? ` (${t.coupon})` : ""}</dt>
          <dd data-testid="summary-discount">-{formatPrice(t.discount)}</dd>
        </div>
      )}
      <div className="flex justify-between">
        <dt className="text-muted">Shipping</dt>
        <dd data-testid="summary-shipping">{t.shipping === 0 ? "Free" : formatPrice(t.shipping)}</dd>
      </div>
      {showHint && t.shipping > 0 && remaining > 0 && (
        <p data-testid="free-shipping-hint" className="rounded-md bg-sun-soft px-3 py-2 text-xs font-medium text-sun">
          Add {formatPrice(remaining)} more for free shipping.
        </p>
      )}
      <div className="flex justify-between border-t border-line pt-3 text-base font-bold">
        <dt>Total</dt>
        <dd data-testid="summary-total">{formatPrice(t.total)}</dd>
      </div>
    </dl>
  );
}
