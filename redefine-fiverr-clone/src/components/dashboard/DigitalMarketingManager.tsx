"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, MoreVertical, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { Talent } from "@/lib/talents-data";
import type { Category } from "@/lib/categories-data";
import { getDashboardTalentEditHref, ROUTES } from "@/lib/routes";
import DashboardPageHeader from "./DashboardPageHeader";
import { deleteTalentClient, listTalentsClient } from "@/lib/firebase/dashboard-talents-client";
import { slugify } from "@/lib/slugify";
import { useAuth } from "@/components/providers/AuthProvider";

type ApprovalOption = "approved" | "rejected" | "pending" | "hide";
type ActionsMenuPosition = { top: number; left: number };
type DeleteTalentContext = { slug: string; name: string };

function formatMemberSince(value: string): string {
  if (!value) return "";
  const parsed = new Date(`${value}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function getApprovalOption(talent: Talent): ApprovalOption {
  if (talent.hidden) return "hide";
  return (talent.moderationStatus ?? "approved") as "approved" | "rejected" | "pending";
}

function mergeTalentsBySlug(apiTalents: Talent[], clientTalents: Talent[]) {
  const bySlug = new Map<string, Talent>();
  apiTalents.forEach((talent) => bySlug.set(talent.slug, talent));
  clientTalents.forEach((talent) => bySlug.set(talent.slug, talent));
  return Array.from(bySlug.values()).sort((a, b) => a.id - b.id);
}

const DigitalMarketingManager: React.FC = () => {
  const { permissions } = useAuth();
  const [talents, setTalents] = useState<Talent[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingCategory, setSavingCategory] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [deletingSlug, setDeletingSlug] = useState<string | null>(null);
  const [updatingSlug, setUpdatingSlug] = useState<string | null>(null);
  const [openMenuSlug, setOpenMenuSlug] = useState<string | null>(null);
  const [menuPosition, setMenuPosition] = useState<ActionsMenuPosition | null>(null);
  const [deleteTalentContext, setDeleteTalentContext] = useState<DeleteTalentContext | null>(null);
  const [newCategoryLabel, setNewCategoryLabel] = useState("");
  const [createForm, setCreateForm] = useState({
    name: "",
    title: "Freelance Digital Product Manager",
    company: "",
    memberSince: "",
    description: "",
    image: "",
    categorySlugs: [] as string[],
  });

  const loadCategories = useCallback(async () => {
    const catRes = await fetch("/api/dashboard/categories");
    if (catRes.ok) {
      const data = (await catRes.json()) as { categories: Category[] };
      const list = data.categories.filter((c) => c.active);
      setCategories(list);
    }
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const talentsRes = await fetch("/api/dashboard/talents");
      if (talentsRes.ok) {
        const data = (await talentsRes.json()) as { talents: Talent[] };
        const clientTalents = await listTalentsClient();
        setTalents(mergeTalentsBySlug(data.talents, clientTalents));
      } else {
        const clientTalents = await listTalentsClient();
        setTalents(clientTalents);
      }
      await loadCategories();
    } catch {
      const clientTalents = await listTalentsClient();
      setTalents(clientTalents);
    } finally {
      setLoading(false);
    }
  }, [loadCategories]);

  useEffect(() => {
    load();
  }, [load]);

  const router = useRouter();
  const canCreateTalent = permissions.includes("dashboard.digital_marketing.add");
  const canEditTalent = permissions.includes("dashboard.digital_marketing.edit");
  const canDeleteTalent = permissions.includes("dashboard.digital_marketing.delete");
  const openCreate = () => {
    if (!canCreateTalent) {
      setMessage("You do not have permission to create talents.");
      return;
    }
    router.push(`${ROUTES.dashboardDigitalMarketing}/new`);
  };

  const toggleCategorySlug = (slug: string) => {
    setCreateForm((f) => {
      const set = new Set(f.categorySlugs);
      if (set.has(slug)) set.delete(slug);
      else set.add(slug);
      return { ...f, categorySlugs: Array.from(set) };
    });
  };

  const handleAddCategory = async () => {
    if (!canCreateTalent) {
      setMessage("You do not have permission to add categories.");
      return;
    }
    const label = newCategoryLabel.trim();
    if (!label) return;

    setSavingCategory(true);
    setMessage(null);
    try {
      const slug = slugify(label);
      const res = await fetch("/api/dashboard/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          label,
          order: categories.length + 1,
          active: true,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      await loadCategories();
      setCreateForm((f) => ({
        ...f,
        categorySlugs: Array.from(new Set([...f.categorySlugs, slug])),
      }));
      setNewCategoryLabel("");
      setMessage(`Category "${label}" saved.`);
      toast.success(`Category "${label}" saved.`);
    } catch {
      setMessage("Could not save category.");
    } finally {
      setSavingCategory(false);
    }
  };

  const handleSaveTalent = async () => {
    if (!canCreateTalent) {
      setMessage("You do not have permission to create talents.");
      return;
    }
    if (!createForm.name.trim() || !createForm.description.trim()) {
      setMessage("Name and description are required.");
      return;
    }
    if (createForm.categorySlugs.length === 0) {
      setMessage("Select at least one category.");
      return;
    }

    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/dashboard/talents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: createForm.name,
          title: createForm.title,
          company: createForm.company,
          memberSince: formatMemberSince(createForm.memberSince),
          description: createForm.description,
          image: createForm.image,
          expertArea: "Product Management",
          categorySlugs: createForm.categorySlugs,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setMessage("Talent saved. Click Edit full profile to add projects and experience.");
      toast.success("Talent created successfully.");
      setCreating(false);
      await load();
    } catch {
      setMessage("Could not save talent.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteTalent = async (context: DeleteTalentContext) => {
    if (!canDeleteTalent) {
      setMessage("You do not have permission to delete talents.");
      return;
    }
    setDeletingSlug(context.slug);
    setMessage(null);
    try {
      const res = await fetch(`/api/dashboard/talents/${context.slug}/full`, {
        method: "DELETE",
      });
      if (!res.ok) {
        await deleteTalentClient(context.slug);
      }
      setMessage(`${context.name} deleted from database.`);
      toast.success(`${context.name} deleted successfully.`);
      await load();
    } catch {
      try {
        await deleteTalentClient(context.slug);
        setMessage(`${context.name} deleted from database.`);
        toast.success(`${context.name} deleted successfully.`);
        await load();
      } catch {
        setMessage("Could not delete talent.");
      }
    } finally {
      setDeletingSlug(null);
      setDeleteTalentContext(null);
    }
  };

  const handleUpdateTalentFlags = async (
    talent: Talent,
    updates: Partial<Pick<Talent, "moderationStatus" | "hidden">>
  ) => {
    if (!canEditTalent) {
      setMessage("You do not have permission to update talent status.");
      return;
    }
    setUpdatingSlug(talent.slug);
    setMessage(null);
    try {
      const res = await fetch(`/api/dashboard/talents/${talent.slug}/full`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...talent, ...updates }),
      });
      if (!res.ok) throw new Error("Failed");
      toast.success("Talent updated successfully.");
      await load();
    } catch {
      setMessage("Could not update row status.");
    } finally {
      setUpdatingSlug(null);
    }
  };

  const closeMenu = useCallback(() => {
    setOpenMenuSlug(null);
    setMenuPosition(null);
  }, []);

  useEffect(() => {
    if (!openMenuSlug) return;

    const handleWindowChange = () => closeMenu();
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest("[data-actions-trigger]") || target.closest("[data-actions-menu]")) return;
      closeMenu();
    };

    window.addEventListener("resize", handleWindowChange);
    window.addEventListener("scroll", handleWindowChange, true);
    window.addEventListener("mousedown", handlePointerDown);
    return () => {
      window.removeEventListener("resize", handleWindowChange);
      window.removeEventListener("scroll", handleWindowChange, true);
      window.removeEventListener("mousedown", handlePointerDown);
    };
  }, [closeMenu, openMenuSlug]);

  return (
    <div className="mx-auto max-w-[1400px]">
      <DashboardPageHeader
        title="Services"
        description="Manage talent profiles for the Services category. Data is stored in Firestore and shown on the public category and profile pages."
        previewHref={ROUTES.digitalMarketing}
        onCreate={canCreateTalent ? openCreate : undefined}
        createLabel="Create new talent"
      />

      {message ? (
        <p
          className={`mb-4 rounded-lg border px-4 py-2 text-sm ${
            message.includes("Could not")
              ? "border-red-200 bg-red-50 text-red-800"
              : "border-green-200 bg-green-50 text-green-800"
          }`}
        >
          {message}
        </p>
      ) : null}

      {creating && (
        <div className="mb-8 rounded-xl border border-brand-green/40 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-start justify-between gap-4">
            <h2 className="text-lg font-bold text-gray-900">Create new talent</h2>
            <button
              type="button"
              onClick={handleSaveTalent}
              disabled={saving}
              title="Save talent"
              aria-label="Save talent"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brand-green text-white shadow-sm transition-colors hover:bg-brand-green-dark disabled:opacity-50"
            >
              {saving ? (
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
              ) : (
                <Plus className="h-5 w-5" strokeWidth={2.5} aria-hidden />
              )}
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Name</span>
              <input
                required
                value={createForm.name}
                onChange={(e) => setCreateForm((f) => ({ ...f, name: e.target.value }))}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Slug (auto)</span>
              <input
                disabled
                value={slugify(createForm.name) || "—"}
                className="mt-1 w-full rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-500"
              />
            </label>
            <label className="block text-sm sm:col-span-2">
              <span className="font-medium text-gray-700">Title</span>
              <input
                value={createForm.title}
                onChange={(e) => setCreateForm((f) => ({ ...f, title: e.target.value }))}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Company</span>
              <input
                value={createForm.company}
                onChange={(e) => setCreateForm((f) => ({ ...f, company: e.target.value }))}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
                placeholder="e.g. Cortexus.ai"
              />
            </label>
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Member Since</span>
              <input
                type="date"
                value={createForm.memberSince}
                onChange={(e) => setCreateForm((f) => ({ ...f, memberSince: e.target.value }))}
                className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm sm:col-span-2">
              <span className="font-medium text-gray-700">Profile image URL</span>
              <input
                value={createForm.image}
                onChange={(e) => setCreateForm((f) => ({ ...f, image: e.target.value }))}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
                placeholder="https://..."
              />
            </label>
            <label className="block text-sm sm:col-span-2">
              <span className="font-medium text-gray-700">Short description</span>
              <textarea
                required
                rows={2}
                value={createForm.description}
                onChange={(e) => setCreateForm((f) => ({ ...f, description: e.target.value }))}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
              />
            </label>

            <div className="sm:col-span-2">
              <span className="text-sm font-medium text-gray-700">Category</span>
              <p className="mt-0.5 text-xs text-gray-500">
                Talent appears on the selected category pages (e.g. Digital Marketing).
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {categories
                  .filter((cat) => cat.slug !== "web-development")
                  .map((cat) => {
                    const selected = createForm.categorySlugs.includes(cat.slug);
                    return (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => toggleCategorySlug(cat.slug)}
                        className={`rounded-full px-3 py-1 text-xs font-medium ring-1 transition-colors ${
                          selected
                            ? "bg-brand-blue text-white ring-brand-blue"
                            : "bg-white text-gray-700 ring-gray-300 hover:ring-brand-blue"
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
              </div>

              <div className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={newCategoryLabel}
                  onChange={(e) => setNewCategoryLabel(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddCategory();
                    }
                  }}
                  placeholder="New category name (e.g. Consulting)"
                  className="min-w-0 flex-1 rounded-md border border-gray-200 px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={handleAddCategory}
                  disabled={savingCategory || !newCategoryLabel.trim()}
                  title="Save new category"
                  aria-label="Save new category"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-gray-200 bg-white text-brand-blue hover:bg-gray-50 disabled:opacity-50"
                >
                  {savingCategory ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                  ) : (
                    <Plus className="h-5 w-5" aria-hidden />
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-4 flex gap-2 border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={() => setCreating(false)}
              className="rounded-md border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <p className="flex items-center text-xs text-gray-400">
              Use the green <Plus className="mx-0.5 inline h-3.5 w-3.5" aria-hidden /> above to save
              talent
            </p>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
        {loading ? (
          <p className="p-8 text-sm text-gray-500">Loading from database…</p>
        ) : (
          <div className="overflow-x-auto overflow-y-visible">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">Talent</th>
                  <th className="px-4 py-3 text-left font-semibold">Description</th>
                  <th className="px-4 py-3 text-left font-semibold">Categories</th>
                  <th className="px-4 py-3 text-left font-semibold">Approval</th>
                  <th className="px-4 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {talents.map((talent) => (
                  <tr key={talent.slug} className="align-top">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        {/* Dashboard supports arbitrary external profile image URLs. */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={talent.image} alt="" className="h-10 w-10 rounded-full object-cover" />
                        <div className="min-w-0">
                          <p className="font-semibold text-gray-900">{talent.name}</p>
                          <p className="truncate text-xs text-gray-500">{talent.title}</p>
                        </div>
                      </div>
                    </td>
                    <td className="max-w-[320px] px-4 py-4 text-gray-600">
                      <p className="line-clamp-2">{talent.description}</p>
                    </td>
                    <td className="px-4 py-4 text-gray-600">
                      {(talent.categorySlugs ?? [])
                        .filter((s) => s !== "digital-marketing")
                        .map((s) => categories.find((c) => c.slug === s)?.label ?? s)
                        .join(", ") || "—"}
                    </td>
                    <td className="px-4 py-4">
                      <select
                        value={getApprovalOption(talent)}
                        disabled={updatingSlug === talent.slug || !canEditTalent}
                        onChange={(e) => {
                          const value = e.target.value as ApprovalOption;
                          if (value === "hide") {
                            void handleUpdateTalentFlags(talent, {
                              moderationStatus: talent.moderationStatus ?? "pending",
                              hidden: true,
                            });
                            return;
                          }
                          void handleUpdateTalentFlags(talent, {
                            moderationStatus: value,
                            hidden: false,
                          });
                        }}
                        className="rounded-md border border-gray-200 bg-white px-3 py-1.5 pr-9 text-sm"
                      >
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                        <option value="pending">Pending</option>
                        <option value="hide">Hide</option>
                      </select>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex justify-end gap-2">
                        <div className="relative">
                          <button
                            type="button"
                            data-actions-trigger
                            onClick={(event) => {
                              if (openMenuSlug === talent.slug) {
                                closeMenu();
                                return;
                              }
                              const rect = event.currentTarget.getBoundingClientRect();
                              const menuWidth = 176;
                              const menuHeight = 120;
                              const top = Math.min(
                                window.innerHeight - menuHeight - 8,
                                rect.bottom + 8
                              );
                              const left = Math.min(
                                window.innerWidth - menuWidth - 8,
                                Math.max(8, rect.right - menuWidth)
                              );
                              setMenuPosition({ top: Math.max(8, top), left });
                              setOpenMenuSlug(talent.slug);
                            }}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-gray-200 text-gray-600 hover:bg-gray-50"
                            aria-label="Open actions"
                          >
                            <MoreVertical className="h-4 w-4" aria-hidden />
                          </button>
                          {openMenuSlug === talent.slug && menuPosition ? (
                            <div
                              data-actions-menu
                              className="fixed z-70 w-44 rounded-md border border-gray-200 bg-white py-1 shadow-lg"
                              style={{ top: menuPosition.top, left: menuPosition.left }}
                            >
                              {canEditTalent ? (
                                <Link
                                  href={getDashboardTalentEditHref(talent.slug)}
                                  onClick={closeMenu}
                                  className="flex items-center gap-2 px-3 py-2 text-xs text-gray-700 hover:bg-gray-50"
                                >
                                  <Pencil className="h-3.5 w-3.5" aria-hidden />
                                  Edit
                                </Link>
                              ) : null}
                              {canDeleteTalent ? (
                                <button
                                  type="button"
                                  disabled={deletingSlug === talent.slug}
                                  onClick={() => {
                                    closeMenu();
                                    setDeleteTalentContext({ slug: talent.slug, name: talent.name });
                                  }}
                                  className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs text-red-700 hover:bg-red-50 disabled:opacity-50"
                                >
                                  {deletingSlug === talent.slug ? (
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
                                  ) : (
                                    <Trash2 className="h-3.5 w-3.5" aria-hidden />
                                  )}
                                  Delete
                                </button>
                              ) : null}
                              <Link
                                href={`${ROUTES.digitalMarketing}/${talent.slug}`}
                                target="_blank"
                                onClick={closeMenu}
                                className="flex items-center gap-2 px-3 py-2 text-xs text-brand-blue hover:bg-blue-50"
                              >
                                Preview
                              </Link>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {deleteTalentContext ? (
        <div className="fixed inset-0 z-70 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl">
            <h3 className="text-base font-semibold text-gray-900">Delete talent?</h3>
            <p className="mt-2 text-sm text-gray-600">
              This will permanently remove{" "}
              <span className="font-semibold">{deleteTalentContext.name}</span> from Firestore.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTalentContext(null)}
                disabled={Boolean(deletingSlug)}
                className="rounded-md border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void handleDeleteTalent(deleteTalentContext)}
                disabled={Boolean(deletingSlug)}
                className="inline-flex items-center gap-2 rounded-md bg-red-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
              >
                {deletingSlug ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                ) : (
                  <Trash2 className="h-4 w-4" aria-hidden />
                )}
                Delete
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default DigitalMarketingManager;
