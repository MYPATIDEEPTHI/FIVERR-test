"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Loader2, Plus, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import CategorySubCategoryFields from "@/components/dashboard/CategorySubCategoryFields";
import { ROUTES } from "@/lib/routes";
import { slugify } from "@/lib/slugify";
import type { Listing, PlatformType, ListingStatus } from "@/types";

const PLATFORM_OPTIONS: PlatformType[] = ["ios", "android", "web", "windows", "mac", "api", "chrome-extension"];

export default function EditListingPage() {
  const router = useRouter();
  const params = useParams();
  const listingId = (params.id as string) ?? "";
  const [form, setForm] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [tagInput, setTagInput] = useState("");
  const [featureInput, setFeatureInput] = useState("");

  useEffect(() => {
    if (!listingId) return;
    void (async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/dashboard/listings/${listingId}`);
        if (!res.ok) throw new Error("Not found");
        const data = (await res.json()) as { listing: Listing };
        setForm(data.listing);
      } catch {
        toast.error("Failed to load listing.");
      } finally {
        setLoading(false);
      }
    })();
  }, [listingId]);

  const handleLogoUpload = async (file: File) => {
    setUploadingLogo(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/dashboard/uploads/listing-logo", { method: "POST", body: fd });
      if (!res.ok) throw new Error("Upload failed");
      const data = (await res.json()) as { imageUrl: string };
      setForm((f) => (f ? { ...f, logo: data.imageUrl } : f));
      toast.success("Logo uploaded.");
    } catch {
      toast.error("Logo upload failed.");
    } finally {
      setUploadingLogo(false);
    }
  };

  const handleGalleryUpload = async (file: File) => {
    setUploadingGallery(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/dashboard/uploads/listing-logo", { method: "POST", body: fd });
      if (!res.ok) throw new Error("Upload failed");
      const data = (await res.json()) as { imageUrl: string };
      setForm((f) => {
        if (!f) return f;
        if (!f.logo) return { ...f, logo: data.imageUrl };
        return { ...f, logos: [...(f.logos ?? []), data.imageUrl] };
      });
      toast.success("Logo added.");
    } catch {
      toast.error("Logo upload failed.");
    } finally {
      setUploadingGallery(false);
    }
  };

  const removeGalleryImage = (url: string) => {
    setForm((f) => (f ? { ...f, logos: (f.logos ?? []).filter((img) => img !== url) } : f));
  };

  const addTag = (type: "category" | "feature") => {
    const val = type === "category" ? tagInput.trim() : featureInput.trim();
    if (!val) return;
    setForm((f) => {
      if (!f) return f;
      if (type === "category") {
        if (f.categoryTags.includes(val)) return f;
        return { ...f, categoryTags: [...f.categoryTags, val] };
      } else {
        if (f.featureTags.includes(val)) return f;
        return { ...f, featureTags: [...f.featureTags, val] };
      }
    });
    if (type === "category") setTagInput("");
    else setFeatureInput("");
  };

  const removeTag = (type: "category" | "feature", val: string) => {
    setForm((f) => {
      if (!f) return f;
      if (type === "category") return { ...f, categoryTags: f.categoryTags.filter((t) => t !== val) };
      return { ...f, featureTags: f.featureTags.filter((t) => t !== val) };
    });
  };

  const togglePlatform = (p: PlatformType) => {
    setForm((f) => {
      if (!f) return f;
      const set = new Set(f.platformTags ?? []);
      if (set.has(p)) set.delete(p);
      else set.add(p);
      return { ...f, platformTags: Array.from(set) };
    });
  };

  const handleSave = async () => {
    if (!form) return;
    if (!form.name.trim() || !form.tagline.trim()) {
      toast.error("Name and tagline are required.");
      return;
    }
    const logo = form.logo.trim() || form.logos?.[0]?.trim() || "";
    if (!logo) {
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
      const payload: Listing = {
        ...form,
        logo,
        slug: form.slug || slugify(form.name),
        categoryId: form.categorySlug,
        subcategoryId: form.subcategorySlug,
        updatedAt: new Date().toISOString(),
      };
      const res = await fetch(`/api/dashboard/listings/${listingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Save failed");
      toast.success("Listing updated.");
      router.push(ROUTES.dashboardListings);
      router.refresh();
    } catch {
      toast.error("Failed to update listing.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Delete this listing?")) return;
    try {
      const res = await fetch(`/api/dashboard/listings/${listingId}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      toast.success("Listing deleted.");
      router.push(ROUTES.dashboardListings);
      router.refresh();
    } catch {
      toast.error("Failed to delete listing.");
    }
  };

  if (loading || !form) {
    return (
      <div className="mx-auto max-w-[1400px] py-12 px-6 flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-gray-400" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] py-6 px-4 sm:py-12 sm:px-6 border border-gray-300 rounded-xl bg-white shadow-sm">
      <div className="mb-6 flex items-start justify-between gap-4">
        <h1 className="text-2xl font-bold">Edit Listing</h1>
        <button
          type="button"
          onClick={handleDelete}
          className="inline-flex items-center gap-1 rounded-md border border-red-200 px-3 py-1.5 text-sm text-red-700 hover:bg-red-50"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden />
          Delete
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="font-medium text-gray-700">Name *</span>
          <input
            required
            value={form.name}
            onChange={(e) => setForm((f) => (f ? { ...f, name: e.target.value, slug: f.slug || slugify(e.target.value) } : f))}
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
            onChange={(e) => setForm((f) => (f ? { ...f, tagline: e.target.value } : f))}
            className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
          />
        </label>
        <CategorySubCategoryFields
          categorySlug={form.categorySlug}
          subCategorySlug={form.subcategorySlug}
          onCategorySlugChange={(slug) => setForm((f) => (f ? { ...f, categorySlug: slug, categoryId: slug } : f))}
          onSubCategorySlugChange={(slug) => setForm((f) => (f ? { ...f, subcategorySlug: slug, subcategoryId: slug } : f))}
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
            onChange={(e) => setForm((f) => (f ? { ...f, shortDescription: e.target.value } : f))}
            className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
          />
        </label>
        <label className="block text-sm sm:col-span-2">
          <span className="font-medium text-gray-700">Long description</span>
          <textarea
            rows={3}
            value={form.longDescription ?? ""}
            onChange={(e) => setForm((f) => (f ? { ...f, longDescription: e.target.value } : f))}
            className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
          />
        </label>
        <label className="block text-sm">
          <span className="font-medium text-gray-700">Website</span>
          <input
            type="url"
            value={form.website ?? ""}
            onChange={(e) => setForm((f) => (f ? { ...f, website: e.target.value } : f))}
            className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
          />
        </label>
        <label className="block text-sm">
          <span className="font-medium text-gray-700">Contact email</span>
          <input
            type="email"
            value={form.contactEmail ?? ""}
            onChange={(e) => setForm((f) => (f ? { ...f, contactEmail: e.target.value } : f))}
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
            onChange={(e) => setForm((f) => (f ? { ...f, ratingAverage: Number(e.target.value) } : f))}
            className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
          />
        </label>
        <label className="block text-sm">
          <span className="font-medium text-gray-700">Review count</span>
          <input
            type="number"
            min={0}
            value={form.reviewCount}
            onChange={(e) => setForm((f) => (f ? { ...f, reviewCount: Number(e.target.value) } : f))}
            className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
          />
        </label>
        <div className="sm:col-span-2">
          <span className="text-sm font-medium text-gray-700">Logo *</span>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            {form.logo && (
              <img src={form.logo} alt="primary logo" className="h-12 w-12 rounded-lg border object-cover" loading="lazy" />
            )}
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-gray-200 px-3 py-2 text-sm hover:bg-gray-50">
              {uploadingLogo ? "Uploading…" : "Change logo"}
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
            {(form.logos ?? []).map((url) => (
              <div key={url} className="relative">
                <img src={url} alt="additional logo" className="h-12 w-12 rounded-lg border object-cover" loading="lazy" />
                <button
                  type="button"
                  onClick={() => removeGalleryImage(url)}
                  className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white"
                >
                  ×
                </button>
              </div>
            ))}
            <label className="inline-flex cursor-pointer items-center justify-center rounded-full border border-brand-green bg-brand-green/10 h-10 w-10 hover:bg-brand-green/20">
              {uploadingGallery ? (
                <span className="text-xs text-brand-green">…</span>
              ) : (
                <Plus className="h-5 w-5 text-brand-green" aria-hidden />
              )}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void handleGalleryUpload(file);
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
                if (e.key === "Enter") { e.preventDefault(); addTag("category"); }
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
                if (e.key === "Enter") { e.preventDefault(); addTag("feature"); }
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
            onChange={(e) => setForm((f) => (f ? { ...f, status: e.target.value as ListingStatus } : f))}
            className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
          >
            {(["draft", "pending", "approved", "rejected", "archived"] as ListingStatus[]).map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>
        {/* 
        <label className="flex items-center gap-2 pt-6 text-sm">
          <input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm((f) => (f ? { ...f, isFeatured: e.target.checked } : f))} />
          Featured
        </label>
        */}
        <label className="block text-sm">
          <span className="font-medium text-gray-700">Pricing model</span>
          <select
            value={form.pricingModel ?? ""}
            onChange={(e) => setForm((f) => (f ? { ...f, pricingModel: (e.target.value || undefined) as Listing["pricingModel"] } : f))}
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
            onChange={(e) => setForm((f) => (f ? { ...f, startingPrice: e.target.value ? Number(e.target.value) : undefined } : f))}
            className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
          />
        </label>
        <label className="block text-sm">
          <span className="font-medium text-gray-700">Currency</span>
          <input
            value={form.currency ?? ""}
            onChange={(e) => setForm((f) => (f ? { ...f, currency: e.target.value } : f))}
            placeholder="USD"
            className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
          />
        </label>
        <label className="flex items-center gap-2 pt-6 text-sm">
          <input type="checkbox" checked={form.freeTrialAvailable ?? false} onChange={(e) => setForm((f) => (f ? { ...f, freeTrialAvailable: e.target.checked } : f))} />
          Free trial available
        </label>
        <label className="flex items-center gap-2 pt-6 text-sm">
          <input type="checkbox" checked={form.isVerified} onChange={(e) => setForm((f) => (f ? { ...f, isVerified: e.target.checked } : f))} />
          Verified
        </label>
      </div>
      <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 sm:justify-end">
        <button
          type="button"
          className="rounded-md border border-gray-300 bg-white text-gray-700 py-2 px-6 font-semibold hover:bg-gray-100 transition-colors"
          onClick={() => router.back()}
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={saving || uploadingLogo}
          className="rounded-md bg-brand-green text-white py-2 px-6 font-semibold hover:bg-brand-green-dark transition-colors disabled:opacity-50"
          onClick={handleSave}
        >
          {uploadingLogo ? "Uploading logo…" : saving ? "Saving…" : "Save Changes"}
        </button>
      </div>
    </div>
  );
}
