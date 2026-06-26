"use client";

import React from "react";
import SignInPanel from "@/components/auth/SignInPanel";
import type { AuthModalProps } from "@/types";

const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  defaultEmail,
  hideJoinLink,
  signInSubtitle,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="relative w-full max-w-[800px] h-[600px] bg-white rounded-lg shadow-2xl overflow-hidden flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
      >
        <div className="hidden md:flex relative w-1/2 bg-[#400d12] flex-col p-10 overflow-hidden">
          <div className="absolute inset-x-0 bottom-0 pointer-events-none translate-y-4">
            <img
              src="https://fiverr-res.cloudinary.com/npm-assets/layout-service/standard.0638957.png"
              alt="Setup illustration banner"
              className="w-full h-auto object-contain object-bottom"
            />
          </div>

          <div className="relative z-10 pt-4">
            <h2 className="text-white text-[32px] font-bold leading-[1.2] mb-10">
              Success starts <br /> here
            </h2>

            <ul className="space-y-6">
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 flex items-center justify-center bg-white/20 rounded-full">
                  <svg width="10" height="10" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="m1.25 9.306 3.92 3.92 9.58-10.452" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <p className="text-white text-[16px] font-bold">Over 700 categories</p>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 flex items-center justify-center bg-white/20 rounded-full">
                  <svg width="10" height="10" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="m1.25 9.306 3.92 3.92 9.58-10.452" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <p className="text-white text-[16px] font-bold">Quality work done faster</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 flex items-center justify-center bg-white/20 rounded-full mt-0.5">
                  <svg width="10" height="10" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="m1.25 9.306 3.92 3.92 9.58-10.452" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <p className="text-white text-[16px] font-bold">Access to talent and businesses across the globe</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-center overflow-y-auto bg-white p-8 md:p-12">
          <div id="auth-modal-title" className="sr-only">
            Sign in to your account
          </div>
          <SignInPanel
            onSuccess={onSuccess}
            onClose={onClose}
            defaultEmail={defaultEmail}
            hideJoinLink={hideJoinLink}
            subtitle={signInSubtitle}
          />
          <p className="mx-auto mt-10 max-w-[360px] text-center text-[12px] leading-relaxed text-[#74767e]">
            By joining, you agree to the RealEstate Club Terms of Service and to occasionally receive emails from us.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
