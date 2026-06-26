import type { WorkExperience, Project, Education, Certification, SkillCategory, Talent } from "@/types";
export type { WorkExperience, Project, Education, Certification, SkillCategory, Talent };

/** Hardcoded talent data has been removed. All talent data is now stored in Firestore.
 *  Use `getTalents()` from `@/lib/data/talents-service` or `fetchTalentsFromFirestore()`
 *  to retrieve talent data dynamically.
 */
