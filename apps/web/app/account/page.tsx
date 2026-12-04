"use client";
import { useState } from "react";
import { api, ApiError } from "@/lib/api";
import { validateProfile } from "@/lib/rules";
import { Guard } from "@/components/guard";
import { useSession } from "@/components/session";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Notice } from "@/components/ui/notice";

function Account() {
  const { user, setUser } = useSession();
  const [v, setV] = useState({ name: user!.name, email: user!.email, phone: user!.phone });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setSaved(false);
    setV({ ...v, [k]: e.target.value });
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaved(false);
    const found = validateProfile(v);
    setErrors(found);
    if (Object.keys(found).length) return;
    try {
      const { user } = await api("/api/me", { method: "PATCH", body: v });
      setUser(user);
      setSaved(true);
    } catch (err) {
      setErrors((err as ApiError).errors ?? {});
    }
  }

  return (
    <div className="mx-auto max-w-xl">
      <p className="eyebrow">Account</p>
      <h1 data-testid="account-title" className="mt-1 text-3xl font-semibold">Your profile</h1>
      <div className="panel mt-6 p-6">
        <dl className="mb-6 grid grid-cols-2 gap-4 border-b border-line pb-6 text-sm">
          <div><dt className="text-muted">Username</dt><dd data-testid="account-username" className="font-semibold">{user!.username}</dd></div>
          <div><dt className="text-muted">Role</dt><dd data-testid="account-role" className="font-semibold capitalize">{user!.role}</dd></div>
        </dl>
        <form onSubmit={onSubmit} noValidate className="space-y-4">
          <Field label="Full name" name="name" value={v.name} onChange={set("name")} error={errors.name} />
          <Field label="Email" name="email" type="email" value={v.email} onChange={set("email")} error={errors.email} />
          <Field label="Phone" name="phone" inputMode="numeric" value={v.phone} onChange={set("phone")} error={errors.phone} hint="10 digits, starting with 0" />
          {saved && <Notice kind="success" data-testid="profile-saved">Profile updated.</Notice>}
          <Button data-testid="save-profile" type="submit">Save changes</Button>
        </form>
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Guard>
      <Account />
    </Guard>
  );
}
