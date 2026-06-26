import type { CategoryHeroCopyConfig } from "@/types";
export type { CategoryHeroCopyConfig };

function defaultCopy(slug: string, role: string): CategoryHeroCopyConfig {
  const words = role.split(" ");
  const lastWord = words[words.length - 1] ?? role;
  const line1Role = words.length > 1 ? words.slice(0, -1).join(" ") : "";
  const titleLine1Suffix = line1Role ? `Freelance ${line1Role}` : "Freelance";

  return {
    eyebrow: `Hire ${role}`,
    titleLine1Suffix,
    titleLine2: lastWord,
    titleLine2Strong: false,
    description: `Hire vetted ${role.toLowerCase()} on demand. Leading companies choose freelancers from RealEstate Club for quality and speed.`,
    hireCta: `Hire a Top ${role.replace(/s$/, "")} Now`,
    ratingRole: `RealEstate Club ${role.toLowerCase()}`,
    reviewCount: "1,200",
  };
}

const slugRoles: Record<string, string> = {};

export function getCategoryHeroCopy(slug: string): CategoryHeroCopyConfig {
  return defaultCopy(slug, slugRoles[slug] ?? "Experts");
}
