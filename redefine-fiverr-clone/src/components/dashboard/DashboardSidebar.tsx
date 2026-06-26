"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, LogOut, Settings, UserCheck, List, Menu, X } from "lucide-react";
import { useAuth } from "@/components/providers/AuthProvider";
import { signOutUser } from "@/lib/firebase/auth";
import { ROUTES } from "@/lib/routes";

const NAV_ITEMS = [
  {
    href: ROUTES.dashboard,
    label: "Dashboard",
    icon: LayoutDashboard,
    requiredPermission: "dashboard.metrics.view",
  },
  {
    href: ROUTES.dashboardUsers,
    label: "Users",
    icon: UserCheck,
    requiredPermission: "onboarding.profile.read",
  },
  {
    href: ROUTES.dashboardDigitalMarketing,
    label: "Services",
    icon: List,
    requiredPermission: "dashboard.digital_marketing.view",
  },
  {
    href: ROUTES.dashboardSettings,
    label: "Settings",
    icon: Settings,
    requiredPermission: "dashboard.settings.view",
  },
] as const;

const DashboardSidebar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, permissions, loading } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSignOut = async () => {
    await signOutUser();
    router.push(ROUTES.home);
    router.refresh();
  };

  const sidebarContent = (
    <>
      {/* Brand header */}
      <div className="shrink-0 border-b border-white/10 px-5 py-5">
        <Link
          href={ROUTES.home}
          className="text-lg font-bold tracking-tight hover:opacity-90"
          onClick={() => setMobileOpen(false)}
        >
          RealEstate Club<span className="text-brand-green">.</span>
        </Link>
        <p className="mt-1 text-xs text-white/50">Client dashboard</p>
      </div>

      {/* Navigation */}
      <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 py-2" aria-label="Dashboard">
        {loading ? <p className="px-3 py-2 text-xs text-white/50">Loading access...</p> : null}
        {NAV_ITEMS.map(({ href, label, icon: Icon, requiredPermission }) => {
          if (loading) return null;
          if (!permissions.includes(requiredPermission)) return null;
          const isActive =
            pathname === href || (href !== ROUTES.dashboard && pathname.startsWith(href));

          return (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-brand-blue text-white"
                  : "text-white/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User footer */}
      <div className="shrink-0 border-t border-white/10 p-4">
        {user?.email ? (
          <p className="mb-3 truncate text-xs text-white/50" title={user.email}>
            {user.email}
          </p>
        ) : null}
        <button
          type="button"
          onClick={handleSignOut}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white"
        >
          <LogOut className="h-4 w-4" aria-hidden />
          Sign out
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* ── Mobile top bar ── */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#0f172a] px-4 py-3 lg:hidden">
        <Link href={ROUTES.home} className="text-base font-bold tracking-tight text-white hover:opacity-90">
          RealEstate Club<span className="text-brand-green">.</span>
        </Link>
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((v) => !v)}
          className="rounded-md p-1.5 text-white/75 transition-colors hover:bg-white/10 hover:text-white"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* ── Mobile slide-down drawer ── */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          {/* Drawer */}
          <aside className="relative flex h-full w-64 shrink-0 flex-col bg-[#0f172a] text-white shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* ── Desktop sidebar (always visible on lg+) ── */}
      <aside className="hidden h-screen min-h-screen w-64 shrink-0 flex-col border-r border-gray-200 bg-[#0f172a] text-white lg:flex">
        {sidebarContent}
      </aside>
    </>
  );
};

export default DashboardSidebar;
