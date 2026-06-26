"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Pencil, Plus, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import type { Listing, PlatformType, ListingStatus } from "@/types";
import DashboardPageHeader from "./DashboardPageHeader";
import CategorySubCategoryFields from "./CategorySubCategoryFields";
import { ROUTES } from "@/lib/routes";
import { slugify } from "@/lib/slugify";

const PLATFORM_OPTIONS: PlatformType[] = ["ios", "android", "web", "windows", "mac", "api", "chrome-extension"];
const STATUS_OPTIONS: ListingStatus[] = ["draft", "pending", "approved", "rejected", "archived"];

const initialForm: Listing = {
  id: "",
  categoryId: "",
  categorySlug: "",
  subcategoryId: "",
  subcategorySlug: "",
  name: "",
  slug: "",
  logo: "",
  tagline: "",
  ratingAverage: 0,
  reviewCount: 0,
  categoryTags: [],
  featureTags: [],
  platformTags: [],
  status: "draft",
  isFeatured: false,
  isVerified: false,
  createdAt: "",
  updatedAt: "",
  createdBy: { id: "", name: "" },
};

const ListingsManager: React.FC = () => {
  const router = useRouter();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Listing>(initialForm);
  const [tagInput, setTagInput] = useState("");
  const [featureInput, setFeatureInput] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/dashboard/listings");
      if (res.ok) {
        const data = (await res.json()) as { listings: Listing[] };
        setListings(data.listings);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleLogoUpload = async (file: File) => {
    setUploadingLogo(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/dashboard/uploads/listing-logo", { method: "POST", body: fd });
      if (!res.ok) throw new Error("Upload failed");
      const data = (await res.json()) as { imageUrl: string };
      setForm((f) => ({ ...f, logo: data.imageUrl }));
      toast.success("Logo uploaded.");
    } catch {
      toast.error("Logo upload failed.");
    } finally {
      setUploadingLogo(false);
    }
  };

  const openCreate = () => {
    router.push(ROUTES.dashboardListingsNew);
  };

  const openEdit = (listing: Listing) => {
    setEditingId(listing.id);
    setForm({ ...listing });
  };

  const handleSave = async () => {
    if (!form.name.trim() || !form.tagline.trim()) {
      toast.error("Name and tagline are required.");
      return;
    }
    if (!form.logo.trim()) {
      toast.error("Logo is required.");
      return;
    }
    if (!form.categorySlug.trim()) {
      toast.error("Category is required.");
      return;
    }
    if (!form.subcategorySlug.trim()) {
      toast.error("Sub-category is required.");
      return;
    }

    setSaving(true);
    try {
      const payload = { ...form, slug: form.slug || slugify(form.name) };
      const url = editingId ? `/api/dashboard/listings/${editingId}` : "/api/dashboard/listings";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Save failed");
      toast.success(editingId ? "Listing updated." : "Listing created.");
      setEditingId(null);
      setForm(initialForm);
      await load();
    } catch {
      toast.error("Failed to save listing.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this listing?")) return;
    try {
      const res = await fetch(`/api/dashboard/listings/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      toast.success("Listing deleted.");
      await load();
    } catch {
      toast.error("Failed to delete listing.");
    }
  };

  const addTag = (type: "category" | "feature") => {
    const val = type === "category" ? tagInput.trim() : featureInput.trim();
    if (!val) return;
    if (type === "category") {
      if (form.categoryTags.includes(val)) return;
      setForm((f) => ({ ...f, categoryTags: [...f.categoryTags, val] }));
      setTagInput("");
    } else {
      if (form.featureTags.includes(val)) return;
      setForm((f) => ({ ...f, featureTags: [...f.featureTags, val] }));
      setFeatureInput("");
    }
  };

  const removeTag = (type: "category" | "feature", val: string) => {
    if (type === "category") {
      setForm((f) => ({ ...f, categoryTags: f.categoryTags.filter((t) => t !== val) }));
    } else {
      setForm((f) => ({ ...f, featureTags: f.featureTags.filter((t) => t !== val) }));
    }
  };

  const togglePlatform = (p: PlatformType) => {
    setForm((f) => {
      const set = new Set(f.platformTags ?? []);
      if (set.has(p)) set.delete(p);
      else set.add(p);
      return { ...f, platformTags: Array.from(set) };
    });
  };

  const isEditing = editingId !== null;

  return (
    <div className="mx-auto max-w-[1400px]">
      <DashboardPageHeader
        title="Services"
        description="Manage category listings, products, and services. Data is stored in Firestore and shown on public category detail pages."
        onCreate={openCreate}
        createLabel="Create service"
      />

      {(isEditing || form.id) && (
        <div className="mb-8 rounded-xl border border-gray-200 bg-white p-4 sm:p-6 shadow-sm">
          <div className="mb-4 flex items-start justify-between gap-4">
            <h2 className="text-lg font-bold text-gray-900">{isEditing ? "Edit service" : "New service"}</h2>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brand-green text-white shadow-sm transition-colors hover:bg-brand-green-dark disabled:opacity-50"
            >
              {saving ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Plus className="h-5 w-5" strokeWidth={2.5} aria-hidden />}
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Name *</span>
              <input
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value, slug: f.slug || slugify(e.target.value) }))}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Slug (auto)</span>
              <input
                disabled
                value={form.slug || slugify(form.name) || "—"}
                className="mt-1 w-full rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-500"
              />
            </label>
            <label className="block text-sm sm:col-span-2">
              <span className="font-medium text-gray-700">Tagline *</span>
              <input
                required
                value={form.tagline}
                onChange={(e) => setForm((f) => ({ ...f, tagline: e.target.value }))}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
              />
            </label>
            <CategorySubCategoryFields
              categorySlug={form.categorySlug}
              subCategorySlug={form.subcategorySlug}
              onCategorySlugChange={(slug) => setForm((f) => ({ ...f, categorySlug: slug, categoryId: slug }))}
              onSubCategorySlugChange={(slug) => setForm((f) => ({ ...f, subcategorySlug: slug, subcategoryId: slug }))}
              onError={(msg) => {
                if (msg) toast.error(msg);
              }}
              onSuccess={(msg) => toast.success(msg)}
            />
            <label className="block text-sm sm:col-span-2">
              <span className="font-medium text-gray-700">Short description</span>
              <textarea
                rows={2}
                value={form.shortDescription ?? ""}
                onChange={(e) => setForm((f) => ({ ...f, shortDescription: e.target.value }))}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm sm:col-span-2">
              <span className="font-medium text-gray-700">Long description</span>
              <textarea
                rows={3}
                value={form.longDescription ?? ""}
                onChange={(e) => setForm((f) => ({ ...f, longDescription: e.target.value }))}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Website</span>
              <input
                type="url"
                value={form.website ?? ""}
                onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Contact email</span>
              <input
                type="email"
                value={form.contactEmail ?? ""}
                onChange={(e) => setForm((f) => ({ ...f, contactEmail: e.target.value }))}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Rating average</span>
              <input
                type="number"
                min={0}
                max={5}
                step={0.1}
                value={form.ratingAverage}
                onChange={(e) => setForm((f) => ({ ...f, ratingAverage: Number(e.target.value) }))}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Review count</span>
              <input
                type="number"
                min={0}
                value={form.reviewCount}
                onChange={(e) => setForm((f) => ({ ...f, reviewCount: Number(e.target.value) }))}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
              />
            </label>
            <div className="sm:col-span-2">
              <span className="text-sm font-medium text-gray-700">Logo *</span>
              <div className="mt-2 flex items-center gap-3">
                {form.logo && (
                  <img src={form.logo} alt="logo preview" className="h-12 w-12 rounded-lg border object-cover" loading="lazy" />
                )}
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-gray-200 px-3 py-2 text-sm hover:bg-gray-50">
                  <Upload className="h-4 w-4" aria-hidden />
                  {uploadingLogo ? "Uploading…" : "Upload logo"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void handleLogoUpload(file);
                    }}
                  />
                </label>
              </div>
            </div>
            <div className="sm:col-span-2">
              <span className="text-sm font-medium text-gray-700">Platform tags</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {PLATFORM_OPTIONS.map((p) => {
                  const selected = form.platformTags?.includes(p);
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => togglePlatform(p)}
                      className={`rounded-full px-3 py-1 text-xs font-medium ring-1 transition-colors ${
                        selected ? "bg-brand-blue text-white ring-brand-blue" : "bg-white text-gray-700 ring-gray-300 hover:ring-brand-blue"
                      }`}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="sm:col-span-2">
              <span className="text-sm font-medium text-gray-700">Category tags</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {form.categoryTags.map((t) => (
                  <span key={t} className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-700">
                    {t}
                    <button type="button" onClick={() => removeTag("category", t)} className="text-gray-400 hover:text-red-500">×</button>
                  </span>
                ))}
                <input
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addTag("category");
                    }
                  }}
                  placeholder="Add tag + Enter"
                  className="min-w-[120px] rounded-md border border-gray-200 px-2 py-1 text-xs"
                />
              </div>
            </div>
            {/* 
            <div className="sm:col-span-2">
              <span className="text-sm font-medium text-gray-700">Feature tags</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {form.featureTags.map((t) => (
                  <span key={t} className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-700">
                    {t}
                    <button type="button" onClick={() => removeTag("feature", t)} className="text-gray-400 hover:text-red-500">×</button>
                  </span>
                ))}
                <input
                  value={featureInput}
                  onChange={(e) => setFeatureInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addTag("feature");
                    }
                  }}
                  placeholder="Add feature + Enter"
                  className="min-w-[120px] rounded-md border border-gray-200 px-2 py-1 text-xs"
                />
              </div>
            </div>
            */}
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Status</span>
              <select
                value={form.status}
                onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as ListingStatus }))}
                className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            {/* 
            <label className="flex items-center gap-2 pt-6 text-sm">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) => setForm((f) => ({ ...f, isFeatured: e.target.checked }))}
              />
              Featured
            </label>
            */}

            <label className="block text-sm">
              <span className="font-medium text-gray-700">Pricing model</span>
              <select
                value={form.pricingModel ?? ""}
                onChange={(e) => setForm((f) => ({ ...f, pricingModel: (e.target.value || undefined) as Listing["pricingModel"] }))}
                className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
              >
                <option value="">—</option>
                <option value="free">Free</option>
                <option value="freemium">Freemium</option>
                <option value="paid">Paid</option>
                <option value="custom">Custom</option>
                <option value="contact-sales">Contact sales</option>
              </select>
            </label>
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Starting price</span>
              <input
                type="number"
                min={0}
                value={form.startingPrice ?? ""}
                onChange={(e) => setForm((f) => ({ ...f, startingPrice: e.target.value ? Number(e.target.value) : undefined }))}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Currency</span>
              <input
                value={form.currency ?? ""}
                onChange={(e) => setForm((f) => ({ ...f, currency: e.target.value }))}
                placeholder="USD"
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="flex items-center gap-2 pt-6 text-sm">
              <input
                type="checkbox"
                checked={form.freeTrialAvailable ?? false}
                onChange={(e) => setForm((f) => ({ ...f, freeTrialAvailable: e.target.checked }))}
              />
              Free trial available
            </label>
            <label className="flex items-center gap-2 pt-6 text-sm">
              <input
                type="checkbox"
                checked={form.isVerified}
                onChange={(e) => setForm((f) => ({ ...f, isVerified: e.target.checked }))}
              />
              Verified
            </label>
          </div>

          <div className="mt-4 flex flex-col sm:flex-row gap-2 border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(initialForm);
              }}
              className="rounded-md border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <p className="flex items-center text-xs text-gray-400">
              Use the green <Plus className="mx-0.5 inline h-3.5 w-3.5" aria-hidden /> above to save
            </p>
          </div>
        </div>
      )}

      {!(isEditing || form.id) && (
        <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
        {loading ? (
          <p className="p-8 text-sm text-gray-500">Loading from database…</p>
        ) : (
          <div className="overflow-x-auto overflow-y-visible">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">Service</th>
                  <th className="px-4 py-3 text-left font-semibold">Category</th>
                  <th className="px-4 py-3 text-left font-semibold">Rating</th>
                  <th className="px-4 py-3 text-left font-semibold">Tags</th>
                  <th className="px-4 py-3 text-left font-semibold">Status</th>
                  <th className="px-4 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {listings.map((listing) => (
                  <tr key={listing.id} className="align-top">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <img src={listing.logo} alt="" className="h-10 w-10 rounded-lg object-cover border border-gray-200" loading="lazy" />
                        <div className="min-w-0">
                          <p className="font-semibold text-gray-900">{listing.name}</p>
                          <p className="truncate text-xs text-gray-500">{listing.tagline}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-gray-600">
                      <p className="text-xs text-gray-700 capitalize">{listing.categorySlug || "—"}</p>
                      {listing.subcategorySlug && <p className="text-[11px] text-gray-400 capitalize">{listing.subcategorySlug}</p>}
                    </td>
                    <td className="px-4 py-4 text-gray-600">
                      <p className="font-medium">{listing.ratingAverage.toFixed(1)}</p>
                      <p className="text-xs text-gray-400">{listing.reviewCount} reviews</p>
                    </td>
                    <td className="px-4 py-4 text-gray-600">
                      <div className="flex flex-wrap gap-1">
                        {listing.featureTags.slice(0, 3).map((t) => (
                          <span key={t} className="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] text-gray-600">
                            {t}
                          </span>
                        ))}
                        {listing.featureTags.length > 3 && (
                          <span className="text-[11px] text-gray-400">+{listing.featureTags.length - 3}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${
                          listing.status === "approved"
                            ? "bg-green-100 text-green-700"
                            : listing.status === "pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : listing.status === "rejected"
                            ? "bg-red-100 text-red-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {listing.status}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => router.push(`${ROUTES.dashboardListingsEdit}/${listing.id}`)}
                          className="inline-flex items-center gap-1 rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(listing.id)}
                          className="inline-flex items-center gap-1 rounded-md border px-3 py-1.5 text-sm text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      )}
    </div>
  );
};

export default ListingsManager;
