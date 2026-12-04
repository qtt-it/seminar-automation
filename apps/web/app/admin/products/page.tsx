"use client";
import { useEffect, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import { CATEGORIES, validateProduct } from "@/lib/rules";
import type { Product } from "@/lib/store";
import { cn, formatPrice } from "@/lib/utils";
import { AdminTabs } from "@/components/admin-tabs";
import { Guard } from "@/components/guard";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { inputClass } from "@/components/ui/input";
import { Notice } from "@/components/ui/notice";

type Form = { id: number | null; name: string; category: string; price: string; stock: string; description: string };
const blank: Form = { id: null, name: "", category: "", price: "", stock: "", description: "" };

function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState<Form | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");
  const [confirmId, setConfirmId] = useState<number | null>(null);

  const load = () => api<{ products: Product[] }>("/api/products").then((d) => setProducts(d.products));
  useEffect(() => {
    load();
  }, []);

  const open = (p?: Product) => {
    setErrors({});
    setNotice("");
    setForm(p ? { id: p.id, name: p.name, category: p.category, price: String(p.price), stock: String(p.stock), description: p.description } : blank);
  };
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm({ ...form!, [k]: e.target.value });

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const f = form!;
    const found = validateProduct(f);
    setErrors(found);
    if (Object.keys(found).length) return;
    try {
      if (f.id) await api(`/api/admin/products/${f.id}`, { method: "PATCH", body: f });
      else await api("/api/admin/products", { method: "POST", body: f });
      setNotice(f.id ? `${f.name} updated` : `${f.name} created`);
      setForm(null);
      await load();
    } catch (err) {
      setErrors((err as ApiError).errors ?? {});
    }
  }

  async function remove(id: number) {
    const p = products.find((x) => x.id === id);
    await api(`/api/admin/products/${id}`, { method: "DELETE" });
    setConfirmId(null);
    setNotice(`${p?.name} deleted`);
    await load();
  }

  return (
    <div>
      <AdminTabs />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 data-testid="admin-products-title" className="text-3xl font-semibold">Products</h1>
        <Button data-testid="new-product" onClick={() => open()}><Plus className="h-4 w-4" /> New product</Button>
      </div>
      {notice && <Notice kind="success" data-testid="admin-notice" className="mt-4">{notice}</Notice>}

      {form && (
        <form onSubmit={save} noValidate data-testid="product-form" className="panel mt-6 p-5">
          <h2 className="text-lg font-semibold">{form.id ? "Edit product" : "New product"}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Name" name="p-name" value={form.name} onChange={set("name")} error={errors.name} />
            <div>
              <label htmlFor="p-category" className="mb-1.5 block text-sm font-medium">Category</label>
              <select id="p-category" data-testid="p-category" value={form.category} onChange={set("category")} aria-invalid={!!errors.category} className={inputClass}>
                <option value="">Choose…</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.category && <p data-testid="p-category-error" role="alert" className="mt-1.5 text-sm font-medium text-danger">{errors.category}</p>}
            </div>
            <Field label="Price (USD)" name="p-price" inputMode="decimal" value={form.price} onChange={set("price")} error={errors.price} />
            <Field label="Stock" name="p-stock" inputMode="numeric" value={form.stock} onChange={set("stock")} error={errors.stock} />
            <div className="sm:col-span-2">
              <Field label="Description" name="p-description" value={form.description} onChange={set("description")} />
            </div>
          </div>
          <div className="mt-5 flex gap-2">
            <Button data-testid="save-product" type="submit">Save product</Button>
            <Button data-testid="cancel-product" type="button" variant="ghost" onClick={() => setForm(null)}>Cancel</Button>
          </div>
        </form>
      )}

      <div className="panel mt-6 overflow-x-auto">
        <table data-testid="admin-products-table" className="table-base">
          <thead><tr><th>ID</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th /></tr></thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} data-testid="admin-product-row" data-product-id={p.id}>
                <td className="text-muted">{p.id}</td>
                <td className="font-semibold" data-testid="row-name">{p.name}</td>
                <td>{p.category}</td>
                <td data-testid="row-price">{formatPrice(p.price)}</td>
                <td data-testid="row-stock" className={cn(p.stock === 0 && "font-bold text-danger")}>{p.stock}</td>
                <td className="whitespace-nowrap text-right">
                  {confirmId === p.id ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="text-xs text-muted">Delete?</span>
                      <Button data-testid="confirm-delete" size="sm" variant="danger" onClick={() => remove(p.id)}>Yes, delete</Button>
                      <Button data-testid="cancel-delete" size="sm" variant="ghost" onClick={() => setConfirmId(null)}>No</Button>
                    </span>
                  ) : (
                    <span className="inline-flex gap-1">
                      <button data-testid="edit-product" aria-label={`Edit ${p.name}`} onClick={() => open(p)} className="rounded p-2 text-muted hover:bg-ink/5 hover:text-ink"><Pencil className="h-4 w-4" /></button>
                      <button data-testid="delete-product" aria-label={`Delete ${p.name}`} onClick={() => setConfirmId(p.id)} className="rounded p-2 text-muted hover:bg-danger-soft hover:text-danger"><Trash2 className="h-4 w-4" /></button>
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function AdminProductsPage() {
  return (
    <Guard admin>
      <Products />
    </Guard>
  );
}
