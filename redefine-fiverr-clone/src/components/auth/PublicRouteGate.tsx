"use client";

import React, { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/components/providers/AuthProvider";
import { ROUTES } from "@/lib/routes";
import type { PublicRouteGateProps } from "@/types";

const PublicRouteGate: React.FC<PublicRouteGateProps> = ({
  children,
  redirectTo = ROUTES.dashboard,
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const { authenticated, loading } = useAuth();

  useEffect(() => {
    if (!loading && authenticated) {
      router.replace(redirectTo);
      router.refresh();
    }
  }, [authenticated, loading, redirectTo, router]);

  if (loading || authenticated) {
    return (
      <div
        className={`flex min-h-screen items-center justify-center bg-white ${
          pathname === ROUTES.home ? "text-[#62646a]" : "text-gray-500"
        }`}
      >
        <p className="text-sm font-medium">Restoring your session...</p>
      </div>
    );
  }

  return <>{children}</>;
};

export default PublicRouteGate;
