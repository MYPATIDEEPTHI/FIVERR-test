"use client";

import { type FC, useState } from "react";
import Link from "next/link";
import { exchangeFirebaseIdToken } from "@/lib/auth/exchangeSession";
import { getAuthErrorMessage, signInWithEmail, signOutUser } from "@/lib/firebase/auth";
import { getFirebaseSetupIssue } from "@/lib/firebase/config";
import { ROUTES } from "@/lib/routes";
import type { SignInPanelProps } from "@/types";

async function waitForAppSession(maxAttempts = 12): Promise<boolean> {
  for (let i = 0; i < maxAttempts; i += 1) {
    const res = await fetch("/api/v1/auth/session", { method: "GET", cache: "no-store" });
    if (res.ok) {
      const data = (await res.json()) as { authenticated?: boolean };
      if (data.authenticated) return true;
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  return false;
}

const SignInPanel: FC<SignInPanelProps> = ({
  onSuccess,
  showClose,
  onClose,
  defaultEmail = "",
  hideJoinLink = false,
  subtitle,
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [applicationStatus, setApplicationStatus] = useState<string | null>(null);
  const [email, setEmail] = useState(defaultEmail);
  const [password, setPassword] = useState("");

  const setupIssue = getFirebaseSetupIssue();

  const handleSignIn = async (event: { preventDefault(): void }) => {
    event.preventDefault();
    setError(null);
    setApplicationStatus(null);
    setLoading(true);
    try {
      const firebaseUser = await signInWithEmail(email.trim(), password);
      const idToken = await firebaseUser.getIdToken();
      const exchange = await exchangeFirebaseIdToken(idToken);
      if (!exchange.ok) {
        await signOutUser();
        if (exchange.applicationStatus) {
          setApplicationStatus(exchange.applicationStatus);
        }
        setError(exchange.message ?? "Session setup failed. Please try again.");
        return;
      }

      const sessionReady = await waitForAppSession();
      if (!sessionReady) {
        await signOutUser();
        setError("Your account is inactive or session setup failed. Please contact support.");
        return;
      }

      onSuccess?.();
      onClose?.();
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-90 mx-auto">
      {showClose && onClose && (
        <button
          type="button"
          onClick={onClose}
          className="mb-4 text-sm font-semibold text-[#62646a] hover:text-[#222325]"
          aria-label="Close"
        >
          ✕ Close
        </button>
      )}

      <div className="mb-10">
        <h1 className="text-[#222325] text-[24px] font-bold leading-tight mb-2">Sign in to your account</h1>
        {subtitle ? (
          <p className="text-[#62646a] text-[16px]">{subtitle}</p>
        ) : hideJoinLink ? null : (
          <p className="text-[#62646a] text-[16px]">
            Don't have an account?{" "}
            <Link
              href={ROUTES.onboardingApply}
              onClick={() => onClose?.()}
              className="text-[#222325] font-bold underline hover:no-underline"
            >
              Join here
            </Link>
          </p>
        )}
      </div>

      {setupIssue && (
        <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
          {setupIssue}
        </div>
      )}

      {applicationStatus ? (
        <div className={`mb-4 rounded-lg border px-4 py-3 text-sm ${
          applicationStatus === "REJECTED"
            ? "border-red-200 bg-red-50"
            : "border-amber-200 bg-amber-50"
        }`}>
          <p className={`font-semibold mb-1 ${applicationStatus === "REJECTED" ? "text-red-800" : "text-amber-800"}`}>
            {error}
          </p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-xs text-gray-500 font-medium">Admin status:</span>
            <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${
              applicationStatus === "REJECTED"
                ? "bg-red-100 text-red-700 border border-red-200"
                : applicationStatus === "APPROVED"
                ? "bg-green-100 text-green-700 border border-green-200"
                : "bg-amber-100 text-amber-700 border border-amber-200"
            }`}>
              {applicationStatus}
            </span>
          </div>
        </div>
      ) : error ? (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          <p>{error}</p>
        </div>
      ) : null}

      <form onSubmit={handleSignIn} className="flex flex-col gap-4">
        <div>
          <label className="mb-1 block text-xs font-medium text-[#62646a]" htmlFor="signin-email">
            Email
          </label>
          <input
            id="signin-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="h-11 w-full rounded-lg border border-fiverr-border bg-white px-3 text-sm text-fiverr-dark outline-none focus:border-brand-blue"
            placeholder="name@company.com"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-[#62646a]" htmlFor="signin-password">
            Password
          </label>
          <input
            id="signin-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="h-11 w-full rounded-lg border border-fiverr-border bg-white px-3 text-sm text-fiverr-dark outline-none focus:border-brand-blue"
            placeholder="Enter your password"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full h-11 flex items-center justify-center gap-3 border border-fiverr-border rounded-lg bg-white hover:bg-gray-50 transition-all px-4 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span className="font-bold text-fiverr-dark text-[16px]">
            {loading ? "Signing in…" : "Sign in"}
          </span>
        </button>
      </form>

      <p className="mt-6 text-center text-[12px] text-fiverr-gray">
        <Link href="/" className="underline hover:no-underline">
          Back to home
        </Link>
      </p>
    </div>
  );
};

export default SignInPanel;
