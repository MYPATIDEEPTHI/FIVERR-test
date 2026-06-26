"use client";

import { useEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";
import FixedHeightSelect from "@/components/ui/fixed-height-select";
import type { Category } from "@/lib/categories-data";
import type { SubCategoryOption } from "@/types/category";
import { slugify } from "@/lib/slugify";

export interface CategorySubCategoryFieldsProps {
  categorySlug: string;
  subCategorySlug: string;
  onCategorySlugChange: (slug: string) => void;
  onSubCategorySlugChange: (slug: string) => void;
  onError?: (message: string) => void;
  onSuccess?: (message: string) => void;
}

export default function CategorySubCategoryFields({
  categorySlug,
  subCategorySlug,
  onCategorySlugChange,
  onSubCategorySlugChange,
  onError,
  onSuccess,
}: CategorySubCategoryFieldsProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategoryLabel, setNewCategoryLabel] = useState("");
  const [savingCategory, setSavingCategory] = useState(false);

  const [subCategories, setSubCategories] = useState<SubCategoryOption[]>([]);
  const [newSubCategoryLabel, setNewSubCategoryLabel] = useState("");
  const [savingSubCategory, setSavingSubCategory] = useState(false);
  const [loadingSubCategories, setLoadingSubCategories] = useState(false);

  // First sub-category load for a mounted instance should preserve a
  // pre-populated selection (edit mode) instead of clearing it.
  const isFirstSubCategoryLoad = useRef(true);

  // Load categories on mount
  useEffect(() => {
    void (async () => {
      try {
        const res = await fetch("/api/dashboard/categories");
        if (!res.ok) return;
        const data = (await res.json()) as { categories: Category[] };
        const active = data.categories.filter((cat) => cat.active);
        setCategories(active);
      } catch {
        setCategories([]);
      }
    })();
  }, []);

  // Load sub-categories whenever the selected category changes
  useEffect(() => {
    if (!categorySlug) {
      setSubCategories([]);
      if (!isFirstSubCategoryLoad.current) {
        onSubCategorySlugChange("");
      }
      isFirstSubCategoryLoad.current = false;
      return;
    }
    setLoadingSubCategories(true);
    const keepInitialSelection = isFirstSubCategoryLoad.current;
    if (!keepInitialSelection) {
      onSubCategorySlugChange("");
    }
    void (async () => {
      try {
        const res = await fetch(
          `/api/dashboard/sub-categories?categorySlug=${encodeURIComponent(categorySlug)}`
        );
        if (res.ok) {
          const data = (await res.json()) as { subCategories: SubCategoryOption[] };
          setSubCategories(data.subCategories.filter((s) => s.active));
        } else {
          setSubCategories([]);
        }
      } catch {
        setSubCategories([]);
      } finally {
        setLoadingSubCategories(false);
        isFirstSubCategoryLoad.current = false;
      }
    })();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categorySlug]);

  const handleAddCategory = async () => {
    const label = newCategoryLabel.trim();
    if (!label) return;
    setSavingCategory(true);
    try {
      const slug = slugify(label);
      const res = await fetch("/api/dashboard/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, label, order: categories.length + 1, active: true }),
      });
      if (!res.ok) throw new Error("Failed to save category");
      const data = (await res.json()) as { categories?: Category[] };
      const activeCategories = (data.categories ?? categories).filter((cat) => cat.active);
      setCategories(activeCategories);
      onCategorySlugChange(slug);
      setNewCategoryLabel("");
      onSuccess?.(`Category "${label}" saved.`);
    } catch {
      onError?.("Could not save category.");
    } finally {
      setSavingCategory(false);
    }
  };

  const handleAddSubCategory = async () => {
    const label = newSubCategoryLabel.trim();
    if (!label || !categorySlug) return;
    setSavingSubCategory(true);
    try {
      const slug = slugify(`${categorySlug}-${label}`);
      const res = await fetch("/api/dashboard/sub-categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          label,
          categorySlug,
          order: subCategories.length + 1,
          active: true,
        }),
      });
      if (!res.ok) throw new Error("Failed to save sub-category");
      const data = (await res.json()) as { subCategories?: SubCategoryOption[] };
      const updated = (data.subCategories ?? []).filter(
        (s) => s.categorySlug === categorySlug && s.active
      );
      setSubCategories(updated);
      onSubCategorySlugChange(slug);
      setNewSubCategoryLabel("");
      onSuccess?.(`Sub-category "${label}" saved.`);
    } catch {
      onError?.("Could not save sub-category.");
    } finally {
      setSavingSubCategory(false);
    }
  };

  return (
    <>
      {/* Category row */}
      <div className="sm:col-span-2">
        <label className="block text-sm font-medium text-gray-700">Category</label>
        <div className="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_auto]">
          <FixedHeightSelect
            value={categorySlug}
            onChange={onCategorySlugChange}
            placeholder="Select category"
            options={categories
              .filter((category) => category.slug !== "web-development")
              .map((category) => ({ value: category.slug, label: category.label }))}
          />
          <input
            type="text"
            className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
            value={newCategoryLabel}
            onChange={(e) => setNewCategoryLabel(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") { e.preventDefault(); void handleAddCategory(); }
            }}
            placeholder="Type new category"
          />
          <button
            type="button"
            onClick={() => void handleAddCategory()}
            disabled={savingCategory || !newCategoryLabel.trim()}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-gray-200 bg-white text-brand-blue hover:bg-gray-50 disabled:opacity-50"
            title="Add category"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Sub-Category row */}
      <div className="sm:col-span-2">
        <label className="block text-sm font-medium text-gray-700">
          Sub Category
          {loadingSubCategories && (
            <span className="ml-2 text-xs font-normal text-gray-400">Loading…</span>
          )}
        </label>
        <div className="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_auto]">
          <FixedHeightSelect
            value={subCategorySlug}
            onChange={onSubCategorySlugChange}
            disabled={loadingSubCategories || subCategories.length === 0}
            placeholder={
              loadingSubCategories
                ? "Loading…"
                : subCategories.length === 0
                ? "No sub-categories yet"
                : "Select sub-category"
            }
            options={subCategories.map((sub) => ({ value: sub.slug, label: sub.label }))}
          />
          <input
            type="text"
            className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
            value={newSubCategoryLabel}
            onChange={(e) => setNewSubCategoryLabel(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") { e.preventDefault(); void handleAddSubCategory(); }
            }}
            placeholder="Type new sub-category"
            disabled={!categorySlug}
          />
          <button
            type="button"
            onClick={() => void handleAddSubCategory()}
            disabled={savingSubCategory || !newSubCategoryLabel.trim() || !categorySlug}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-gray-200 bg-white text-brand-blue hover:bg-gray-50 disabled:opacity-50"
            title="Add sub-category"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
        {subCategorySlug && (
          <p className="mt-1 text-xs text-gray-500">
            Selected:{" "}
            <span className="font-medium text-gray-700">
              {subCategories.find((s) => s.slug === subCategorySlug)?.label ?? subCategorySlug}
            </span>
            <button
              type="button"
              className="ml-2 text-red-500 hover:underline"
              onClick={() => onSubCategorySlugChange("")}
            >
              Clear
            </button>
          </p>
        )}
      </div>
    </>
  );
}
