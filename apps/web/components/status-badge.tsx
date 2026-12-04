import { cn } from "@/lib/utils";
import type { OrderStatus } from "@/lib/rules";

const tone: Record<OrderStatus, string> = {
  PENDING: "bg-sun-soft text-sun",
  CONFIRMED: "bg-brand-soft text-brand-dark",
  SHIPPED: "bg-ink/10 text-ink",
  DELIVERED: "bg-brand text-white",
  CANCELLED: "bg-danger-soft text-danger",
};

export function StatusBadge({ status, ...props }: { status: OrderStatus } & React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span {...props} className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold tracking-wide", tone[status])}>
      {status}
    </span>
  );
}
