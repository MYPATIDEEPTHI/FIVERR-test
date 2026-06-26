"use client";

import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";
import AuthModal from "@/components/common/AuthModal";
import { getFirebaseAuth } from "@/lib/firebase/client";
import { getAuthErrorMessage, signOutUser } from "@/lib/firebase/auth";
import { persistOnboardingRegistrationClient } from "@/lib/firebase/onboarding-client-persist";
import { ROUTES } from "@/lib/routes";
import type { OnboardingFormData } from "@/types";

const INITIAL_FORM: OnboardingFormData = {
  ownerName: "",
  email: "",
  password: "",
  companyName: "",
  companyId: "",
  phone: "",
  description: "",
  website: "",
};

export default function AgencySignUpForm() {
  const router = useRouter();
  const [formData, setFormData] = useState<OnboardingFormData>(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const auth = getFirebaseAuth();
      if (!auth) {
        throw new Error("Firebase Auth is not available. Check your .env configuration.");
      }

      // 1) Create credentials in Firebase Auth.
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email.trim(),
        formData.password
      );
      const firebaseUid = userCredential.user.uid;

      // 2) Persist onboarding metadata with the signed-in Firebase user.
      await persistOnboardingRegistrationClient({
        tenantId: "",
        firebaseUid,
        ownerName: formData.ownerName.trim(),
        email: formData.email.trim(),
        companyName: formData.companyName.trim(),
        companyId: formData.companyId.trim(),
        phone: formData.phone.trim(),
        description: formData.description.trim(),
        website: formData.website.trim(),
      });

      // Hello Stores pattern: sign out and prompt explicit sign-in before dashboard.
      await signOutUser();

      setRegisteredEmail(formData.email.trim());
      setSuccessMessage("Registration successful! Please sign in with your new credentials.");
      setShowSignInModal(true);
    } catch (err: unknown) {
      setError(getAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 text-[#222325]">
      <form
        onSubmit={handleFormSubmit}
        className="w-full max-w-2xl space-y-6 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm"
      >
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[#222325]">Fiverr Partner Hub Onboarding</h2>
          <p className="mt-1 text-sm text-[#62646a]">
            Register your enterprise agency profile to join the platform.
          </p>
        </div>

        {successMessage ? (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
            {successMessage}
          </div>
        ) : null}

        {error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs font-mono text-red-700">
            {error}
          </div>
        ) : null}

        <div className="space-y-4 border-b border-gray-200 pb-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-600 font-mono">
            01. Identity Context
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#62646a]">Owner / Full Name</label>
              <input
                type="text"
                name="ownerName"
                autoComplete="name"
                required
                value={formData.ownerName}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#62646a]">
                Corporate Email Address
              </label>
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[#62646a]">Access Password</label>
            <input
              type="password"
              name="password"
              autoComplete="new-password"
              required
              minLength={6}
              value={formData.password}
              onChange={handleInputChange}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-600 font-mono">
            02. Corporate Profile
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#62646a]">
                Company Registered Name
              </label>
              <input
                type="text"
                name="companyName"
                required
                value={formData.companyName}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#62646a]">
                Company Registration ID / Tax Hash
              </label>
              <input
                type="text"
                name="companyId"
                required
                value={formData.companyId}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#62646a]">Contact Phone (E.164)</label>
              <input
                type="text"
                name="phone"
                required
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#62646a]">Website URL (Optional)</label>
              <input
                type="url"
                name="website"
                value={formData.website}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[#62646a]">
              Operational Summary Description
            </label>
            <textarea
              name="description"
              required
              rows={3}
              value={formData.description}
              onChange={handleInputChange}
              className="w-full resize-none rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-medium transition-colors hover:bg-emerald-500 disabled:opacity-50"
        >
          {loading ? "Initializing Corporate Logs..." : "Submit Agency Application"}
        </button>
      </form>

      <AuthModal
        isOpen={showSignInModal}
        onClose={() => setShowSignInModal(false)}
        defaultEmail={registeredEmail}
        hideJoinLink
        signInSubtitle="Sign in with your registered email and password to open your dashboard."
        onSuccess={() => {
          router.push(ROUTES.dashboard);
          router.refresh();
        }}
      />
    </div>
  );
}
