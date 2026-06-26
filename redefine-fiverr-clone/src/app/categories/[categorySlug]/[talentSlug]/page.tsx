"use client";

import React, { use } from "react";
import TalentProfilePage from "../../digital-marketing/[slug]/page";

export default function DynamicTalentProfilePage({
  params,
}: {
  params: Promise<{ categorySlug: string; talentSlug: string }>;
}) {
  const resolvedParams = use(params);

  // Map the parameter talentSlug to the expected slug parameter in the original profile page
  const mappedParams = Promise.resolve({ slug: resolvedParams.talentSlug });

  return <TalentProfilePage params={mappedParams} />;
}
