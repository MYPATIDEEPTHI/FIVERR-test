"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import type { DashboardContentProps, DashboardSnapshot } from "@/types";

const DashboardContent: React.FC<DashboardContentProps> = ({ initialData }) => {
  const [data, setData] = useState(initialData);
  const [refreshing, setRefreshing] = useState(false);

  const refreshFromDb = async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/dashboard", { cache: "no-store" });
      if (res.ok) {
        const next = (await res.json()) as DashboardSnapshot;
        setData(next);
      }
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    refreshFromDb();
  }, []);

  const { talents } = data;

  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">Quick content operations and live snapshot.</p>
        </div>
        <button
          type="button"
          onClick={refreshFromDb}
          disabled={refreshing}
          className="inline-flex items-center gap-2 rounded-md border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} aria-hidden />
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </header>

      <section className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <aside className="space-y-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">Modules</h2>
          <Link
            href={ROUTES.dashboardListings}
            className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 px-3 py-3 text-sm font-medium text-gray-800 hover:bg-gray-100"
          >
            <span>Listings</span>
            <ArrowUpRight className="h-4 w-4 text-gray-500" aria-hidden />
          </Link>
          <Link
            href={ROUTES.dashboardUsers}
            className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 px-3 py-3 text-sm font-medium text-gray-800 hover:bg-gray-100"
          >
            <span>Users</span>
            <ArrowUpRight className="h-4 w-4 text-gray-500" aria-hidden />
          </Link>
          <p className="pt-2 text-xs text-gray-500">Total talents currently loaded: {talents.length}</p>
        </aside>

        <div className="space-y-6">
        </div>
      </section>
    </div>
  );
};

export default DashboardContent;
