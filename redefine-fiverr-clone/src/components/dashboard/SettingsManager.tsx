"use client";

import React, { useEffect, useMemo, useState } from "react";
import DashboardPageHeader from "./DashboardPageHeader";
import { useAuth } from "@/components/providers/AuthProvider";
import { ROUTES } from "@/lib/routes";
import {
  clearRolePermissionOverridesClient,
  getRolePermissionOverridesClient,
  saveRolePermissionOverridesClient,
  syncRolePermissionsToUsersClient,
} from "@/lib/firebase/role-permissions-client";

type RoleName = "USER" | "MANAGER" | "ADMIN";
type ActionName = "view" | "add" | "edit" | "delete";
type RolePermissionMap = Record<RoleName, string[]>;
type ScreenPermissionMap = Partial<Record<ActionName, string>>;

type ScreenDefinition = {
  name: string;
  route: string;
  permissions: ScreenPermissionMap;
};

const AUTH_ROLE_UPDATED_EVENT = "dashboard:auth-role-updated";
const ROLE_ORDER: RoleName[] = ["USER", "MANAGER", "ADMIN"];
const ACTION_ORDER: ActionName[] = ["view", "add", "edit", "delete"];
const ACTION_LABELS: Record<ActionName, string> = {
  view: "V",
  add: "A",
  edit: "E",
  delete: "D",
};

const EMPTY_ROLE_PERMISSIONS: RolePermissionMap = {
  USER: [],
  MANAGER: [],
  ADMIN: [],
};

const SCREENS: ScreenDefinition[] = [
  {
    name: "Dashboard",
    route: ROUTES.dashboard,
    permissions: { view: "dashboard.metrics.view" },
  },
  {
    name: "Users",
    route: ROUTES.dashboardUsers,
    permissions: {
      view: "onboarding.profile.read",
      add: "onboarding.profile.create",
      edit: "onboarding.profile.approve",
      delete: "onboarding.profile.reject",
    },
  },
  {
    name: "Digital Marketing",
    route: ROUTES.dashboardDigitalMarketing,
    permissions: {
      view: "dashboard.digital_marketing.view",
      add: "dashboard.digital_marketing.add",
      edit: "dashboard.digital_marketing.edit",
      delete: "dashboard.digital_marketing.delete",
    },
  },
  {
    name: "Consulting Service",
    route: ROUTES.dashboardAutomotive,
    permissions: {
      view: "dashboard.automotive_project.view",
      add: "dashboard.automotive_project.add",
      edit: "dashboard.automotive_project.edit",
      delete: "dashboard.automotive_project.delete",
    },
  },
  {
    name: "Settings",
    route: ROUTES.dashboardSettings,
    permissions: {
      view: "dashboard.settings.view",
      edit: "dashboard.settings.manage",
    },
  },
];

