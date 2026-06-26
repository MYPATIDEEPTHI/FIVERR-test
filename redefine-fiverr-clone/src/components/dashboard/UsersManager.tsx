"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Check, EyeOff, MoreVertical, Pencil, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/components/providers/AuthProvider";
import type { UserRole } from "@/lib/firebase/collections";
import type { DashboardUserRow } from "@/lib/firebase/dashboard-user-types";
import {
  applyDashboardUserActionClient,
  listDashboardUsersClient,
  type DashboardUserEditInput,
  updateDashboardUserClient,
} from "@/lib/firebase/dashboard-users-client";
import type { DashboardClientUserAction } from "@/types";
import DashboardPageHeader from "./DashboardPageHeader";

const EMPTY_EDIT_FORM: DashboardUserEditInput = {
  currentStatus: "UNDER_REVIEW",
  ownerName: "",
  role: "USER",
  phone: "",
  companyName: "",
  companyId: "",
  description: "",
  website: "",
};

const ROLE_OPTIONS: Array<{ value: UserRole; label: string }> = [
  { value: "USER", label: "User" },
  { value: "MANAGER", label: "Manager" },
  { value: "ADMIN", label: "Admin" },
];

const STATUS_OPTIONS: Array<{
  value: DashboardUserEditInput["currentStatus"];
  label: string;
}> = [
  { value: "UNDER_REVIEW", label: "Under Review" },
  { value: "APPROVED", label: "Approved" },
  { value: "REJECTED", label: "Rejected" },
  { value: "HIDDEN", label: "Hidden" },
  { value: "REMOVED", label: "Removed" },
];

type ActionsMenuPosition = { top: number; left: number };
type PendingUserAction = {
  firebaseUid: string;
  action: DashboardClientUserAction;
  ownerName: string;
};

async function fetchUsersWithAuthRetry() {
  const requestUsers = () =>
    fetch("/api/dashboard/users", {
      cache: "no-store",
      credentials: "include",
    });

  let res = await requestUsers();
  if (res.ok) return res;

  const body = (await res.clone().json().catch(() => null)) as { error?: string } | null;
  const missingAccessToken =
    res.status === 401 &&
    typeof body?.error === "string" &&
    body.error.toLowerCase().includes("missing access token");

  if (!missingAccessToken) return res;

  const refreshRes = await fetch("/api/v1/auth/refresh", {
    method: "POST",
    credentials: "include",
  });
  if (!refreshRes.ok) return res;

  res = await requestUsers();
  return res;
}

