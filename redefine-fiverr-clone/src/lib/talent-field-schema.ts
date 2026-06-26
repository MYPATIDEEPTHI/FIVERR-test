/** Firestore `talents` document fields shown in dashboard Digital Marketing admin. */
export const TALENT_FIELD_SCHEMA = [
  {
    group: "Profile",
    fields: [
      "name",
      "slug",
      "title",
      "expertArea",
      "image",
      "cityState",
      "memberSince",
      "timezone",
      "location",
      "available",
      "categorySlugs",
    ],
  },
  {
    group: "Copy",
    fields: ["description (list card)", "fullBio (profile page)"],
  },
  {
    group: "Tags",
    fields: ["skills (expertise chips)", "expertiseTags (profile expertise)"],
  },
  {
    group: "Project History",
    fields: ["projects[].title", "projects[].url", "projects[].description", "projects[].longDescription[]"],
  },
  {
    group: "Work Experience",
    fields: ["workExperience[].role", "workExperience[].company", "workExperience[].period", "workExperience[].bullets[]"],
  },
  {
    group: "Education & Certifications",
    fields: ["education[]", "certifications[]"],
  },
  {
    group: "Skills (grouped)",
    fields: ["skillsCategories[].title", "skillsCategories[].skills[]"],
  },
] as const;
