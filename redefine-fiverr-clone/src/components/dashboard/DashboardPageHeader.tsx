import React from "react";
import Link from "next/link";
import { ExternalLink, Plus } from "lucide-react";
import type { DashboardPageHeaderProps } from "@/types";

const DashboardPageHeader: React.FC<DashboardPageHeaderProps> = ({
  title,
  description,
  previewHref,
  previewLabel = "View live page",
  onCreate,
  createLabel = "Create new",
}) => (
  <header className="mb-4 flex flex-wrap items-start justify-between gap-4">
    <div>
      <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
      <p className="mt-1 text-sm text-gray-500">{description}</p>
    </div>
    <div className="flex flex-wrap items-center gap-2">
      {previewHref ? (
        <Link
          href={previewHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          {previewLabel}
          <ExternalLink className="h-3.5 w-3.5" aria-hidden />
        </Link>
      ) : null}
      {onCreate ? (
        <button
          type="button"
          onClick={onCreate}
          className="inline-flex items-center gap-1.5 rounded-md bg-brand-green px-4 py-2 text-sm font-semibold text-white hover:bg-brand-green-dark"
        >
          <Plus className="h-4 w-4" aria-hidden />
          {createLabel}
        </button>
      ) : null}
    </div>
  </header>
);

export default DashboardPageHeader;
