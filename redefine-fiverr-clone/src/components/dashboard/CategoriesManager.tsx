"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Pencil, Plus } from "lucide-react";
import type { Category } from "@/lib/categories-data";
import DashboardPageHeader from "./DashboardPageHeader";

const CategoriesManager: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [editing, setEditing] = useState<Category | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ slug: "", label: "", order: 10, active: true });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/dashboard/categories");
      if (res.ok) {
        const data = (await res.json()) as { categories: Category[] };
        setCategories(data.categories);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/dashboard/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setMessage(creating ? "Category created." : "Category updated.");
      setCreating(false);
      setEditing(null);
      await load();
    }
  };

  const openEdit = (cat: Category) => {
    setEditing(cat);
    setCreating(false);
    setForm({ slug: cat.slug, label: cat.label, order: cat.order, active: cat.active });
  };

  return (
    <div className="mx-auto max-w-3xl">
      <DashboardPageHeader
        title="Categories"
        description="Marketplace categories (Programming & Tech, Digital Marketing, etc.) stored in Firestore."
        onCreate={() => {
          setCreating(true);
          setEditing(null);
          setForm({ slug: "", label: "", order: categories.length + 1, active: true });
        }}
        createLabel="Create category"
      />

      {message ? (
        <p className="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-2 text-sm text-green-800">
          {message}
        </p>
      ) : null}

      {(creating || editing) && (
        <form onSubmit={save} className="mb-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold">{creating ? "New category" : `Edit ${editing?.label}`}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="font-medium">Slug (URL)</span>
              <input
                required
                disabled={Boolean(editing)}
                value={form.slug}
                onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                placeholder="digital-marketing"
                className="mt-1 w-full rounded-md border px-3 py-2 text-sm disabled:bg-gray-100"
              />
            </label>
            <label className="block text-sm">
              <span className="font-medium">Display label</span>
              <input
                required
                value={form.label}
                onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))}
                placeholder="Digital Marketing"
                className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm">
              <span className="font-medium">Sort order</span>
              <input
                type="number"
                value={form.order}
                onChange={(e) => setForm((f) => ({ ...f, order: Number(e.target.value) }))}
                className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
              />
            </label>
            <label className="flex items-center gap-2 pt-6 text-sm">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => setForm((f) => ({ ...f, active: e.target.checked }))}
              />
              Active
            </label>
          </div>
          <div className="mt-4 flex gap-2">
            <button
              type="submit"
              className="rounded-md bg-brand-blue px-4 py-2 text-sm font-semibold text-white"
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => {
                setCreating(false);
                setEditing(null);
              }}
              className="rounded-md border px-4 py-2 text-sm"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
        {loading ? (
          <p className="p-8 text-sm text-gray-500">Loading…</p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {categories.map((cat) => (
              <li
                key={cat.slug}
                className="flex flex-wrap items-center justify-between gap-3 px-6 py-4"
              >
                <div>
                  <p className="font-semibold text-gray-900">{cat.label}</p>
                  <p className="text-xs text-gray-500">
                    /categories/{cat.slug}
                    {!cat.active ? " · inactive" : ""}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(cat)}
                    className="inline-flex items-center gap-1 rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden />
                    Edit
                  </button>
                  <Link
                    href={`/categories/${cat.slug}`}
                    target="_blank"
                    className="rounded-md px-3 py-1.5 text-sm font-semibold text-brand-blue hover:underline"
                  >
                    View live
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default CategoriesManager;
