"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { PASSWORD_MIN, validateRegister } from "@/lib/rules";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";

export default function RegisterPage() {
  const [v, setV] = useState({ username: "", name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) => setV({ ...v, [k]: e.target.value });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validateRegister(v);
    setErrors(found);
    if (Object.keys(found).length) return;
    setLoading(true);
    try {
      await api("/api/auth/register", { method: "POST", body: v });
      router.push("/login?registered=1");
    } catch (err) {
      setErrors((err as ApiError).errors ?? {});
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <div className="panel p-6 sm:p-8">
        <p className="eyebrow">New customer</p>
        <h1 data-testid="register-title" className="mt-1 text-2xl font-semibold">Create an account</h1>
        <form onSubmit={onSubmit} noValidate className="mt-5 space-y-4">
          <Field label="Username" name="username" value={v.username} onChange={set("username")} error={errors.username} hint="3-20 letters or digits" />
          <Field label="Full name" name="name" value={v.name} onChange={set("name")} error={errors.name} />
          <Field label="Email" name="email" type="email" value={v.email} onChange={set("email")} error={errors.email} />
          <Field label="Password" name="password" type="password" value={v.password} onChange={set("password")} error={errors.password} hint={`At least ${PASSWORD_MIN} characters, with a letter and a digit`} />
          <Field label="Confirm password" name="confirm" type="password" value={v.confirm} onChange={set("confirm")} error={errors.confirm} />
          <Button data-testid="register-btn" type="submit" className="w-full" disabled={loading}>
            {loading ? "Creating…" : "Create account"}
          </Button>
        </form>
        <p className="mt-5 text-center text-sm text-muted">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-brand hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
