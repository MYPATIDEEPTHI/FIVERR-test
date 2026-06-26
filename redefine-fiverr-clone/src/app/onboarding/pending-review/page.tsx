import Link from "next/link";
import { ROUTES } from "@/lib/routes";

export default function OnboardingPendingReviewPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-20 text-[#222325]">
      <div className="mx-auto max-w-2xl rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
          Submission received
        </p>
        <h1 className="mt-3 text-3xl font-bold text-[#222325]">
          Your agency profile is under review
        </h1>
        <p className="mt-3 text-sm text-[#62646a]">
          We have recorded your registration and onboarding details. An admin will verify your
          profile and update the approval status.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={ROUTES.home}
            className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-[#404145] hover:bg-gray-50"
          >
            Back to home
          </Link>
          <Link
            href={ROUTES.signIn}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500"
          >
            Sign in
          </Link>
        </div>
      </div>
    </main>
  );
}

