"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, X } from "lucide-react";
import { toast } from "sonner";
import CategorySubCategoryFields from "@/components/dashboard/CategorySubCategoryFields";
import { ROUTES } from "@/lib/routes";
import { slugify } from "@/lib/slugify";
import type { Listing, PlatformType, ListingStatus } from "@/types";

const PLATFORM_OPTIONS: PlatformType[] = ["ios", "android", "web", "windows", "mac", "api", "chrome-extension"];

export default function CreateListingPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);

  const [form, setForm] = useState<Partial<Listing>>({
    name: "",
    slug: "",
    tagline: "",
    shortDescription: "",
    longDescription: "",
    website: "",
    contactEmail: "",
    ratingAverage: 0,
    reviewCount: 0,
    categoryTags: [],
    featureTags: [],
    platformTags: [],
    status: "draft",
    isFeatured: false,
    isVerified: false,
    pricingModel: undefined,
    startingPrice: undefined,
    currency: "",
    freeTrialAvailable: false,
    logo: "",
    categoryId: "",
    categorySlug: "",
    subcategoryId: "",
    subcategorySlug: "",
  });

  const [tagInput, setTagInput] = useState("");
  const [featureInput, setFeatureInput] = useState("");
  const [uploadingGallery, setUploadingGallery] = useState(false);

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

  const handleGalleryUpload = async (file: File) => {
    setUploadingGallery(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/dashboard/uploads/listing-logo", { method: "POST", body: fd });
      if (!res.ok) throw new Error("Upload failed");
      const data = (await res.json()) as { imageUrl: string };
      setForm((f) => {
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
    setForm((f) => ({ ...f, logos: (f.logos ?? []).filter((img) => img !== url) }));
  };

  const addTag = (type: "category" | "feature") => {
    const val = type === "category" ? tagInput.trim() : featureInput.trim();
    if (!val) return;
    if (type === "category") {
      if ((form.categoryTags ?? []).includes(val)) return;
      setForm((f) => ({ ...f, categoryTags: [...(f.categoryTags ?? []), val] }));
      setTagInput("");
    } else {
      if ((form.featureTags ?? []).includes(val)) return;
      setForm((f) => ({ ...f, featureTags: [...(f.featureTags ?? []), val] }));
      setFeatureInput("");
    }
  };

  const removeTag = (type: "category" | "feature", val: string) => {
    if (type === "category") {
      setForm((f) => ({ ...f, categoryTags: (f.categoryTags ?? []).filter((t) => t !== val) }));
    } else {
      setForm((f) => ({ ...f, featureTags: (f.featureTags ?? []).filter((t) => t !== val) }));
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

  const handleSubmit = async () => {
    if (!form.name?.trim() || !form.tagline?.trim()) {
      toast.error("Name and tagline are required.");
      return;
    }
    const logo = form.logo?.trim() || form.logos?.[0]?.trim() || "";
    if (!logo) {
      toast.error("Logo is required.");
      return;
    }
    if (!form.categorySlug?.trim()) {
      toast.error("Category is required.");
      return;
    }
    if (!form.subcategorySlug?.trim()) {
      toast.error("Sub-category is required.");
      return;
    }

    setSaving(true);
    try {
      const payload: Listing = {
        ...form,
        id: crypto.randomUUID(),
        slug: form.slug || slugify(form.name || ""),
        name: form.name || "",
        tagline: form.tagline || "",
        logo,
        categoryId: form.categorySlug || "",
        categorySlug: form.categorySlug || "",
        subcategoryId: form.subcategorySlug || "",
        subcategorySlug: form.subcategorySlug || "",
        ratingAverage: form.ratingAverage ?? 0,
        reviewCount: form.reviewCount ?? 0,
        categoryTags: form.categoryTags ?? [],
        featureTags: form.featureTags ?? [],
        platformTags: form.platformTags ?? [],
        status: (form.status as ListingStatus) ?? "draft",
        isFeatured: form.isFeatured ?? false,
        isVerified: form.isVerified ?? false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: { id: "", name: "" },
      };

      const res = await fetch("/api/dashboard/listings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Save failed");
      toast.success("Listing created.");
      router.push(ROUTES.dashboardListings);
      router.refresh();
    } catch {
      toast.error("Failed to create listing.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1400px] py-6 px-4 sm:py-12 sm:px-6 border border-gray-300 rounded-xl bg-white shadow-sm">
      <h1 className="text-2xl font-bold mb-6">Create New Listing</h1>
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
            value={form.slug || slugify(form.name || "") || "—"}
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
          categorySlug={form.categorySlug ?? ""}
          subCategorySlug={form.subcategorySlug ?? ""}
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
          <div className="mt-2 flex flex-wrap items-center gap-3">
            {form.logo && (
              <img src={form.logo} alt="primary logo" className="h-12 w-12 rounded-lg border object-cover" loading="lazy" />
            )}
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-gray-200 px-3 py-2 text-sm hover:bg-gray-50">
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
            {(form.categoryTags ?? []).map((t) => (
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
            {(form.featureTags ?? []).map((t) => (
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
            onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as ListingStatus }))}
            className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
          >
            {(["draft", "pending", "approved", "rejected", "archived"] as ListingStatus[]).map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>
        {/* 
        <label className="flex items-center gap-2 pt-6 text-sm">
          <input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm((f) => ({ ...f, isFeatured: e.target.checked }))} />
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
          <input type="checkbox" checked={form.freeTrialAvailable ?? false} onChange={(e) => setForm((f) => ({ ...f, freeTrialAvailable: e.target.checked }))} />
          Free trial available
        </label>
        <label className="flex items-center gap-2 pt-6 text-sm">
          <input type="checkbox" checked={form.isVerified} onChange={(e) => setForm((f) => ({ ...f, isVerified: e.target.checked }))} />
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
          onClick={handleSubmit}
        >
          {uploadingLogo ? "Uploading logo…" : saving ? "Creating…" : "Create Listing"}
        </button>
      </div>
    </div>
  );
}