function statusBadge(status: string, tone: "gray" | "green" | "amber" | "red") {
  const tones = {
    gray: "bg-gray-100 text-gray-700",
    green: "bg-emerald-100 text-emerald-800",
    amber: "bg-amber-100 text-amber-900",
    red: "bg-red-100 text-red-800",
  };

  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${tones[tone]}`}>
      {status}
    </span>
  );
}

function profileStatusTone(status: string): "gray" | "green" | "amber" | "red" {
  if (status === "APPROVED") return "green";
  if (status === "REJECTED") return "red";
  if (status === "UNDER_REVIEW") return "amber";
  return "gray";
}

function roleTone(role: string): "gray" | "green" | "amber" | "red" {
  if (role === "ADMIN") return "green";
  if (role === "MANAGER") return "amber";
  if (role === "USER") return "gray";
  return "red";
}

function getWorkflowStatus(row: DashboardUserRow): string {
  if (row.hidden && row.disabled && row.accountStatus === "inactive") {
    return "REMOVED";
  }
  if (row.hidden) {
    return "HIDDEN";
  }
  if (row.profileStatus === "APPROVED") {
    return "APPROVED";
  }
  if (row.profileStatus === "REJECTED") {
    return "REJECTED";
  }
  if (row.profileStatus === "UNDER_REVIEW") {
    return "UNDER_REVIEW";
  }
  return row.accountStatus === "active" ? "ACTIVE" : "INACTIVE";
}

function buildEditForm(row: DashboardUserRow): DashboardUserEditInput {
  return {
    currentStatus: getWorkflowStatus(row) as DashboardUserEditInput["currentStatus"],
    ownerName: row.ownerName === "-" ? "" : row.ownerName,
    role: (row.role as UserRole | undefined) ?? "USER",
    phone: row.phone === "-" ? "" : row.phone,
    companyName: row.companyName === "-" ? "" : row.companyName,
    companyId: row.companyId === "-" ? "" : row.companyId,
    description: row.description === "-" ? "" : row.description,
    website: row.website ?? "",
  };
}

const UsersManager: React.FC = () => {
  const { permissions, tenantId, loading: authLoading } = useAuth();
  const [users, setUsers] = useState<DashboardUserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [showHidden, setShowHidden] = useState(false);
  const [openMenuFor, setOpenMenuFor] = useState<string | null>(null);
  const [menuPosition, setMenuPosition] = useState<ActionsMenuPosition | null>(null);
  const [editUser, setEditUser] = useState<DashboardUserRow | null>(null);
  const [editForm, setEditForm] = useState<DashboardUserEditInput>(EMPTY_EDIT_FORM);
  const [savingEdit, setSavingEdit] = useState(false);
  const [pendingAction, setPendingAction] = useState<PendingUserAction | null>(null);

  const canApprove = permissions.includes("onboarding.profile.approve");
  const canReject = permissions.includes("onboarding.profile.reject");
  const canViewUsers = permissions.includes("onboarding.profile.read");

  const closeUserMenu = useCallback(() => {
    setOpenMenuFor(null);
    setMenuPosition(null);
  }, []);

  useEffect(() => {
    if (!openMenuFor) return;

    const handleWindowChange = () => closeUserMenu();
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest("[data-user-actions-trigger]")) return;
      if (target.closest("[data-user-actions-menu]")) return;
      closeUserMenu();
    };

    window.addEventListener("resize", handleWindowChange);
    window.addEventListener("scroll", handleWindowChange, true);
    window.addEventListener("mousedown", handlePointerDown);
    return () => {
      window.removeEventListener("resize", handleWindowChange);
      window.removeEventListener("scroll", handleWindowChange, true);
      window.removeEventListener("mousedown", handlePointerDown);
    };
  }, [closeUserMenu, openMenuFor]);

  const load = useCallback(async () => {
    if (!canViewUsers) {
      setLoading(false);
      setError("Your account does not have permission to view users.");
      setUsers([]);
      return;
    }

    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      const res = await fetchUsersWithAuthRetry();
      const data = (await res.json().catch(() => null)) as
        | {
            users?: DashboardUserRow[];
            source?: "firestore" | "defaults";
            message?: string;
            error?: { message?: string } | string;
          }
        | null;

      if (!res.ok) {
        const msg =
          typeof data?.error === "object"
            ? data.error?.message
            : typeof data?.error === "string"
              ? data.error
              : `Failed to load users (${res.status}).`;
        try {
          const fallbackUsers = await listDashboardUsersClient(tenantId ?? undefined);
          setUsers(fallbackUsers);
          setError(`${msg} Loaded Firestore data with the client fallback.`);
        } catch {
          setError(`${msg} Could not load users from fallback.`);
          setUsers([]);
        }
        return;
      }

      if (data?.source === "defaults") {
        try {
          const fallbackUsers = await listDashboardUsersClient(tenantId ?? undefined);
          setUsers(fallbackUsers);
          return;
        } catch {
          // Keep the API response below if client-side Firestore cannot be read.
        }
      }

      const list = data?.users ?? [];
      setUsers(list);
      if (data?.message) {
        setMessage(data.message);
      } else if (list.length === 0) {
        setMessage("No registered users yet.");
      }
    } catch {
      try {
        const fallbackUsers = await listDashboardUsersClient(tenantId ?? undefined);
        setUsers(fallbackUsers);
      } catch {
        setError("Network error loading users.");
        setUsers([]);
      }
    } finally {
      setLoading(false);
    }
  }, [canViewUsers, tenantId]);

  useEffect(() => {
    if (authLoading) return;
    void load();
  }, [authLoading, load]);

  const openEditModal = (row: DashboardUserRow) => {
    closeUserMenu();
    setEditUser(row);
    setEditForm(buildEditForm(row));
    setMessage(null);
    setError(null);
  };

  const closeEditModal = () => {
    if (savingEdit) return;
    setEditUser(null);
    setEditForm(EMPTY_EDIT_FORM);
  };

  const runActionWithClientFallback = async (firebaseUid: string, action: DashboardClientUserAction) => {
    try {
      const updated = await applyDashboardUserActionClient(firebaseUid, action, tenantId ?? undefined);
      setUsers((prev) => prev.map((user) => (user.firebaseUid === firebaseUid ? updated : user)));

      const done: Record<DashboardClientUserAction, string> = {
        approve: "User approved - the Profile column now shows APPROVED.",
        reject: "User rejected - the Profile column now shows REJECTED.",
        hide: "User hidden - the Account column shows HIDDEN.",
        remove: "User removed - the profile is rejected and the account is hidden.",
      };
      setMessage(done[action]);
      return true;
    } catch (fallbackError) {
      const fallbackMessage =
        fallbackError instanceof Error ? fallbackError.message : "Action failed.";
      setError(fallbackMessage);
      return false;
    }
  };

  const runAction = async (firebaseUid: string, action: DashboardClientUserAction) => {
    setActionLoading(`${firebaseUid}:${action}`);
    setMessage(null);
    setError(null);

    try {
      const res = await fetch(`/api/dashboard/users/${firebaseUid}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ action }),
      });
      const data = (await res.json().catch(() => null)) as
        | { user?: DashboardUserRow; error?: string }
        | null;

      if (!res.ok) {
        if (res.status === 503 || data?.error === "Firebase Admin is not configured.") {
          await runActionWithClientFallback(firebaseUid, action);
          return;
        }

        setError(data?.error ?? "Action failed.");
        return;
      }

      if (data?.user) {
        setUsers((prev) => prev.map((user) => (user.firebaseUid === firebaseUid ? data.user! : user)));
      } else {
        await load();
      }

      const done: Record<DashboardClientUserAction, string> = {
        approve: "User approved - the Profile column now shows APPROVED.",
        reject: "User rejected - the Profile column now shows REJECTED.",
        hide: "User hidden - the Account column shows HIDDEN.",
        remove: "User removed - the profile is rejected and the account is hidden.",
      };
      setMessage(done[action]);
    } catch {
      await runActionWithClientFallback(firebaseUid, action);
    } finally {
      setActionLoading(null);
      setPendingAction(null);
    }
  };

  const saveEdit = async () => {
    if (!editUser) return;

    setSavingEdit(true);
    setMessage(null);
    setError(null);

    try {
      const updated = await updateDashboardUserClient(editUser, editForm, tenantId ?? undefined);
      setUsers((prev) =>
        prev.map((user) => (user.firebaseUid === editUser.firebaseUid ? updated : user))
      );

      setMessage("User details updated.");
      toast.success("User details updated.");
      closeEditModal();
    } catch (saveError) {
      const saveMessage = saveError instanceof Error ? saveError.message : "Update failed.";
      setError(saveMessage);
    } finally {
      setSavingEdit(false);
    }
  };

  const visibleUsers = users.filter((user) => showHidden || !user.hidden);

  return (
    <div className="mx-auto max-w-[1400px]">
      <DashboardPageHeader
        title="Users"
        description="Onboarding applications and account access. Approve updates the Profile status, while hidden and disabled states appear in the Account column."
      />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm text-gray-600">
          <input
            type="checkbox"
            checked={showHidden}
            onChange={(event) => setShowHidden(event.target.checked)}
            className="rounded border-gray-300"
          />
          Show hidden users
        </label>
        <button
          type="button"
          onClick={() => void load()}
          className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Refresh
        </button>
      </div>

      {message ? (
        <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
          {message}
        </div>
      ) : null}
      {error ? (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      {authLoading || loading ? (
        <p className="text-sm text-gray-500">Loading users...</p>
      ) : visibleUsers.length === 0 ? (
        <p className="text-sm text-gray-500">No users found.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
            <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
              <tr>
                <th className="whitespace-nowrap px-4 py-3">Owner</th>
                <th className="whitespace-nowrap px-4 py-3">Role</th>
                <th className="whitespace-nowrap px-4 py-3">Type</th>
                <th className="whitespace-nowrap px-4 py-3">Email</th>
                <th className="whitespace-nowrap px-4 py-3">Phone</th>
                <th className="whitespace-nowrap px-4 py-3">Company</th>
                <th className="whitespace-nowrap px-4 py-3">Company ID</th>
                <th className="whitespace-nowrap px-4 py-3">Description</th>
                <th className="whitespace-nowrap px-4 py-3">Profile</th>
                <th className="whitespace-nowrap px-4 py-3">Account</th>
                <th className="whitespace-nowrap px-4 py-3">Submitted</th>
                <th className="whitespace-nowrap px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {visibleUsers.map((row) => {
                const menuOpen = openMenuFor === row.firebaseUid;
                const rowIsBusy =
                  actionLoading !== null && actionLoading.startsWith(`${row.firebaseUid}:`);

                return (
                  <tr key={row.firebaseUid} className={row.hidden ? "bg-gray-50/80" : undefined}>
                    <td className="px-4 py-3 font-medium text-gray-900">{row.ownerName}</td>
                    <td className="px-4 py-3">
                      {statusBadge(row.role ?? "USER", roleTone(row.role ?? "USER"))}
                    </td>
                    <td className="px-4 py-3">
                      {statusBadge("REGISTERED", "gray")}
                    </td>
                    <td className="px-4 py-3 text-gray-700">{row.email}</td>
                    <td className="px-4 py-3 text-gray-600">{row.phone}</td>
                    <td className="px-4 py-3 text-gray-700">{row.companyName}</td>
                    <td className="px-4 py-3 font-mono text-xs text-gray-600">{row.companyId}</td>
                    <td
                      className="max-w-[200px] truncate px-4 py-3 text-gray-600"
                      title={row.description}
                    >
                      {row.description}
                    </td>
                    <td className="px-4 py-3">
                      {statusBadge(row.profileStatus, profileStatusTone(row.profileStatus))}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-1">
                        {statusBadge(
                          row.accountStatus,
                          row.accountStatus === "active" ? "green" : "red"
                        )}
                        {row.hidden ? statusBadge("HIDDEN", "gray") : null}
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-gray-500">
                      {new Date(row.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center justify-end gap-2">
                        <div className="relative inline-flex">
                        <button
                          type="button"
                          data-user-actions-trigger
                          aria-label={`Open actions for ${row.ownerName}`}
                          aria-expanded={menuOpen}
                          onClick={(event) => {
                            if (menuOpen) {
                              closeUserMenu();
                              return;
                            }
                            const rect = event.currentTarget.getBoundingClientRect();
                            const menuWidth = 176;
                            const menuHeight = 260;
                            const top = Math.min(window.innerHeight - menuHeight - 8, rect.bottom + 8);
                            const left = Math.min(
                              window.innerWidth - menuWidth - 8,
                              Math.max(8, rect.right - menuWidth)
                            );
                            setMenuPosition({ top: Math.max(8, top), left });
                            setOpenMenuFor(row.firebaseUid);
                          }}
                          className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-50 hover:text-gray-900"
                        >
                          <MoreVertical className="h-4 w-4" aria-hidden />
                        </button>

                        {menuOpen && menuPosition ? (
                          <div
                            data-user-actions-menu
                            className="fixed z-70 w-44 rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg"
                            style={{ top: menuPosition.top, left: menuPosition.left }}
                          >
                            <MenuAction
                              label="Edit"
                              icon={Pencil}
                              disabled={savingEdit}
                              onClick={() => openEditModal(row)}
                            />
                            {canApprove ? (
                              <MenuAction
                                label="Approve"
                                icon={Check}
                                disabled={rowIsBusy}
                                onClick={() => {
                                  closeUserMenu();
                                  void runAction(row.firebaseUid, "approve");
                                }}
                              />
                            ) : null}
                            {canReject ? (
                              <MenuAction
                                label="Reject"
                                icon={X}
                                danger
                                disabled={rowIsBusy}
                                onClick={() => {
                                  closeUserMenu();
                                  void runAction(row.firebaseUid, "reject");
                                }}
                              />
                            ) : null}
                            {canApprove ? (
                              <MenuAction
                                label="Hide"
                                icon={EyeOff}
                                disabled={rowIsBusy}
                                onClick={() => {
                                  closeUserMenu();
                                  void runAction(row.firebaseUid, "hide");
                                }}
                              />
                            ) : null}
                            {canApprove ? (
                              <MenuAction
                                label="Delete"
                                icon={Trash2}
                                danger
                                disabled={rowIsBusy}
                                onClick={() => {
                                  closeUserMenu();
                                  setPendingAction({
                                    firebaseUid: row.firebaseUid,
                                    action: "remove",
                                    ownerName: row.ownerName,
                                  });
                                }}
                              />
                            ) : null}
                          </div>
                        ) : null}
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {editUser ? (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/45 p-4">
          <div className="flex h-[80vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Edit user</h2>
                <p className="text-sm text-gray-500">{editUser.email}</p>
              </div>
              <button
                type="button"
                onClick={closeEditModal}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-800"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <div className="grid flex-1 gap-4 overflow-y-auto px-6 py-5 md:grid-cols-2">
              <Field label="Owner name">
                <input
                  value={editForm.ownerName}
                  onChange={(event) =>
                    setEditForm((current) => ({ ...current, ownerName: event.target.value }))
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
                />
              </Field>
              <Field label="Role">
                <select
                  value={editForm.role}
                  onChange={(event) =>
                    setEditForm((current) => ({
                      ...current,
                      role: event.target.value as UserRole,
                    }))
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
                >
                  {ROLE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Phone">
                <input
                  value={editForm.phone}
                  onChange={(event) =>
                    setEditForm((current) => ({ ...current, phone: event.target.value }))
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
                />
              </Field>
              <Field label="Company name">
                <input
                  value={editForm.companyName}
                  onChange={(event) =>
                    setEditForm((current) => ({ ...current, companyName: event.target.value }))
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
                />
              </Field>
              <Field label="Company ID">
                <input
                  value={editForm.companyId}
                  onChange={(event) =>
                    setEditForm((current) => ({ ...current, companyId: event.target.value }))
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
                />
              </Field>
              <Field label="Current status">
                <select
                  value={editForm.currentStatus}
                  onChange={(event) =>
                    setEditForm((current) => ({
                      ...current,
                      currentStatus: event.target.value as DashboardUserEditInput["currentStatus"],
                    }))
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand-blue"
                >
                  {STATUS_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Website" className="md:col-span-2">
                <input
                  value={editForm.website}
                  onChange={(event) =>
                    setEditForm((current) => ({ ...current, website: event.target.value }))
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
                />
              </Field>
              <Field label="Description" className="md:col-span-2">
                <textarea
                  value={editForm.description}
                  onChange={(event) =>
                    setEditForm((current) => ({ ...current, description: event.target.value }))
                  }
                  rows={4}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-brand-blue"
                />
              </Field>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4">
              <button
                type="button"
                onClick={closeEditModal}
                disabled={savingEdit}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void saveEdit()}
                disabled={savingEdit}
                className="rounded-lg bg-brand-blue px-4 py-2 text-sm font-medium text-white hover:opacity-95 disabled:opacity-50"
              >
                {savingEdit ? "Saving..." : "Save changes"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
      {pendingAction ? (
        <div className="fixed inset-0 z-70 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl">
            <h3 className="text-base font-semibold text-gray-900">Confirm action</h3>
            <p className="mt-2 text-sm text-gray-600">
              Are you sure you want to{" "}
              <span className="font-semibold">
                {pendingAction.action}
              </span>{" "}
              for <span className="font-semibold">{pendingAction.ownerName}</span>?
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPendingAction(null)}
                disabled={Boolean(actionLoading)}
                className="rounded-md border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void runAction(pendingAction.firebaseUid, pendingAction.action)}
                disabled={Boolean(actionLoading)}
                className="inline-flex items-center gap-2 rounded-md bg-red-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
              >
                {actionLoading
                  ? "Processing..."
                  : pendingAction.action === "remove"
                    ? "Delete"
                    : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

function MenuAction({
  label,
  icon: Icon,
  disabled,
  danger,
  onClick,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  disabled?: boolean;
  danger?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition disabled:cursor-not-allowed disabled:opacity-50 ${
        danger ? "text-red-700 hover:bg-red-50" : "text-gray-700 hover:bg-gray-50"
      }`}
    >
      <Icon className="h-4 w-4" aria-hidden />
      <span>{label}</span>
    </button>
  );
}

function Field({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={className}>
      <span className="mb-1.5 block text-sm font-medium text-gray-700">{label}</span>
      {children}
    </label>
  );
}

export default UsersManager;
