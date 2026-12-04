import { cn } from "@/lib/utils";

const tone = {
  error: "border-danger/30 bg-danger-soft text-danger",
  success: "border-brand/30 bg-brand-soft text-brand-dark",
  info: "border-line bg-surface text-ink-soft",
};

export function Notice({ kind = "info", className, ...props }: React.HTMLAttributes<HTMLDivElement> & { kind?: keyof typeof tone }) {
  return <div role={kind === "error" ? "alert" : "status"} className={cn("rounded-md border px-3 py-2.5 text-sm font-medium", tone[kind], className)} {...props} />;
}
