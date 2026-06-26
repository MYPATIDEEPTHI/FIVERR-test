"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import FixedHeightSelect from "@/components/ui/fixed-height-select";
import CategorySubCategoryFields from "@/components/dashboard/CategorySubCategoryFields";
import { createTalentClient } from "@/lib/firebase/dashboard-talents-client";
import { ROUTES } from "@/lib/routes";
import { slugify } from "@/lib/slugify";

const FALLBACK_TIMEZONE_OPTIONS = [
  "Asia/Kolkata",
  "UTC",
  "America/New_York",
  "Europe/London",
  "Asia/Dubai",
];

function buildTimezoneOptions(): string[] {
  const preferred = "Asia/Kolkata";
  if (typeof Intl.supportedValuesOf === "function") {
    const supported = Intl.supportedValuesOf("timeZone");
    return [preferred, ...supported.filter((zone) => zone !== preferred)];
  }
  return FALLBACK_TIMEZONE_OPTIONS;
}

const TIMEZONE_OPTIONS = buildTimezoneOptions();

type ApprovalOption = "approved" | "rejected" | "pending" | "hide";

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

const CreateNewTalentPage: React.FC = () => {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [expertArea, setExpertArea] = useState("");
  const [timezone, setTimezone] = useState("Asia/Kolkata");
  const [location, setLocation] = useState("");
  const [cityState, setCityState] = useState("");
  const [company, setCompany] = useState("");
  const [memberSince, setMemberSince] = useState("");
  const [description, setDescription] = useState("");
  const [fullBio, setFullBio] = useState("");
  const [skills, setSkills] = useState("");
  const [expertiseTags, setExpertiseTags] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imagePreviewUrl, setImagePreviewUrl] = useState("");
  const [available, setAvailable] = useState(true);
  const [approvalStatus, setApprovalStatus] = useState<ApprovalOption>("approved");

  // Category + Sub-category selection (loading/options handled by CategorySubCategoryFields)
  const [selectedCategorySlug, setSelectedCategorySlug] = useState("");
  const [selectedSubCategorySlug, setSelectedSubCategorySlug] = useState("");

  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const router = useRouter();

  const clearPreviewUrl = (value: string) => {
    if (value.startsWith("blob:")) {
      URL.revokeObjectURL(value);
    }
  };

  useEffect(() => {
    return () => {
      clearPreviewUrl(imagePreviewUrl);
    };
  }, [imagePreviewUrl]);

  const removeImage = () => {
    const currentImageUrl = imageUrl;
    clearPreviewUrl(imagePreviewUrl);
    setImagePreviewUrl("");
    setImageUrl("");
    if (!currentImageUrl) return;
    void fetch("/api/dashboard/uploads/talent-image", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ imageUrl: currentImageUrl }),
    });
  };

  const handleSubmit = async () => {
    if (uploadingImage) {
      setMessage("Please wait until the image upload finishes.");
      return;
    }
    if (imagePreviewUrl && !imageUrl) {
      setMessage("The selected image was not uploaded yet. Please upload it again.");
      return;
    }

    setSaving(true);
    setMessage(null);

    try {
      const payload = {
        name,
        title,
        expertArea,
        timezone,
        location,
        cityState,
        company,
        memberSince: formatMemberSince(memberSince),
        description,
        fullBio,
        skills: skills.split(",").map((item) => item.trim()).filter(Boolean),
        expertiseTags: expertiseTags.split(",").map((item) => item.trim()).filter(Boolean),
        image: imageUrl,
        available,
        moderationStatus: approvalStatus === "hide" ? "pending" : approvalStatus,
        hidden: approvalStatus === "hide",
        categorySlugs: selectedCategorySlug ? [selectedCategorySlug] : [],
        subCategorySlug: selectedSubCategorySlug || undefined,
      };

      const res = await fetch("/api/dashboard/talents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        await createTalentClient(payload);
      }

      router.push(ROUTES.dashboardDigitalMarketing);
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save talent.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1400px] py-12 px-6 border border-gray-300 rounded-xl bg-white shadow-sm">
      <h1 className="text-2xl font-bold mb-4">Create New Talent</h1>
      {message ? (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {message}
        </div>
      ) : null}
      <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); void handleSubmit(); }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input type="text" className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm" value={name} onChange={e => setName(e.target.value)} placeholder="Enter name" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Slug (auto)</label>
            <input type="text" className="mt-1 w-full rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-500" value={slugify(name) || "—"} disabled />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Title</label>
            <input type="text" className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm" value={title} onChange={e => setTitle(e.target.value)} placeholder="Enter title" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Expert Area</label>
            <input type="text" className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm" value={expertArea} onChange={e => setExpertArea(e.target.value)} placeholder="e.g. Product Management" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Timezone</label>
            <FixedHeightSelect
              className="mt-1"
              value={timezone}
              onChange={setTimezone}
              placeholder="Select timezone"
              options={TIMEZONE_OPTIONS.map((option) => ({ value: option, label: option }))}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Location</label>
            <input type="text" className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm" value={location} onChange={e => setLocation(e.target.value)} placeholder="Country" />
          </div>
          <div className="sm:col-span-2 grid grid-cols-1 gap-4 sm:grid-cols-[2fr_1fr]">
            <div>
              <label className="block text-sm font-medium text-gray-700">City/State</label>
              <input type="text" className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm" value={cityState} onChange={e => setCityState(e.target.value)} placeholder="City, State" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Company</label>
              <input
                type="text"
                className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
                value={company}
                onChange={e => setCompany(e.target.value)}
                placeholder="e.g. Cortexus.ai"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Member Since</label>
            <input
              type="date"
              className="mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
              value={memberSince}
              onChange={e => setMemberSince(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Skills (comma separated)</label>
            <input type="text" className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm" value={skills} onChange={e => setSkills(e.target.value)} placeholder="e.g. Digital Product Management, Agile" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Expertise Tags (comma separated)</label>
            <input type="text" className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm" value={expertiseTags} onChange={e => setExpertiseTags(e.target.value)} placeholder="e.g. CRO, GTM Strategies" />
          </div>

          {/* ── Category + Sub-Category ───────────────────────────────── */}
          <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <div className="flex items-center h-full">
              <input id="available" type="checkbox" checked={available} onChange={e => setAvailable(e.target.checked)} className="mr-2" />
              <label htmlFor="available" className="text-sm font-medium text-gray-700">Available</label>
            </div>

            <CategorySubCategoryFields
              categorySlug={selectedCategorySlug}
              subCategorySlug={selectedSubCategorySlug}
              onCategorySlugChange={setSelectedCategorySlug}
              onSubCategorySlugChange={setSelectedSubCategorySlug}
              onError={setMessage}
            />

            {/* Approval status */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Approval status</label>
              <FixedHeightSelect
                className="mt-1"
                value={approvalStatus}
                onChange={(value) => setApprovalStatus(value as ApprovalOption)}
                options={[
                  { value: "approved", label: "Approved" },
                  { value: "rejected", label: "Rejected" },
                  { value: "pending", label: "Pending" },
                  { value: "hide", label: "Hide" },
                ]}
              />
            </div>
          </div>

          {/* Image Upload */}
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Image Upload</label>
            <div
              className="relative flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-md p-6 bg-white transition-colors w-full hover:border-brand-green"
              style={{ minHeight: 120 }}
            >
              <input
                id="image-upload-input"
                type="file"
                accept="image/*"
                disabled={uploadingImage || saving}
                className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                style={{ zIndex: 2 }}
                onChange={async e => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setUploadingImage(true);
                    setMessage(null);
                    const previewUrl = URL.createObjectURL(file);
                    setImagePreviewUrl((current) => {
                      clearPreviewUrl(current);
                      return previewUrl;
                    });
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
                      setImageUrl(data.imageUrl);
                      clearPreviewUrl(previewUrl);
                      setImagePreviewUrl("");
                    } catch (error) {
                      clearPreviewUrl(previewUrl);
                      setImagePreviewUrl("");
                      setImageUrl("");
                      setMessage(error instanceof Error ? error.message : "Failed to upload image.");
                    } finally {
                      setUploadingImage(false);
                      e.target.value = "";
                    }
                  }
                }}
              />
              {!imagePreviewUrl && !imageUrl && (
                <span className="text-gray-400 text-sm z-1">Upload image... (click or drag)</span>
              )}
              {(imagePreviewUrl || imageUrl) && (
                <img src={imagePreviewUrl || imageUrl} alt="Preview" className="h-24 w-24 object-cover rounded border border-gray-200 mt-2" style={{ zIndex: 1 }} />
              )}
            </div>
            <div className="mt-2 flex items-center justify-between gap-3">
              <p className="text-xs text-gray-500">
                Upload sends the image to AWS S3 and stores the returned URL in the talent record.
              </p>
              {imagePreviewUrl || imageUrl ? (
                <button
                  type="button"
                  onClick={() => void removeImage()}
                  className="inline-flex items-center gap-1 rounded-md border border-red-200 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50"
                >
                  <X className="h-3.5 w-3.5" aria-hidden />
                  Remove image
                </button>
              ) : null}
            </div>
            {uploadingImage ? (
              <p className="mt-2 text-xs text-gray-500">Uploading image to AWS...</p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm" value={description} onChange={e => setDescription(e.target.value)} rows={2} placeholder="Short description" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Full Bio</label>
            <textarea className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm" value={fullBio} onChange={e => setFullBio(e.target.value)} rows={3} placeholder="Full biography" />
          </div>
        </div>

        <div className="flex gap-4 justify-end">
          <button
            type="button"
            className="rounded-md border border-gray-300 bg-white text-gray-700 py-2 px-6 font-semibold hover:bg-gray-100 transition-colors"
            onClick={() => router.back()}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving || uploadingImage}
            className="rounded-md bg-brand-green text-white py-2 px-6 font-semibold hover:bg-brand-green-dark transition-colors"
          >
            {uploadingImage ? "Uploading image..." : saving ? "Creating..." : "Create Talent"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateNewTalentPage;
