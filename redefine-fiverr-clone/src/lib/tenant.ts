const TENANT_PREFIX = "tenant_";

function sanitizeTenantSegment(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .split("/")[0]
    .split(":")[0]
    .replace(/[^a-z0-9_-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function normalizeTenantId(value: string | null | undefined): string | null {
  const segment = sanitizeTenantSegment(value ?? "");
  if (!segment) return null;
  return segment.startsWith(TENANT_PREFIX) ? segment : `${TENANT_PREFIX}${segment}`;
}

export function resolveTenantIdFromHost(hostHeader: string | null | undefined): string | null {
  const host = sanitizeTenantSegment(hostHeader ?? "");
  if (!host) return null;

  const subdomain = host.split(".")[0];
  if (!subdomain) return null;

  return `${TENANT_PREFIX}${subdomain}`;
}

export function resolveTenantIdClient(explicitTenantId?: string | null): string | null {
  const providedTenantId = normalizeTenantId(explicitTenantId);
  if (providedTenantId) return providedTenantId;

  if (typeof window !== "undefined") {
    return resolveTenantIdFromHost(window.location.hostname);
  }

  return resolveTenantIdFromHost(null);
}

export function requireTenantIdClient(explicitTenantId?: string | null): string {
  const tenantId = resolveTenantIdClient(explicitTenantId);
  if (!tenantId) {
    throw new Error("Unable to resolve tenant id.");
  }
  return tenantId;
}
