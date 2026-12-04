"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import { useSession } from "@/components/session";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Notice } from "@/components/ui/notice";

function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const params = useSearchParams();
  const { refresh } = useSession();
  const next = params.get("next");
  const registered = params.get("registered");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setErrors({});
    setLoading(true);
    try {
      const { user } = await api("/api/auth/login", { method: "POST", body: { username, password } });
      await refresh();
      router.push(next && next.startsWith("/") ? next : user.role === "admin" ? "/admin" : "/products");
    } catch (err) {
      const e = err as ApiError;
      if (Object.keys(e.errors ?? {}).length) setErrors(e.errors);
      else setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2 md:items-center">
      <div className="hidden md:block">
        <p className="eyebrow">Welcome back</p>
        <h2 className="mt-2 text-3xl font-semibold leading-tight">Sign in to see your cart and track your orders.</h2>
        <dl className="mt-6 space-y-2 text-sm text-muted" data-testid="demo-accounts">
          <div className="flex gap-2"><dt className="w-20 font-semibold text-ink">Customer</dt><dd>demo / demo123</dd></div>
          <div className="flex gap-2"><dt className="w-20 font-semibold text-ink">Admin</dt><dd>admin / admin123</dd></div>
          <div className="flex gap-2"><dt className="w-20 font-semibold text-ink">Locked</dt><dd>locked / locked123</dd></div>
        </dl>
      </div>
      <div className="panel p-6 sm:p-8">
        <h1 data-testid="login-title" className="text-2xl font-semibold">Sign in</h1>
        {registered && (
          <Notice kind="success" data-testid="register-success" className="mt-4">
            Account created. You can sign in now.
          </Notice>
        )}
        {next && !registered && (
          <Notice data-testid="login-required" className="mt-4">
            Please sign in to continue.
          </Notice>
        )}
        <form onSubmit={onSubmit} noValidate className="mt-5 space-y-4">
          <Field label="Username" name="username" autoComplete="username" value={username} onChange={(e) => setUsername(e.target.value)} error={errors.username} />
          <div className="relative">
            <Field label="Password" name="password" type={show ? "text" : "password"} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} />
            <button type="button" data-testid="toggle-password" onClick={() => setShow((v) => !v)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-2 top-[30px] rounded p-1.5 text-muted hover:text-ink">
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {error && <Notice kind="error" data-testid="login-error">{error}</Notice>}
          <Button data-testid="login-btn" type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing in…" : "Sign in"}
          </Button>
        </form>
        <p className="mt-5 text-center text-sm text-muted">
          New here?{" "}
          <Link href="/register" data-testid="go-register" className="font-semibold text-brand hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
