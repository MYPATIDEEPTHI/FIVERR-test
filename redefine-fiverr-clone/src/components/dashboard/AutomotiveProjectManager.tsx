"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronDown, Loader2, MoreVertical, Pencil, Plus, Trash2, UploadCloud, X } from "lucide-react";
import { toast } from "sonner";
import {
  deletePortfolioProjectClient,
  getPortfolioForAdminClient,
  savePortfolioProjectClient,
} from "@/lib/firebase/dashboard-portfolios-client";
import { listTalentsClient } from "@/lib/firebase/dashboard-talents-client";
import type {
  PortfolioCoverVariant,
  PortfolioGalleryImage,
  PortfolioProjectDetail,
} from "@/lib/portfolio-data";
import {
  emptyCoverVariant,
  hydrateProjectCoverVariants,
  normalizeProjectForSave,
} from "@/lib/portfolio-cover-variants";
import { getProjectHref, ROUTES } from "@/lib/routes";
import { slugify } from "@/lib/slugify";
import type { Talent } from "@/lib/talents-data";
import DashboardPageHeader from "./DashboardPageHeader";
import type { AutomotiveProjectManagerProps, ProjectCard } from "@/types";
import { useAuth } from "@/components/providers/AuthProvider";

const emptySection = () => ({ heading: "", body: "" });
const emptyImage = (): PortfolioGalleryImage => ({ alt: "", thumb: "", full: "" });

const emptyProject = (): PortfolioProjectDetail =>
  hydrateProjectCoverVariants({
    slug: "",
    title: "",
    coverAlt: "",
    coverImage: "",
    caption: "",
    descriptionSections: [emptySection()],
    skills: [],
    images: [],
    moderationStatus: "approved",
    hidden: false,
    cardPreviewImages: [],
    coverVariants: [emptyCoverVariant()],
  });

type ApprovalOption = "approved" | "rejected" | "pending" | "hide";
type ActionsMenuPosition = { top: number; left: number };
type DeleteContext = {
  talentSlug: string;
  projectSlug: string;
  projectTitle: string;
  redirectAfterDelete: boolean;
};

function getProjectApprovalOption(project: PortfolioProjectDetail): ApprovalOption {
  if (project.hidden) return "hide";
  return (project.moderationStatus ?? "approved") as "approved" | "rejected" | "pending";
}

function getProjectSlug(project: PortfolioProjectDetail) {
  return slugify(project.title) || project.slug || "automotive-project";
}

function getApi(talentSlug: string, projectSlug: string) {
  return `/api/dashboard/portfolios/${talentSlug}/projects/${projectSlug}`;
}

async function deleteUploadedProjectImage(imageUrl: string) {
  if (!imageUrl) return;

  await fetch("/api/dashboard/uploads/project-image", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ imageUrl }),
  });
}

function ImageUploadDropzone({
  label,
  idSuffix,
  value,
  uploading,
  onUpload,
  onRemove,
}: {
  label: string;
  idSuffix: string;
  value: string;
  uploading: boolean;
  onUpload: (file: File) => void;
  onRemove: () => void;
}) {
  const inputId = `project-image-${idSuffix}`;

  const handleFile = (file?: File) => {
    if (file) onUpload(file);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        {value ? (
          <button
            type="button"
            onClick={onRemove}
            className="inline-flex items-center gap-1 rounded-md border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden />
            Remove
          </button>
        ) : null}
      </div>
      <label
        htmlFor={inputId}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          handleFile(event.dataTransfer.files?.[0]);
        }}
        className="relative flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-white p-4 text-center transition-colors hover:border-brand-green"
      >
        <input
          id={inputId}
          type="file"
          accept="image/*"
          disabled={uploading}
          className="sr-only"
          onChange={(event) => {
            handleFile(event.target.files?.[0]);
            event.target.value = "";
          }}
        />
        {value ? (
          <img src={value} alt="" className="h-28 w-full max-w-sm rounded object-cover" />
        ) : (
          <div className="flex flex-col items-center gap-2 text-sm text-gray-500">
            {uploading ? (
              <Loader2 className="h-6 w-6 animate-spin text-brand-blue" aria-hidden />
            ) : (
              <UploadCloud className="h-7 w-7 text-gray-400" aria-hidden />
            )}
            <span>{uploading ? "Uploading image..." : "Upload image or drag and drop"}</span>
          </div>
        )}
      </label>
    </div>
  );
}

