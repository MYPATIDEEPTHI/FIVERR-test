"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import PublicRouteGate from "@/components/auth/PublicRouteGate";
import SignInPanel from "@/components/auth/SignInPanel";
import { ROUTES } from "@/lib/routes";

function SignInContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || ROUTES.dashboard;
  const defaultEmail = "";

  return (
    <PublicRouteGate redirectTo={redirect}>
      <div className="min-h-screen bg-white">
        <header className="border-b border-gray-200">
          <div className="mx-auto flex h-16 max-w-[76rem] items-center px-4 sm:px-6 lg:px-8">
            <Link href="/" className="text-xl font-bold tracking-tight text-[#404145]">
              RealEstate Club<span className="text-[#1dbf73]">.</span>
            </Link>
          </div>
        </header>

        <main className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-[76rem] flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
          <SignInPanel
            defaultEmail={defaultEmail}
            onSuccess={() => {
              router.push(redirect);
              router.refresh();
            }}
          />
        </main>
      </div>
    </PublicRouteGate>
  );
}

export default function SignInPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <SignInContent />
    </Suspense>
  );
}
