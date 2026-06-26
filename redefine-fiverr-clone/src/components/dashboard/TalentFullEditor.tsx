"use client";

import React, { useState } from "react";
import { Loader2, Trash2, UploadCloud } from "lucide-react";
import type { Talent, Project, WorkExperience } from "@/lib/talents-data";
import { saveTalentClient } from "@/lib/firebase/dashboard-talents-client";
import { TALENT_FIELD_SCHEMA } from "@/lib/talent-field-schema";
import type { TalentFullEditorProps, Tab } from "@/types";
import CategorySubCategoryFields from "@/components/dashboard/CategorySubCategoryFields";

const TalentFullEditor: React.FC<TalentFullEditorProps> = ({
  talent: initial,
  onCancel,
  onSaved,
}) => {
  const [talent, setTalent] = useState<Talent>(initial);
  const [tab, setTab] = useState<Tab>("profile");
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const save = async () => {
    if (uploadingImage) {
      setError("Please wait until the profile image upload finishes.");
      return;
    }

    setSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/dashboard/talents/${talent.slug}/full`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(talent),
      });
      if (!res.ok) {
        const saved = await saveTalentClient(talent);
        onSaved(saved);
        return;
      }
      const data = (await res.json()) as { talent: Talent };
      onSaved(data.talent);
    } catch {
      try {
        const saved = await saveTalentClient(talent);
        onSaved(saved);
      } catch {
        setError("Could not save to database.");
      }
    } finally {
      setSaving(false);
    }
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: "profile", label: "Profile" },
    { id: "projects", label: "Project history" },
    { id: "experience", label: "Work experience" },
    { id: "education", label: "Education & certs" },
    { id: "skills", label: "Skills" },
  ];

  return (
    <div className="mb-8 rounded-xl border border-brand-blue/30 bg-white shadow-sm">
      <div className="border-b border-gray-100 px-6 py-4">
        <h2 className="text-lg font-bold text-gray-900">Edit — {talent.name}</h2>
        <p className="mt-1 text-xs text-gray-500">
          All fields save to Firestore and power the public profile at{" "}
          <code className="rounded bg-gray-100 px-1">/categories/digital-marketing/{talent.slug}</code>
        </p>
      </div>

      <details className="border-b border-gray-100 px-6 py-3">
        <summary className="cursor-pointer text-sm font-medium text-brand-blue">
          Field schema (what is stored in DB)
        </summary>
        <ul className="mt-2 space-y-2 text-xs text-gray-600">
          {TALENT_FIELD_SCHEMA.map((g) => (
            <li key={g.group}>
              <strong className="text-gray-800">{g.group}:</strong> {g.fields.join(", ")}
            </li>
          ))}
        </ul>
      </details>

      <div className="flex flex-wrap gap-1 border-b border-gray-100 px-4 pt-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-t-md px-4 py-2 text-sm font-medium ${
              tab === t.id
                ? "border border-b-white border-gray-200 bg-white text-brand-blue"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="space-y-4 p-6">
        {error ? <p className="text-sm text-red-600">{error}</p> : null}

        {tab === "profile" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" value={talent.name} onChange={(v) => setTalent({ ...talent, name: v })} />
            <Field label="Title" value={talent.title} onChange={(v) => setTalent({ ...talent, title: v })} />
            <Field
              label="Verified expert area"
              value={talent.expertArea}
              onChange={(v) => setTalent({ ...talent, expertArea: v })}
            />
            <Field
              label="City / state"
              value={talent.cityState}
              onChange={(v) => setTalent({ ...talent, cityState: v })}
            />
            <Field
              label="Company"
              value={talent.company ?? ""}
              onChange={(v) => setTalent({ ...talent, company: v })}
            />
            <Field
              label="Member since"
              value={talent.memberSince}
              onChange={(v) => setTalent({ ...talent, memberSince: v })}
            />
            <ProfileImageEditor
              image={talent.image}
              uploading={uploadingImage}
              onUpload={async (file) => {
                setUploadingImage(true);
                setError(null);
                try {
                  const formData = new FormData();
                  formData.append("file", file);
                  const res = await fetch("/api/dashboard/uploads/talent-image", {
                    method: "POST",
                    body: formData,
                  });
                  const data = (await res.json().catch(() => null)) as
                    | { imageUrl?: string; error?: string }
                    | null;

                  if (!res.ok || !data?.imageUrl) {
                    throw new Error(data?.error ?? "Failed to upload image.");
                  }

                  setTalent((current) => ({ ...current, image: data.imageUrl ?? "" }));
                } catch (error) {
                  setError(error instanceof Error ? error.message : "Failed to upload image.");
                } finally {
                  setUploadingImage(false);
                }
              }}
              onRemove={() => setTalent({ ...talent, image: "" })}
            />
            <label className="block text-sm sm:col-span-2">
              <span className="font-medium text-gray-700">List card description</span>
              <textarea
                rows={2}
                value={talent.description}
                onChange={(e) => setTalent({ ...talent, description: e.target.value })}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm sm:col-span-2">
              <span className="font-medium text-gray-700">Bio (full profile)</span>
              <textarea
                rows={4}
                value={talent.fullBio}
                onChange={(e) => setTalent({ ...talent, fullBio: e.target.value })}
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm sm:col-span-2">
              <span className="font-medium text-gray-700">Expertise chips (comma-separated)</span>
              <textarea
                rows={2}
                value={talent.skills.join(", ")}
                onChange={(e) =>
                  setTalent({
                    ...talent,
                    skills: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                  })
                }
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm sm:col-span-2">
              <span className="font-medium text-gray-700">Expertise tags (comma-separated)</span>
              <textarea
                rows={2}
                value={talent.expertiseTags.join(", ")}
                onChange={(e) =>
                  setTalent({
                    ...talent,
                    expertiseTags: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                  })
                }
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm">
              <span className="font-medium text-gray-700">Approval status</span>
              <select
                value={talent.hidden ? "hide" : (talent.moderationStatus ?? "pending")}
                onChange={(e) =>
                  setTalent({
                    ...talent,
                    moderationStatus:
                      e.target.value === "hide"
                        ? talent.moderationStatus ?? "pending"
                        : (e.target.value as "pending" | "approved" | "rejected"),
                    hidden: e.target.value === "hide",
                  })
                }
                className="mt-1 h-10 w-full rounded-md border border-gray-200 bg-white px-3 text-sm"
              >
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="pending">Pending</option>
                <option value="hide">Hide</option>
              </select>
            </label>
            <div className="sm:col-span-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <CategorySubCategoryFields
                categorySlug={talent.categorySlugs?.[0] ?? ""}
                subCategorySlug={talent.subCategorySlug ?? ""}
                onCategorySlugChange={(slug) =>
                  setTalent((current) => ({
                    ...current,
                    categorySlugs: slug ? [slug] : [],
                  }))
                }
                onSubCategorySlugChange={(slug) =>
                  setTalent((current) => ({
                    ...current,
                    subCategorySlug: slug || undefined,
                  }))
                }
                onError={setError}
                onSuccess={() => setError(null)}
              />
            </div>
          </div>
        )}

        {tab === "projects" && (
          <ProjectEditor
            projects={talent.projects}
            onChange={(projects) => setTalent({ ...talent, projects })}
          />
        )}

        {tab === "experience" && (
          <ExperienceEditor
            items={talent.workExperience}
            onChange={(workExperience) => setTalent({ ...talent, workExperience })}
          />
        )}

        {tab === "education" && (
          <div className="space-y-6">
            <SectionList
              title="Education"
              items={(talent.education ?? []).map((e) => `${e.degree}|${e.school}|${e.period}`)}
              onAdd={() =>
                setTalent({
                  ...talent,
                  education: [
                    ...(talent.education ?? []),
                    { degree: "", school: "", period: "" },
                  ],
                })
              }
              onDelete={(index) =>
                setTalent({
                  ...talent,
                  education: (talent.education ?? []).filter((_, i) => i !== index),
                })
              }
              renderItem={(i) => {
                const e = talent.education![i];
                return (
                  <div className="grid gap-2 sm:grid-cols-3">
                    <input
                      placeholder="Degree"
                      value={e.degree}
                      onChange={(ev) => {
                        const education = [...(talent.education ?? [])];
                        education[i] = { ...e, degree: ev.target.value };
                        setTalent({ ...talent, education });
                      }}
                      className="rounded border px-2 py-1 text-sm"
                    />
                    <input
                      placeholder="School"
                      value={e.school}
                      onChange={(ev) => {
                        const education = [...(talent.education ?? [])];
                        education[i] = { ...e, school: ev.target.value };
                        setTalent({ ...talent, education });
                      }}
                      className="rounded border px-2 py-1 text-sm sm:col-span-2"
                    />
                    <input
                      placeholder="Period"
                      value={e.period}
                      onChange={(ev) => {
                        const education = [...(talent.education ?? [])];
                        education[i] = { ...e, period: ev.target.value };
                        setTalent({ ...talent, education });
                      }}
                      className="rounded border px-2 py-1 text-sm"
                    />
                  </div>
                );
              }}
            />
            <SectionList
              title="Certifications"
              items={(talent.certifications ?? []).map((c) => c.title)}
              onAdd={() =>
                setTalent({
                  ...talent,
                  certifications: [
                    ...(talent.certifications ?? []),
                    { title: "", institution: "", period: "" },
                  ],
                })
              }
              onDelete={(index) =>
                setTalent({
                  ...talent,
                  certifications: (talent.certifications ?? []).filter((_, i) => i !== index),
                })
              }
              renderItem={(i) => {
                const c = talent.certifications![i];
                return (
                  <div className="grid gap-2 sm:grid-cols-3">
                    <input
                      placeholder="Title"
                      value={c.title}
                      onChange={(ev) => {
                        const certifications = [...(talent.certifications ?? [])];
                        certifications[i] = { ...c, title: ev.target.value };
                        setTalent({ ...talent, certifications });
                      }}
                      className="rounded border px-2 py-1 text-sm sm:col-span-2"
                    />
                    <input
                      placeholder="Institution"
                      value={c.institution}
                      onChange={(ev) => {
                        const certifications = [...(talent.certifications ?? [])];
                        certifications[i] = { ...c, institution: ev.target.value };
                        setTalent({ ...talent, certifications });
                      }}
                      className="rounded border px-2 py-1 text-sm"
                    />
                    <input
                      placeholder="Period"
                      value={c.period}
                      onChange={(ev) => {
                        const certifications = [...(talent.certifications ?? [])];
                        certifications[i] = { ...c, period: ev.target.value };
                        setTalent({ ...talent, certifications });
                      }}
                      className="rounded border px-2 py-1 text-sm"
                    />
                  </div>
                );
              }}
            />
          </div>
        )}

        {tab === "skills" && (
          <SkillsCategoriesEditor
            categories={talent.skillsCategories ?? []}
            onChange={(skillsCategories) => setTalent({ ...talent, skillsCategories })}
          />
        )}
      </div>

      <div className="flex gap-2 border-t border-gray-100 px-6 py-4">
        <button
          type="button"
          onClick={save}
          disabled={saving || uploadingImage}
          className="rounded-md bg-brand-blue px-5 py-2 text-sm font-semibold text-white hover:bg-brand-blue-darker disabled:opacity-50"
        >
          {uploadingImage ? "Uploading image..." : saving ? "Saving..." : "Save full profile to database"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-md border border-gray-200 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

function Field({
  label,
  value,
  onChange,
  className = "",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  className?: string;
}) {
  return (
    <label className={`block text-sm ${className}`}>
      <span className="font-medium text-gray-700">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
      />
    </label>
  );
}

function ProfileImageEditor({
  image,
  uploading,
  onUpload,
  onRemove,
}: {
  image: string;
  uploading: boolean;
  onUpload: (file: File) => void;
  onRemove: () => void;
}) {
  const fallbackImage = "https://picsum.photos/seed/profile-image-placeholder/300/300";
  const displayImage = image || fallbackImage;

  const handleFile = (file?: File) => {
    if (file) onUpload(file);
  };

  return (
    <div className="sm:col-span-2">
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-gray-700">Profile image</span>
        {image ? (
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
        htmlFor="profile-image-upload"
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          handleFile(event.dataTransfer.files?.[0]);
        }}
        className="grid cursor-pointer gap-4 rounded-lg border-2 border-dashed border-gray-300 bg-white p-4 transition-colors hover:border-brand-green sm:grid-cols-[140px_1fr]"
      >
        <input
          id="profile-image-upload"
          type="file"
          accept="image/*"
          disabled={uploading}
          className="sr-only"
          onChange={(event) => {
            handleFile(event.target.files?.[0]);
            event.target.value = "";
          }}
        />
        <img
          src={displayImage}
          alt=""
          className="h-32 w-32 rounded-md border border-gray-200 object-cover"
        />
        <div className="flex min-h-32 flex-col items-center justify-center rounded-md bg-gray-50 px-4 text-center text-sm text-gray-500">
          {uploading ? (
            <Loader2 className="mb-2 h-6 w-6 animate-spin text-brand-blue" aria-hidden />
          ) : (
            <UploadCloud className="mb-2 h-7 w-7 text-gray-400" aria-hidden />
          )}
          <span>{uploading ? "Uploading image..." : "Upload image or drag and drop"}</span>
          <span className="mt-1 text-xs text-gray-400">Existing image is shown on the left.</span>
        </div>
      </label>
    </div>
  );
}

function ProjectEditor({
  projects,
  onChange,
}: {
  projects: Project[];
  onChange: (p: Project[]) => void;
}) {
  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={() =>
          onChange([...projects, { title: "", description: "", longDescription: [] }])
        }
        className="text-sm font-semibold text-brand-blue hover:underline"
      >
        + Add project
      </button>
      {projects.map((p, i) => (
        <div key={i} className="rounded-lg border border-gray-100 bg-gray-50 p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-gray-800">Project {i + 1}</p>
            <button
              type="button"
              onClick={() => onChange(projects.filter((_, index) => index !== i))}
              className="inline-flex items-center gap-1 rounded-md border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden />
              Delete
            </button>
          </div>
          <input
            placeholder="Title"
            value={p.title}
            onChange={(e) => {
              const next = [...projects];
              next[i] = { ...p, title: e.target.value };
              onChange(next);
            }}
            className="mb-2 w-full rounded border px-2 py-1 text-sm font-semibold"
          />
          <input
            placeholder="URL (optional)"
            value={p.url ?? ""}
            onChange={(e) => {
              const next = [...projects];
              next[i] = { ...p, url: e.target.value };
              onChange(next);
            }}
            className="mb-2 w-full rounded border px-2 py-1 text-sm"
          />
          <textarea
            placeholder="Short description"
            rows={2}
            value={p.description}
            onChange={(e) => {
              const next = [...projects];
              next[i] = { ...p, description: e.target.value };
              onChange(next);
            }}
            className="mb-2 w-full rounded border px-2 py-1 text-sm"
          />
          <textarea
            placeholder="Long description paragraphs (separate with blank line)"
            rows={5}
            value={(p.longDescription ?? []).join("\n\n")}
            onChange={(e) => {
              const next = [...projects];
              next[i] = {
                ...p,
                longDescription: e.target.value.split(/\n\n+/).filter(Boolean),
              };
              onChange(next);
            }}
            className="w-full rounded border px-2 py-1 text-sm"
          />
        </div>
      ))}
    </div>
  );
}

function ExperienceEditor({
  items,
  onChange,
}: {
  items: WorkExperience[];
  onChange: (w: WorkExperience[]) => void;
}) {
  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={() =>
          onChange([...items, { role: "", company: "", period: "", bullets: [] }])
        }
        className="text-sm font-semibold text-brand-blue hover:underline"
      >
        + Add role
      </button>
      {items.map((w, i) => (
        <div key={i} className="rounded-lg border border-gray-100 bg-gray-50 p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-gray-800">Role {i + 1}</p>
            <button
              type="button"
              onClick={() => onChange(items.filter((_, index) => index !== i))}
              className="inline-flex items-center gap-1 rounded-md border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden />
              Delete
            </button>
          </div>
          <div className="mb-2 grid gap-2 sm:grid-cols-3">
            <input
              placeholder="Role"
              value={w.role}
              onChange={(e) => {
                const next = [...items];
                next[i] = { ...w, role: e.target.value };
                onChange(next);
              }}
              className="rounded border px-2 py-1 text-sm"
            />
            <input
              placeholder="Company"
              value={w.company}
              onChange={(e) => {
                const next = [...items];
                next[i] = { ...w, company: e.target.value };
                onChange(next);
              }}
              className="rounded border px-2 py-1 text-sm"
            />
            <input
              placeholder="Period"
              value={w.period}
              onChange={(e) => {
                const next = [...items];
                next[i] = { ...w, period: e.target.value };
                onChange(next);
              }}
              className="rounded border px-2 py-1 text-sm"
            />
          </div>
          <textarea
            placeholder="Bullets (one per line)"
            rows={4}
            value={w.bullets.join("\n")}
            onChange={(e) => {
              const next = [...items];
              next[i] = {
                ...w,
                bullets: e.target.value.split("\n").map((b) => b.trim()).filter(Boolean),
              };
              onChange(next);
            }}
            className="w-full rounded border px-2 py-1 text-sm"
          />
        </div>
      ))}
    </div>
  );
}

function SkillsCategoriesEditor({
  categories,
  onChange,
}: {
  categories: { title: string; skills: string[] }[];
  onChange: (c: { title: string; skills: string[] }[]) => void;
}) {
  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={() => onChange([...categories, { title: "", skills: [] }])}
        className="text-sm font-semibold text-brand-blue hover:underline"
      >
        + Add skill group
      </button>
      {categories.map((cat, i) => (
        <div key={i} className="rounded-lg border border-gray-100 p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-gray-800">Skill group {i + 1}</p>
            <button
              type="button"
              onClick={() => onChange(categories.filter((_, index) => index !== i))}
              className="inline-flex items-center gap-1 rounded-md border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden />
              Delete
            </button>
          </div>
          <input
            placeholder="Group title (e.g. Tools)"
            value={cat.title}
            onChange={(e) => {
              const next = [...categories];
              next[i] = { ...cat, title: e.target.value };
              onChange(next);
            }}
            className="mb-2 w-full rounded border px-2 py-1 text-sm font-semibold"
          />
          <textarea
            placeholder="Skills, comma-separated"
            rows={3}
            value={cat.skills.join(", ")}
            onChange={(e) => {
              const next = [...categories];
              next[i] = {
                ...cat,
                skills: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
              };
              onChange(next);
            }}
            className="w-full rounded border px-2 py-1 text-sm"
          />
        </div>
      ))}
    </div>
  );
}

function SectionList({
  title,
  items,
  onAdd,
  onDelete,
  renderItem,
}: {
  title: string;
  items: string[];
  onAdd: () => void;
  onDelete: (index: number) => void;
  renderItem: (index: number) => React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">{title}</h3>
        <button type="button" onClick={onAdd} className="text-sm text-brand-blue hover:underline">
          + Add
        </button>
      </div>
      <div className="space-y-3">
        {items.map((_, i) => (
          <div key={i} className="rounded-lg border border-gray-100 bg-gray-50 p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-gray-800">
                {title} {i + 1}
              </p>
              <button
                type="button"
                onClick={() => onDelete(i)}
                className="inline-flex items-center gap-1 rounded-md border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden />
                Delete
              </button>
            </div>
            {renderItem(i)}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TalentFullEditor;
