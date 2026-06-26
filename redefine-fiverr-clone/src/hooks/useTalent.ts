"use client";

import { useEffect, useState } from "react";
import { getTalentBySlug, type Talent } from "@/lib/data/talents-service";

export function useTalent(slug: string) {
  const [talent, setTalent] = useState<Talent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await getTalentBySlug(slug);
        if (!cancelled) setTalent(data);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load talent");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    if (slug) load();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  return { talent, loading, error };
}
