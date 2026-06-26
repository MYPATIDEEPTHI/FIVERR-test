"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import TalentFullEditor from "@/components/dashboard/TalentFullEditor";
import { listTalentsClient } from "@/lib/firebase/dashboard-talents-client";
import { ROUTES } from "@/lib/routes";
import type { Talent } from "@/lib/talents-data";

export default function EditDigitalMarketingTalentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const router = useRouter();
  const [talent, setTalent] = useState<Talent | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setMessage(null);

      try {
        const talentResult = await fetch(`/api/dashboard/talents/${slug}/full`);

        if (talentResult.ok) {
          const data = (await talentResult.json()) as { talent: Talent };
          if (!cancelled) setTalent(data.talent);
          return;
        }

        const clientTalents = await listTalentsClient();
        const clientTalent = clientTalents.find((item) => item.slug === slug) ?? null;
        if (!cancelled) setTalent(clientTalent);
      } catch {
        const clientTalents = await listTalentsClient();
        const clientTalent = clientTalents.find((item) => item.slug === slug) ?? null;
        if (!cancelled) setTalent(clientTalent);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const goBackToList = () => {
    router.push(ROUTES.dashboardDigitalMarketing);
    router.refresh();
  };

  return (
    <div className="mx-auto max-w-[1400px]">
      <div className="mb-6">
        <button
          type="button"
          onClick={goBackToList}
          className="text-sm font-semibold text-brand-blue hover:underline"
        >
          Back to Services
        </button>
      </div>

      {message ? (
        <p className="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-2 text-sm text-green-800">
          {message}
        </p>
      ) : null}

      {loading ? (
        <div className="rounded-xl border border-gray-200 bg-white p-8 text-sm text-gray-500 shadow-sm">
          Loading profile editor...
        </div>
      ) : talent ? (
        <TalentFullEditor
          talent={talent}
          onCancel={goBackToList}
          onSaved={(savedTalent) => {
            setTalent(savedTalent);
            setMessage(`${savedTalent.name} saved to database.`);
          }}
        />
      ) : (
        <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-sm text-red-800">
          Talent profile not found.
        </div>
      )}
    </div>
  );
}
