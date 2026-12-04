import { Headphones, Keyboard, Monitor, Mouse } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Category } from "@/lib/rules";

// The shop has no photography, so each product gets a flat tile in its
// category colour. It keeps pages light and screenshots deterministic.
const art: Record<Category, { icon: typeof Mouse; className: string }> = {
  Audio: { icon: Headphones, className: "bg-[#e8e3f3] text-[#4a3b7c]" },
  Keyboards: { icon: Keyboard, className: "bg-[#e3f1ed] text-[#0a4f44]" },
  Displays: { icon: Monitor, className: "bg-[#e2ecf5] text-[#1f4b73]" },
  Accessories: { icon: Mouse, className: "bg-[#fbf3df] text-[#8a5a12]" },
};

export function ProductArt({ category, className, iconClassName }: { category: Category; className?: string; iconClassName?: string }) {
  const { icon: Icon, className: tone } = art[category] ?? art.Accessories;
  return (
    <div className={cn("flex aspect-[4/3] items-center justify-center rounded-md", tone, className)} aria-hidden>
      <Icon className={cn("h-12 w-12", iconClassName)} strokeWidth={1.25} />
    </div>
  );
}
