"use client";

import { useEffect, useState } from "react";
import type { Talent } from "@/lib/talents-data";
import { getTalentPortfolioData, type TalentPortfolio } from "@/lib/data/portfolio-service";

export function useTalentPortfolio(talent: Talent | null) {
  const [portfolio, setPortfolio] = useState<TalentPortfolio | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!talent) {
      setPortfolio(null);
      return;
    }

    let cancelled = false;

    const current = talent;

    async function load() {
      setLoading(true);
      try {
        const data = await getTalentPortfolioData(
          current.slug,
          current.name,
          current.title,
          current.image,
          current.projects.map((p) => ({ title: p.title, description: p.description }))
        );
        if (!cancelled) setPortfolio(data);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [talent]);

  return { portfolio, loading };
}
