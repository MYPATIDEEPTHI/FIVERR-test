"use client";

import React, { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/components/providers/AuthProvider";
import { ROUTES } from "@/lib/routes";
import type { DashboardGuardProps } from "@/types";

function requiredPermissionForPath(pathname: string): string | null {
  if (pathname.startsWith("/dashboard/users")) return "onboarding.profile.read";
  if (pathname.startsWith("/dashboard/consulting-services")) return "dashboard.automotive_project.view";
  if (pathname.startsWith("/dashboard/services")) return "dashboard.digital_marketing.view";
  if (pathname.startsWith("/dashboard/settings")) return "dashboard.settings.view";
  if (pathname.startsWith("/dashboard")) return "dashboard.metrics.view";
  return null;
}

const DashboardGuard: React.FC<DashboardGuardProps> = ({ children }) => {
  const { authenticated, permissions, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !authenticated) {
      router.replace(`${ROUTES.signIn}?redirect=${encodeURIComponent(pathname || ROUTES.dashboard)}`);
    }
  }, [authenticated, loading, router, pathname]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f4f5f5]">
        <p className="text-sm text-gray-500">Loading dashboard…</p>
      </div>
    );
  }

  if (!authenticated) return null;

  const requiredPermission = requiredPermissionForPath(pathname);
  if (requiredPermission && !permissions.includes(requiredPermission)) {
    return (
      <div className="mx-auto mt-20 max-w-xl rounded-xl border border-red-100 bg-red-50 p-6 text-center">
        <p className="text-sm font-semibold text-red-700">403</p>
        <p className="mt-2 text-sm text-red-700/80">
          You don’t have permission to view this section.
        </p>
        <button
          type="button"
          onClick={() => router.push(ROUTES.dashboard)}
          className="mt-6 rounded-md bg-white px-4 py-2 text-sm font-semibold text-red-700 shadow-sm ring-1 ring-red-200 hover:bg-red-100"
        >
          Back to dashboard
        </button>
      </div>
    );
  }

  return <>{children}</>;
};

export default DashboardGuard;
