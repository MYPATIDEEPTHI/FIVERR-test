"use client";

import { useEffect, useState } from "react";
import type { Talent } from "@/lib/data/talents-service";

export function useTalents(categorySlug?: string, subCategorySlug?: string) {
  const [talents, setTalents] = useState<Talent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const { getTalentsByCategory, getTalents, sortTalentsForList } = await import(
          "@/lib/data/talents-service"
        );
        const data = categorySlug
          ? await getTalentsByCategory(categorySlug, subCategorySlug)
          : sortTalentsForList(await getTalents());
        if (!cancelled) setTalents(data);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load talents");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [categorySlug, subCategorySlug]);

  return { talents, loading, error };
}
