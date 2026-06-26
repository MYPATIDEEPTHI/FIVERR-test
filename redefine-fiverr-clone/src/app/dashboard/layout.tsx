import React from "react";
import DashboardGuard from "@/components/dashboard/DashboardGuard";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardGuard>
      {/* On mobile the sidebar renders a top bar above the content.
          On lg+ it renders as a fixed left column beside main. */}
      <div className="flex min-h-screen flex-col bg-[#f4f5f5] lg:flex-row lg:h-screen lg:overflow-hidden">
        <DashboardSidebar />
        <main className="min-h-0 min-w-0 flex-1 overflow-y-auto">
          <div className="px-4 py-3 lg:px-6 lg:py-4">{children}</div>
        </main>
      </div>
    </DashboardGuard>
  );
}