const AutomotiveProjectManager: React.FC<AutomotiveProjectManagerProps> = ({
  mode = "list",
  initialTalentSlug,
  initialProjectSlug,
}) => {
  const router = useRouter();
  const { permissions } = useAuth();
  const canViewProjects = permissions.includes("dashboard.automotive_project.view");
  const canCreateProjects = permissions.includes("dashboard.automotive_project.add");
  const canEditProjects = permissions.includes("dashboard.automotive_project.edit");
  const canDeleteProjects = permissions.includes("dashboard.automotive_project.delete");
  const [talents, setTalents] = useState<Talent[]>([]);
  const [cards, setCards] = useState<ProjectCard[]>([]);
  const [selectedTalentSlug, setSelectedTalentSlug] = useState(initialTalentSlug ?? "");
  const [project, setProject] = useState<PortfolioProjectDetail | null>(
    mode === "new" ? emptyProject() : null
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [uploadingImageKey, setUploadingImageKey] = useState<string | null>(null);
  const [updatingProjectKey, setUpdatingProjectKey] = useState<string | null>(null);
  const [deletingProjectKey, setDeletingProjectKey] = useState<string | null>(null);
  const [openMenuProjectKey, setOpenMenuProjectKey] = useState<string | null>(null);
  const [menuPosition, setMenuPosition] = useState<ActionsMenuPosition | null>(null);
  const [deleteContext, setDeleteContext] = useState<DeleteContext | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [skillInput, setSkillInput] = useState("");
  const [nameDropdownOpen, setNameDropdownOpen] = useState(false);

  const loadCards = useCallback(async () => {
    setLoading(true);
    setMessage(null);
    try {
      const talentList = await listTalentsClient();
      setTalents(talentList);
      setSelectedTalentSlug((current) => current || talentList[0]?.slug || "");

      const portfolios = await Promise.all(
        talentList.map(async (talent) => ({
          talent,
          portfolio: await getPortfolioForAdminClient(talent.slug),
        }))
      );

      const nextCards = portfolios.flatMap(({ talent, portfolio }) =>
        portfolio
          ? portfolio.projects.map((item) => ({ talent, portfolio, project: item }))
          : []
      );
      setCards(nextCards);
    } catch {
      setMessage("Could not load automotive project cards.");
    } finally {
      setLoading(false);
    }
  }, []);

  const loadEditor = useCallback(async () => {
    setLoading(true);
    setMessage(null);
    try {
      const talentList = await listTalentsClient();
      setTalents(talentList);

      if (mode === "new") {
        const defaultTalentSlug = initialTalentSlug ?? talentList[0]?.slug ?? "";
        setSelectedTalentSlug(defaultTalentSlug);
        setProject(emptyProject());
        return;
      }

      if (!initialTalentSlug || !initialProjectSlug) return;
      setSelectedTalentSlug(initialTalentSlug);

      const res = await fetch(getApi(initialTalentSlug, initialProjectSlug));
      if (res.ok) {
        const data = (await res.json()) as { project: PortfolioProjectDetail };
        setProject(hydrateProjectCoverVariants(data.project));
        return;
      }

      const portfolio = await getPortfolioForAdminClient(initialTalentSlug);
      const found = portfolio?.projects.find((item) => item.slug === initialProjectSlug);
      setProject(found ? hydrateProjectCoverVariants(found) : null);
    } catch {
      if (initialTalentSlug && initialProjectSlug) {
        const portfolio = await getPortfolioForAdminClient(initialTalentSlug);
        const found = portfolio?.projects.find((item) => item.slug === initialProjectSlug);
        setProject(found ? hydrateProjectCoverVariants(found) : null);
      }
    } finally {
      setLoading(false);
    }
  }, [initialProjectSlug, initialTalentSlug, mode]);

  useEffect(() => {
    if (mode === "list") void loadCards();
    else void loadEditor();
  }, [loadCards, loadEditor, mode]);

  const update = (patch: Partial<PortfolioProjectDetail>) => {
    setProject((current) => (current ? { ...current, ...patch } : current));
  };

  const coverVariants = project?.coverVariants ?? [];

  const updateCoverVariants = (variants: PortfolioCoverVariant[]) => {
    update({ coverVariants: variants });
  };

  const updateCoverVariant = (
    variantIndex: number,
    patch: Partial<PortfolioCoverVariant>
  ) => {
    const variants = [...coverVariants];
    variants[variantIndex] = { ...variants[variantIndex], ...patch };
    updateCoverVariants(variants);
  };

  const addSkillChip = () => {
    const value = skillInput.trim();
    if (!value || !project) return;
    
    const newSkills = value.split(',').map(s => s.trim()).filter(Boolean);
    const existingLower = new Set(project.skills.map(s => s.toLowerCase()));
    
    const skillsToAdd = newSkills.filter(s => {
      const lower = s.toLowerCase();
      if (existingLower.has(lower)) return false;
      existingLower.add(lower);
      return true;
    });

    if (skillsToAdd.length > 0) {
      update({ skills: [...project.skills, ...skillsToAdd] });
    }
    setSkillInput("");
  };

  const removeSkillChip = (index: number) => {
    if (!project) return;
    update({ skills: project.skills.filter((_, itemIndex) => itemIndex !== index) });
  };

  const uploadProjectImage = async (
    file: File,
    key: string,
    onUploaded: (imageUrl: string) => void
  ) => {
    setUploadingImageKey(key);
    setMessage(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      let res = await fetch("/api/dashboard/uploads/project-image", {
        method: "POST",
        body: formData,
      });
      let data = (await res.json().catch(() => null)) as
        | { imageUrl?: string; error?: string }
        | null;

      if (res.status === 401) {
        const refreshRes = await fetch("/api/v1/auth/refresh", {
          method: "POST",
          credentials: "include",
        });
        if (refreshRes.ok) {
          res = await fetch("/api/dashboard/uploads/project-image", {
            method: "POST",
            body: formData,
          });
          data = (await res.json().catch(() => null)) as
            | { imageUrl?: string; error?: string }
            | null;
        }
      }

      if (!res.ok || !data?.imageUrl) {
        throw new Error(data?.error ?? "Failed to upload image.");
      }

      onUploaded(data.imageUrl);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Failed to upload image.");
    } finally {
      setUploadingImageKey(null);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canEditProjects && mode === "edit") {
      setMessage("You do not have permission to edit projects.");
      return;
    }
    if (!canCreateProjects && mode === "new") {
      setMessage("You do not have permission to create projects.");
      return;
    }
    if (!project || !selectedTalentSlug) return;

    const nextProjectSlug = getProjectSlug(project);
    const nextProject = normalizeProjectForSave({
      ...project,
      slug: nextProjectSlug,
      coverAlt: project.coverAlt || project.title,
    });

    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch(getApi(selectedTalentSlug, nextProjectSlug), {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextProject),
      });

      if (!res.ok) {
        await savePortfolioProjectClient(selectedTalentSlug, nextProjectSlug, nextProject);
      }

      if (
        mode === "edit" &&
        initialTalentSlug &&
        initialProjectSlug &&
        (initialTalentSlug !== selectedTalentSlug || initialProjectSlug !== nextProjectSlug)
      ) {
        await deletePortfolioProjectClient(initialTalentSlug, initialProjectSlug);
      }

      toast.success(mode === "new" ? "Project created successfully." : "Project updated successfully.");
      router.push(ROUTES.dashboardAutomotive);
      router.refresh();
    } catch {
      try {
        await savePortfolioProjectClient(selectedTalentSlug, nextProjectSlug, nextProject);
        router.push(ROUTES.dashboardAutomotive);
        router.refresh();
      } catch {
        setMessage("Could not save. Check Firebase connection.");
      }
    } finally {
      setSaving(false);
    }
  };

  const performDeleteProject = async ({
    talentSlug,
    projectSlug,
    projectTitle,
    redirectAfterDelete,
  }: DeleteContext) => {
    if (redirectAfterDelete) {
      setDeleting(true);
    } else {
      setDeletingProjectKey(`${talentSlug}-${projectSlug}`);
      closeProjectMenu();
    }
    setMessage(null);
    try {
      const res = await fetch(getApi(talentSlug, projectSlug), { method: "DELETE" });
      if (!res.ok) {
        await deletePortfolioProjectClient(talentSlug, projectSlug);
      }
      toast.success(`${projectTitle} deleted successfully.`);
      if (redirectAfterDelete) {
        router.push(ROUTES.dashboardAutomotive);
        router.refresh();
      } else {
        await loadCards();
      }
    } catch {
      try {
        await deletePortfolioProjectClient(talentSlug, projectSlug);
        toast.success(`${projectTitle} deleted successfully.`);
        if (redirectAfterDelete) {
          router.push(ROUTES.dashboardAutomotive);
          router.refresh();
        } else {
          await loadCards();
        }
      } catch {
        setMessage("Could not delete project.");
      }
    } finally {
      setDeleteContext(null);
      if (redirectAfterDelete) {
        setDeleting(false);
      } else {
        setDeletingProjectKey(null);
      }
    }
  };

  const handleUpdateProjectStatus = async (
    talentSlug: string,
    currentProject: PortfolioProjectDetail,
    approvalStatus: ApprovalOption
  ) => {
    if (!canEditProjects) {
      setMessage("You do not have permission to update project status.");
      return;
    }
    const projectSlug = currentProject.slug;
    setUpdatingProjectKey(`${talentSlug}-${projectSlug}`);
    setMessage(null);
    try {
      const updates =
        approvalStatus === "hide"
          ? { hidden: true, moderationStatus: currentProject.moderationStatus ?? "pending" }
          : { hidden: false, moderationStatus: approvalStatus };
      const nextProject = normalizeProjectForSave({ ...currentProject, ...updates });
      const res = await fetch(getApi(talentSlug, projectSlug), {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextProject),
      });
      if (!res.ok) throw new Error("Failed");
      toast.success("Project status updated.");
      await loadCards();
    } catch {
      setMessage("Could not update project status.");
    } finally {
      setUpdatingProjectKey(null);
    }
  };

  const handleDeleteProjectFromList = async (
    talentSlug: string,
    currentProject: PortfolioProjectDetail
  ) => {
    if (!canDeleteProjects) {
      setMessage("You do not have permission to delete projects.");
      return;
    }
    setDeleteContext({
      talentSlug,
      projectSlug: currentProject.slug,
      projectTitle: currentProject.title,
      redirectAfterDelete: false,
    });
  };

  const closeProjectMenu = useCallback(() => {
    setOpenMenuProjectKey(null);
    setMenuPosition(null);
  }, []);

  useEffect(() => {
    if (!openMenuProjectKey) return;

    const handleWindowChange = () => closeProjectMenu();
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest("[data-project-actions-trigger]")) return;
      if (target.closest("[data-project-actions-menu]")) return;
      closeProjectMenu();
    };

    window.addEventListener("resize", handleWindowChange);
    window.addEventListener("scroll", handleWindowChange, true);
    window.addEventListener("mousedown", handlePointerDown);
    return () => {
      window.removeEventListener("resize", handleWindowChange);
      window.removeEventListener("scroll", handleWindowChange, true);
      window.removeEventListener("mousedown", handlePointerDown);
    };
  }, [closeProjectMenu, openMenuProjectKey]);

  useEffect(() => {
    if (!nameDropdownOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest("[data-name-dropdown-trigger]")) return;
      if (target.closest("[data-name-dropdown-menu]")) return;
      setNameDropdownOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setNameDropdownOpen(false);
    };

    window.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [nameDropdownOpen]);

  if (mode === "list") {
    if (!canViewProjects) {
      return (
        <div className="mx-auto w-full max-w-[1400px] rounded-xl border border-red-200 bg-red-50 p-6">
          <p className="text-sm font-semibold text-red-700">403</p>
          <p className="mt-1 text-sm text-red-700/80">
            You do not have permission to view automotive projects.
          </p>
        </div>
      );
    }

    return (
      <div className="mx-auto w-full max-w-[1400px]">
        <DashboardPageHeader
          title="Consulting Service"
          description="Open portfolio projects as cards. Each project is linked to a talent name and stored under that talent portfolio."
          onCreate={
            canCreateProjects ? () => router.push(`${ROUTES.dashboardAutomotive}/new`) : undefined
          }
          createLabel="Create new consulting service"
        />

        {message ? (
          <p className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-800">
            {message}
          </p>
        ) : null}

        {loading ? (
          <p className="rounded-xl border border-gray-200 bg-white p-8 text-sm text-gray-500 shadow-sm">
            Loading project cards...
          </p>
        ) : cards.length > 0 ? (
          <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="overflow-x-auto overflow-y-visible">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                  <tr>
                    <th className="px-4 py-2.5 text-left font-semibold">Project</th>
                    <th className="px-4 py-2.5 text-left font-semibold">Talent</th>
                    <th className="px-4 py-2.5 text-left font-semibold">Caption</th>
                    <th className="px-4 py-2.5 text-left font-semibold">Skills</th>
                    <th className="px-4 py-2.5 text-left font-semibold">Approval</th>
                    <th className="px-4 py-2.5 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {cards.map(({ talent, project }) => (
                    <tr key={`${talent.slug}-${project.slug}`} className="align-top">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {project.coverImage ? (
                            <img
                              src={project.coverImage}
                              alt={project.coverAlt || project.title}
                              className="h-12 w-16 rounded object-cover"
                            />
                          ) : (
                            <div className="flex h-12 w-16 items-center justify-center rounded bg-gray-100 text-[10px] text-gray-400">
                              No image
                            </div>
                          )}
                          <div>
                            <p className="font-semibold text-gray-900">{project.title}</p>
                            <p className="text-xs text-gray-500">{project.slug}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-700">{talent.name}</td>
                      <td className="max-w-[280px] px-4 py-3 text-gray-600">
                        <p className="line-clamp-2">{project.caption || "—"}</p>
                      </td>
                      <td className="max-w-[260px] px-4 py-3 text-gray-600">
                        <p className="line-clamp-2">{project.skills.join(", ") || "—"}</p>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={getProjectApprovalOption(project)}
                          disabled={
                            updatingProjectKey === `${talent.slug}-${project.slug}` ||
                            !canEditProjects
                          }
                          onChange={(e) =>
                            void handleUpdateProjectStatus(
                              talent.slug,
                              project,
                              e.target.value as ApprovalOption
                            )
                          }
                          className="rounded-md border border-gray-200 bg-white px-3 py-1.5 pr-10 text-sm"
                        >
                          <option value="approved">Approved</option>
                          <option value="rejected">Rejected</option>
                          <option value="pending">Pending</option>
                          <option value="hide">Hide</option>
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end">
                          <div className="relative">
                            <button
                              type="button"
                              data-project-actions-trigger
                              onClick={(event) => {
                                const projectKey = `${talent.slug}-${project.slug}`;
                                if (openMenuProjectKey === projectKey) {
                                  closeProjectMenu();
                                  return;
                                }
                                const rect = event.currentTarget.getBoundingClientRect();
                                const menuWidth = 176;
                                const menuHeight = 148;
                                const top = Math.min(
                                  window.innerHeight - menuHeight - 8,
                                  rect.bottom + 8
                                );
                                const left = Math.min(
                                  window.innerWidth - menuWidth - 8,
                                  Math.max(8, rect.right - menuWidth)
                                );
                                setMenuPosition({ top: Math.max(8, top), left });
                                setOpenMenuProjectKey(projectKey);
                              }}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-gray-200 text-gray-600 hover:bg-gray-50"
                              aria-label="Open actions"
                            >
                              <MoreVertical className="h-4 w-4" aria-hidden />
                            </button>
                            {openMenuProjectKey === `${talent.slug}-${project.slug}` &&
                            menuPosition ? (
                              <div
                                data-project-actions-menu
                                className="fixed z-70 w-44 rounded-md border border-gray-200 bg-white py-1 shadow-lg"
                                style={{ top: menuPosition.top, left: menuPosition.left }}
                              >
                                {canEditProjects ? (
                                  <Link
                                    href={`${ROUTES.dashboardAutomotive}/${talent.slug}/${project.slug}/edit`}
                                    onClick={closeProjectMenu}
                                    className="flex items-center gap-2 px-3 py-2 text-xs text-gray-700 hover:bg-gray-50"
                                  >
                                    <Pencil className="h-3.5 w-3.5" aria-hidden />
                                    Edit
                                  </Link>
                                ) : null}
                                {canDeleteProjects ? (
                                  <button
                                    type="button"
                                    disabled={deletingProjectKey === `${talent.slug}-${project.slug}`}
                                    onClick={() =>
                                      void handleDeleteProjectFromList(talent.slug, project)
                                    }
                                    className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs text-red-700 hover:bg-red-50 disabled:opacity-50"
                                  >
                                    {deletingProjectKey === `${talent.slug}-${project.slug}` ? (
                                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
                                    ) : (
                                      <Trash2 className="h-3.5 w-3.5" aria-hidden />
                                    )}
                                    Delete
                                  </button>
                                ) : null}
                                <Link
                                  href={getProjectHref("digital-marketing", talent.slug, project.slug)}
                                  target="_blank"
                                  onClick={closeProjectMenu}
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
          </div>
        ) : (
          <div className="rounded-xl border border-gray-200 bg-white p-8 text-sm text-gray-500 shadow-sm">
            No projects found. Create a new project to add the first card.
          </div>
        )}
      </div>
    );
  }

  if (loading) {
    return <p className="text-sm text-gray-500">Loading project editor...</p>;
  }

  if (mode === "new" && !canCreateProjects) {
    return (
      <div className="mx-auto w-full max-w-[1400px] rounded-xl border border-red-200 bg-red-50 p-6">
        <p className="text-sm font-semibold text-red-700">403</p>
        <p className="mt-1 text-sm text-red-700/80">
          You do not have permission to create automotive projects.
        </p>
      </div>
    );
  }

  if (mode === "edit" && !canEditProjects) {
    return (
      <div className="mx-auto w-full max-w-[1400px] rounded-xl border border-red-200 bg-red-50 p-6">
        <p className="text-sm font-semibold text-red-700">403</p>
        <p className="mt-1 text-sm text-red-700/80">
          You do not have permission to edit automotive projects.
        </p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="mx-auto w-full max-w-[1400px] space-y-3">
        <button
          type="button"
          onClick={() => router.push(ROUTES.dashboardAutomotive)}
          className="text-sm font-semibold text-brand-blue hover:underline"
        >
          Back to Consulting Service
        </button>
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-800">
          Project not found.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1400px]">
      <div className="mb-6">
        <button
          type="button"
          onClick={() => router.push(ROUTES.dashboardAutomotive)}
          className="text-sm font-semibold text-brand-blue hover:underline"
        >
          Back to Consulting Service
        </button>
      </div>

      <DashboardPageHeader
        title={mode === "new" ? "Create Consulting Service" : "Edit Consulting Service"}
        description="Select the talent name first. The project is saved under that talent portfolio as the owner."
      />

      {message ? (
        <p className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-800">
          {message}
        </p>
      ) : null}

      <form onSubmit={handleSave} className="space-y-6">
        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-gray-900">Project details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Name</span>
              <div className="relative mt-1">
                <button
                  type="button"
                  data-name-dropdown-trigger
                  onClick={() => setNameDropdownOpen((open) => !open)}
                  className="flex h-11 w-full items-center justify-between rounded-md border border-gray-200 bg-white px-3 text-sm"
                >
                  <span className={selectedTalentSlug ? "text-gray-900" : "text-gray-400"}>
                    {talents.find((talent) => talent.slug === selectedTalentSlug)?.name ??
                      "Select talent name"}
                  </span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-gray-400" />
                </button>
                {nameDropdownOpen ? (
                  <ul
                    data-name-dropdown-menu
                    className="absolute z-10 mt-1 max-h-60 w-full overflow-y-auto rounded-md border border-gray-200 bg-white py-1 text-sm shadow-lg"
                  >
                    {talents.map((talent) => (
                      <li key={talent.slug}>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedTalentSlug(talent.slug);
                            setNameDropdownOpen(false);
                          }}
                          className={`block w-full px-3 py-2 text-left hover:bg-gray-50 ${
                            talent.slug === selectedTalentSlug
                              ? "bg-gray-50 font-medium text-gray-900"
                              : "text-gray-700"
                          }`}
                        >
                          {talent.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </label>
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Title</span>
              <input
                value={project.title}
                onChange={(e) => update({ title: e.target.value })}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
                required
              />
            </label>
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Approval status</span>
              <select
                value={getProjectApprovalOption(project)}
                disabled={!canEditProjects}
                onChange={(e) => {
                  const value = e.target.value as ApprovalOption;
                  update({
                    moderationStatus:
                      value === "hide" ? project.moderationStatus ?? "pending" : value,
                    hidden: value === "hide",
                  });
                }}
                className="mt-1 h-11 w-full rounded-md border border-gray-200 bg-white px-3 pr-10 text-sm"
              >
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="pending">Pending</option>
                <option value="hide">Hide</option>
              </select>
            </label>
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Slug</span>
              <input
                value={getProjectSlug(project)}
                disabled
                className="mt-1 w-full rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-500"
              />
            </label>
          </div>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Cover images & content</h2>
              <p className="mt-1 text-sm text-gray-500">
                Each cover has its own description sections and gallery. Visitors pick a cover on
                the project page to see that content.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                updateCoverVariants([
                  ...coverVariants,
                  emptyCoverVariant({ coverAlt: project.title }),
                ])
              }
              className="inline-flex items-center gap-1 rounded-md bg-brand-green px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-green-dark"
            >
              <Plus className="h-4 w-4" aria-hidden />
              Add cover
            </button>
          </div>

          <div className="mb-6 rounded-lg border border-gray-100 bg-white p-4">
            <span className="text-sm font-medium text-gray-700">Skills</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.skills.map((skill, index) => (
                <span
                  key={`${skill}-${index}`}
                  className="inline-flex items-center gap-1 rounded-full border border-gray-200 bg-white px-3 py-1 text-xs text-gray-700"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkillChip(index)}
                    className="text-gray-400 hover:text-red-600"
                    aria-label={`Remove ${skill}`}
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </span>
              ))}
            </div>
            <div className="mt-2 flex items-center gap-2">
              <input
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addSkillChip();
                  }
                }}
                placeholder="Type a skill and click +"
                className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
              />
              <button
                type="button"
                onClick={addSkillChip}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-brand-green text-white hover:bg-brand-green-dark"
                aria-label="Add skill"
              >
                <Plus className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </div>

          <div className="space-y-8">
            {coverVariants.map((variant, variantIndex) => (
              <div
                key={variant.id}
                className="rounded-xl border-2 border-gray-100 bg-gray-50/50 p-5"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-gray-900">
                    Cover {variantIndex + 1}
                    {variantIndex === 0 ? (
                      <span className="ml-2 text-xs font-normal text-gray-500">
                        (shown on project cards)
                      </span>
                    ) : null}
                  </h3>
                  {coverVariants.length > 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        void deleteUploadedProjectImage(variant.coverImage);
                        variant.images.forEach((image) => {
                          void deleteUploadedProjectImage(image.full || image.thumb);
                        });
                        updateCoverVariants(
                          coverVariants.filter((_, itemIndex) => itemIndex !== variantIndex)
                        );
                      }}
                      className="inline-flex items-center gap-1 text-sm font-medium text-red-700 hover:underline"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden />
                      Remove cover
                    </button>
                  ) : null}
                </div>

                <div className="space-y-4">
                  <ImageUploadDropzone
                    label="Cover image"
                    idSuffix={`cover-${variant.id}`}
                    value={variant.coverImage}
                    uploading={uploadingImageKey === `cover-${variant.id}`}
                    onUpload={(file) =>
                      void uploadProjectImage(file, `cover-${variant.id}`, (imageUrl) =>
                        updateCoverVariant(variantIndex, {
                          coverImage: imageUrl,
                          coverAlt: variant.coverAlt || project.title,
                        })
                      )
                    }
                    onRemove={() => {
                      void deleteUploadedProjectImage(variant.coverImage);
                      updateCoverVariant(variantIndex, { coverImage: "" });
                    }}
                  />

                  <label className="block text-sm">
                    <span className="font-medium text-gray-700">Cover alt text</span>
                    <input
                      value={variant.coverAlt}
                      onChange={(e) =>
                        updateCoverVariant(variantIndex, { coverAlt: e.target.value })
                      }
                      className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                    />
                  </label>

                  <label className="block text-sm">
                    <span className="font-medium text-gray-700">Caption (blue bar)</span>
                    <input
                      value={variant.caption ?? ""}
                      onChange={(e) =>
                        updateCoverVariant(variantIndex, { caption: e.target.value })
                      }
                      className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                    />
                  </label>
                </div>

                <div className="mt-6 border-t border-gray-200 pt-6">
                  <div className="mb-3 flex items-center justify-between">
                    <h4 className="text-sm font-bold text-gray-900">Description sections</h4>
                    <button
                      type="button"
                      onClick={() =>
                        updateCoverVariant(variantIndex, {
                          descriptionSections: [
                            ...variant.descriptionSections,
                            emptySection(),
                          ],
                        })
                      }
                      className="inline-flex items-center gap-1 text-sm font-semibold text-brand-blue hover:underline"
                    >
                      <Plus className="h-4 w-4" aria-hidden />
                      Add section
                    </button>
                  </div>
                  <div className="space-y-4">
                    {variant.descriptionSections.map((section, sectionIndex) => (
                      <div
                        key={`${variant.id}-section-${sectionIndex}`}
                        className="rounded-lg border border-gray-100 bg-white p-4"
                      >
                        <div className="mb-2 flex justify-end">
                          <button
                            type="button"
                            onClick={() =>
                              updateCoverVariant(variantIndex, {
                                descriptionSections: variant.descriptionSections.filter(
                                  (_, itemIndex) => itemIndex !== sectionIndex
                                ),
                              })
                            }
                            className="text-gray-400 hover:text-red-600"
                            aria-label="Remove section"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                        <label className="mb-2 block text-sm">
                          <span className="font-medium text-gray-700">Heading</span>
                          <input
                            value={section.heading}
                            onChange={(e) => {
                              const descriptionSections = [...variant.descriptionSections];
                              descriptionSections[sectionIndex] = {
                                ...section,
                                heading: e.target.value,
                              };
                              updateCoverVariant(variantIndex, { descriptionSections });
                            }}
                            className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
                          />
                        </label>
                        <label className="block text-sm">
                          <span className="font-medium text-gray-700">Body</span>
                          <textarea
                            rows={3}
                            value={section.body}
                            onChange={(e) => {
                              const descriptionSections = [...variant.descriptionSections];
                              descriptionSections[sectionIndex] = {
                                ...section,
                                body: e.target.value,
                              };
                              updateCoverVariant(variantIndex, { descriptionSections });
                            }}
                            className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
                          />
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-gray-200 pt-6">
                  <div className="mb-3 flex items-center justify-between">
                    <h4 className="text-sm font-bold text-gray-900">Gallery images</h4>
                    <button
                      type="button"
                      onClick={() =>
                        updateCoverVariant(variantIndex, {
                          images: [...variant.images, emptyImage()],
                        })
                      }
                      className="inline-flex items-center gap-1 text-sm font-semibold text-brand-blue hover:underline"
                    >
                      <Plus className="h-4 w-4" aria-hidden />
                      Add image
                    </button>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    {variant.images.map((image, imageIndex) => (
                      <div
                        key={`${variant.id}-gallery-${imageIndex}`}
                        className="rounded-lg border border-gray-100 bg-white p-4"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-3">
                            <p className="text-sm font-semibold text-gray-800">
                              Image {imageIndex + 1}
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                void deleteUploadedProjectImage(image.full || image.thumb);
                                updateCoverVariant(variantIndex, {
                                  images: variant.images.filter(
                                    (_, itemIndex) => itemIndex !== imageIndex
                                  ),
                                });
                              }}
                              className="text-gray-400 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden />
                            </button>
                          </div>
                          <input
                            placeholder="Alt text"
                            value={image.alt}
                            onChange={(e) => {
                              const images = [...variant.images];
                              images[imageIndex] = { ...image, alt: e.target.value };
                              updateCoverVariant(variantIndex, { images });
                            }}
                            className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
                          />
                          <ImageUploadDropzone
                            label="Gallery image"
                            idSuffix={`gallery-${variant.id}-${imageIndex}`}
                            value={image.full || image.thumb}
                            uploading={
                              uploadingImageKey === `gallery-${variant.id}-${imageIndex}`
                            }
                            onUpload={(file) =>
                              void uploadProjectImage(
                                file,
                                `gallery-${variant.id}-${imageIndex}`,
                                (imageUrl) => {
                                  const images = [...variant.images];
                                  images[imageIndex] = {
                                    ...image,
                                    thumb: imageUrl,
                                    full: imageUrl,
                                  };
                                  updateCoverVariant(variantIndex, { images });
                                }
                              )
                            }
                            onRemove={() => {
                              void deleteUploadedProjectImage(image.full || image.thumb);
                              const images = [...variant.images];
                              images[imageIndex] = { ...image, thumb: "", full: "" };
                              updateCoverVariant(variantIndex, { images });
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            disabled={saving || Boolean(uploadingImageKey) || (mode === "edit" ? !canEditProjects : !canCreateProjects)}
            className="inline-flex items-center gap-2 rounded-md bg-brand-blue px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-blue-darker disabled:opacity-50"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
            {uploadingImageKey ? "Uploading image..." : saving ? "Saving..." : "Save to database"}
          </button>
          {mode === "edit" && canDeleteProjects ? (
            <button
              type="button"
              disabled={deleting}
              onClick={() => {
                if (!initialTalentSlug || !initialProjectSlug) return;
                setDeleteContext({
                  talentSlug: initialTalentSlug,
                  projectSlug: initialProjectSlug,
                  projectTitle: project.title || "Project",
                  redirectAfterDelete: true,
                });
              }}
              className="inline-flex items-center gap-2 rounded-md border border-red-200 px-6 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"
            >
              {deleting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              ) : (
                <Trash2 className="h-4 w-4" aria-hidden />
              )}
              {deleting ? "Deleting..." : "Delete project"}
            </button>
          ) : null}
        </div>
      </form>
      {deleteContext ? (
        <div className="fixed inset-0 z-70 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl">
            <h3 className="text-base font-semibold text-gray-900">Delete project?</h3>
            <p className="mt-2 text-sm text-gray-600">
              This will permanently remove <span className="font-semibold">{deleteContext.projectTitle}</span> from Firestore.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteContext(null)}
                className="rounded-md border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void performDeleteProject(deleteContext)}
                disabled={deleting || Boolean(deletingProjectKey)}
                className="inline-flex items-center gap-2 rounded-md bg-red-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
              >
                {deleting || deletingProjectKey ? (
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

export default AutomotiveProjectManager;