const SettingsManager: React.FC = () => {
  const { role, permissions, tenantId } = useAuth();
  const currentRole = (role as RoleName | null) ?? null;
  const [rolePermissions, setRolePermissions] = useState<RolePermissionMap>(EMPTY_ROLE_PERMISSIONS);
  const [message, setMessage] = useState<string | null>(null);
  const [loadingOverrides, setLoadingOverrides] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadOverrides() {
      if (!tenantId) {
        if (active) setLoadingOverrides(false);
        return;
      }

      try {
        const stored = await getRolePermissionOverridesClient(tenantId);
        if (!active) return;

        if (!stored) {
          setRolePermissions(EMPTY_ROLE_PERMISSIONS);
        } else {
          setRolePermissions({
            USER: stored.USER,
            MANAGER: stored.MANAGER,
            ADMIN: stored.ADMIN,
          });
        }
      } catch {
        if (!active) return;
        setMessage("Could not load role permissions from database.");
        setRolePermissions(EMPTY_ROLE_PERMISSIONS);
      } finally {
        if (active) setLoadingOverrides(false);
      }
    }

    setLoadingOverrides(true);
    void loadOverrides();
    return () => {
      active = false;
    };
  }, [tenantId]);

  const allPermissionCount = useMemo(
    () => new Set(Object.values(rolePermissions).flat()).size,
    [rolePermissions]
  );

  const hasPermission = (roleName: RoleName, permission?: string) => {
    if (!permission) return false;
    return rolePermissions[roleName].includes(permission);
  };

  const togglePermission = (roleName: RoleName, actionPermission?: string) => {
    if (!actionPermission) return;
    setRolePermissions((prev) => {
      const next = new Set(prev[roleName]);
      if (next.has(actionPermission)) next.delete(actionPermission);
      else next.add(actionPermission);
      return { ...prev, [roleName]: Array.from(next) };
    });
    setMessage(null);
  };

  const savePermissions = async () => {
    if (!tenantId) {
      setMessage("Tenant information is missing. Please sign in again.");
      return;
    }
    const overrides: RolePermissionMap = {
      USER: rolePermissions.USER,
      MANAGER: rolePermissions.MANAGER,
      ADMIN: rolePermissions.ADMIN,
    };
    try {
      await saveRolePermissionOverridesClient(tenantId, overrides);
      await syncRolePermissionsToUsersClient(tenantId, overrides);
    } catch {
      setMessage("Could not save role permissions to database.");
      return;
    }
    const activeRole = (currentRole ?? "USER") as RoleName;
    window.dispatchEvent(
      new CustomEvent(AUTH_ROLE_UPDATED_EVENT, {
        detail: {
          role: activeRole,
          permissions: rolePermissions[activeRole],
        },
      })
    );
    setMessage("Role permission matrix saved and synced to user accounts.");
  };

  const resetToDefaults = async () => {
    if (tenantId) {
      try {
        await clearRolePermissionOverridesClient(tenantId);
        await syncRolePermissionsToUsersClient(tenantId, EMPTY_ROLE_PERMISSIONS);
      } catch {
        setMessage("Could not reset database overrides.");
        return;
      }
    }
    setRolePermissions(EMPTY_ROLE_PERMISSIONS);
    setMessage("Reset database role permissions.");
  };

  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-6">
      <DashboardPageHeader
        title="Settings"
        description="Roles and permissions matrix by screen and action (V/A/E/D)."
      />

      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        {loadingOverrides ? (
          <p className="mb-3 text-sm text-gray-500">Loading role permissions from database...</p>
        ) : null}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-gray-500">Current signed-in role</p>
            <p className="mt-1 text-lg font-bold text-gray-900">{currentRole ?? "Unknown"}</p>
            <p className="mt-1 text-xs text-gray-500">
              Session permissions: <span className="font-semibold">{permissions.length}</span> | Matrix
              keys: <span className="font-semibold">{allPermissionCount}</span>
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => void resetToDefaults()}
              className="rounded-md border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={() => void savePermissions()}
              className="rounded-md bg-brand-blue px-4 py-2 text-sm font-semibold text-white hover:bg-brand-blue-darker"
            >
              Save changes
            </button>
          </div>
        </div>
        {message ? (
          <p className="mt-3 rounded-md bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
            {message}
          </p>
        ) : null}
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="mb-4 text-xs text-gray-500">
          <span className="font-semibold text-gray-700">Legend:</span> V = View, A = Add, E = Edit, D =
          Delete
        </div>

        <div className="overflow-x-auto rounded-lg border border-gray-100">
          <table className="min-w-full border-collapse text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th rowSpan={2} className="px-4 py-3 text-left font-semibold align-middle">
                  Screen
                </th>
                {ROLE_ORDER.map((roleName) => (
                  <th key={roleName} colSpan={4} className="border-l px-2 py-2 text-center font-bold">
                    {roleName}
                  </th>
                ))}
              </tr>
              <tr>
                {ROLE_ORDER.map((roleName) =>
                  ACTION_ORDER.map((action, idx) => (
                    <th
                      key={`${roleName}-${action}`}
                      className={`px-1 py-1.5 text-center font-semibold ${
                        idx === 0 ? "border-l" : ""
                      }`}
                    >
                      {ACTION_LABELS[action]}
                    </th>
                  ))
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {SCREENS.map((screen) => (
                <tr key={screen.route} className="align-middle hover:bg-gray-50/70">
                  <td className="px-4 py-2.5">
                    <p className="font-medium text-gray-900">{screen.name}</p>
                    <p className="text-xs text-gray-500">{screen.route}</p>
                  </td>
                  {ROLE_ORDER.map((roleName) =>
                    ACTION_ORDER.map((action, idx) => {
                      const permission = screen.permissions[action];
                      const checked = hasPermission(roleName, permission);
                      return (
                        <td
                          key={`${screen.route}-${roleName}-${action}`}
                          className={`px-1 py-2 text-center ${idx === 0 ? "border-l" : ""}`}
                          title={permission ?? `${screen.name} does not support ${action}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            disabled={!permission}
                            onChange={() => togglePermission(roleName, permission)}
                            className="h-3.5 w-3.5 cursor-pointer rounded border-gray-300 accent-brand-blue disabled:cursor-not-allowed disabled:opacity-30"
                          />
                        </td>
                      );
                    })
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default SettingsManager;
