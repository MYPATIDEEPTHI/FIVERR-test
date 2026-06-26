import React from "react";
import Link from "next/link";
import type { TalentSkillTagsRowProps } from "@/types";

/** Single horizontal line of skill links with “+ N more”. */
const TalentSkillTagsRow: React.FC<TalentSkillTagsRowProps> = ({
  skills,
  profileHref,
  maxVisible = 5,
  className = "",
}) => {
  const visible = skills.slice(0, maxVisible);
  const moreCount = skills.length - maxVisible;

  return (
    <div
      className={`flex max-w-full flex-nowrap items-center gap-x-1 overflow-hidden whitespace-nowrap text-brand-blue ${className}`.trim()}
    >
      {visible.map((skill) => (
        <span key={skill} className="inline-flex shrink-0 items-center">
          <Link
            href="#"
            className="visited:text-brand-blue hover:underline"
            onClick={(e) => e.preventDefault()}
          >
            {skill}
          </Link>
        </span>
      ))}
      {moreCount > 0 && (
        <Link href={profileHref} className="shrink-0 visited:text-brand-blue hover:underline">
          + {moreCount} more
        </Link>
      )}
    </div>
  );
};

export default TalentSkillTagsRow;
