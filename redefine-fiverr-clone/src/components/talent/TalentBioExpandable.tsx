"use client";

import React, { useMemo, useState } from "react";
import type { TalentBioExpandableProps } from "@/types";

const DEFAULT_CLAMP = 220;

const TalentBioExpandable: React.FC<TalentBioExpandableProps> = ({
  description,
  className = "",
  clampLength = DEFAULT_CLAMP,
  clampClassName = "line-clamp-3",
}) => {
  const [expanded, setExpanded] = useState(false);

  const needsToggle = description.length > clampLength;

  const displayText = useMemo(() => {
    if (!needsToggle || expanded) return description;
    const trimmed = description.slice(0, clampLength).trimEnd();
    return `${trimmed}...`;
  }, [clampLength, description, expanded, needsToggle]);

  return (
    <div className={className}>
      <p
        itemProp="description"
        className={!expanded && needsToggle ? clampClassName : undefined}
      >
        {displayText}
      </p>
      {needsToggle && (
        <button
          type="button"
          data-testid="read-more-link"
          className="mt-0 border-0 bg-transparent p-0 text-brand-blue visited:text-brand-blue hover:underline"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
        >
          {expanded ? "Show Less" : "Show More"}
        </button>
      )}
    </div>
  );
};

export default TalentBioExpandable;
