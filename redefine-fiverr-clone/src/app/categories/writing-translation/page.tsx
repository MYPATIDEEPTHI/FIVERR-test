"use client";

import React from "react";
import Link from "next/link";
import { Star, CheckCircle, MapPin, Calendar, ChevronLeft, Map } from "lucide-react";
import { Button } from "@/components/ui/button";
import CategoryTalentList from "@/components/talent/CategoryTalentList";
// import CategoryHeroCopy from "@/components/category/CategoryHeroCopy";
import { getCategoryHeroCopy } from "@/lib/category-hero-copy";


export default function DigitalMarketing() {

  return (
    <div className="w-full bg-[#f4f5f5] min-h-screen overflow-y-auto">
      {/* Top Navbar */}
      <div className="bg-[#0f172a] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold tracking-tight">RealEstate Club.</span>
              <span className="text-xl text-gray-300">Product Managers</span>
            </div>
            <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
              <a href="#" className="hover:text-gray-300">Top 3%</a>
              <a href="#" className="hover:text-gray-300">Hire Talent</a>
              <a href="#" className="hover:text-gray-300">Clients</a>
              <a href="#" className="hover:text-gray-300">Blog</a>
              <a href="#" className="hover:text-gray-300">About Us</a>
              <Button className="bg-[#10b981] hover:bg-[#059669] text-white font-semibold">
                Hire a Product Manager
              </Button>
              <a href="#" className="hover:text-gray-300">Log In</a>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center space-x-6 py-3 text-xs text-gray-400 border-t border-gray-800">
            <span className="text-gray-300 font-medium">Related Skills:</span>
            <a href="#" className="hover:text-white">App Product Managers</a>
            <a href="#" className="hover:text-white">Product Consultants</a>
            <a href="#" className="hover:text-white">Ideation Consultants</a>
            <a href="#" className="hover:text-white">Business Consultants</a>
            <a href="#" className="hover:text-white">Contract Product Managers</a>
            <a href="#" className="hover:text-white">Scrum Product Owners</a>
            <a href="#" className="hover:text-white">E-commerce Product Managers</a>
            <a href="#" className="hover:text-white ml-auto">More ▾</a>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#040a18] via-[#050c1c] to-[#0a1630] pt-12 pb-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* <CategoryHeroCopy config={getCategoryHeroCopy("writing-translation")} /> */}
            
            {/* Hero Cards */}
            <div className="hidden lg:block relative h-[460px] w-full max-w-[340px] ml-auto">
              <div className="absolute right-12 top-8 z-0 opacity-50 transform scale-90 translate-x-8 transition-all duration-300 hover:scale-100 hover:-translate-y-4 hover:translate-x-0 hover:opacity-100 hover:z-30 group cursor-pointer">
                <article className="shadow-2xl bg-white overflow-hidden w-[280px] rounded-lg text-gray-900" data-testid="talent-card">
                  <figure className="m-0 z-0 relative flex bg-white caliber-avatar flex-none w-full h-[280px]" style={{ "--caliber-avatar-clip-path-x": "12.5%", "--caliber-avatar-clip-path-y": "87.5%", "--caliber-avatar-clip-path-x-percentage": 0.125, "--caliber-avatar-clip-path-y-percentage": 0.875 } as React.CSSProperties}>
                    <div className="caliber-avatar-clip flex flex-auto overflow-hidden z-20 bg-gray-200">
                      <img alt="Adan Perez" src="https://assets.toptal.io/images?url=https%3A%2F%2Fbs-uploads.toptal.io%2Fblackfish-uploads%2Fcomponents%2Fdynamo_talent%2F10600072%2Fphoto%2Foptimized%2FAdan%2520Perez-5f017835cb4ad6da879b5b42a870ab65.png" loading="lazy" decoding="async" className="w-full h-full object-cover aspect-square" />
                    </div>
                  </figure>
                </article>
              </div>

              <div className="absolute right-6 top-4 z-10 opacity-80 transform scale-95 translate-x-4 transition-all duration-300 hover:scale-100 hover:-translate-y-4 hover:translate-x-0 hover:opacity-100 hover:z-30 group cursor-pointer">
                <article className="shadow-2xl bg-white overflow-hidden w-[280px] rounded-lg text-gray-900" data-testid="talent-card">
                  <figure className="m-0 z-0 relative flex bg-white caliber-avatar flex-none w-full h-[280px]" style={{ "--caliber-avatar-clip-path-x": "12.5%", "--caliber-avatar-clip-path-y": "87.5%", "--caliber-avatar-clip-path-x-percentage": 0.125, "--caliber-avatar-clip-path-y-percentage": 0.875 } as React.CSSProperties}>
                    <div className="caliber-avatar-clip flex flex-auto overflow-hidden z-20 bg-gray-200">
                      <img alt="Maureen Sarewitz" src="https://assets.toptal.io/images?url=https%3A%2F%2Fbs-uploads.toptal.io%2Fblackfish-uploads%2Fcomponents%2Fdynamo_talent%2F10608086%2Fphoto%2Foptimized%2FMaureen%2520Sarewitz-363d9b2e8552fc2a97ae55e470fcccaf.png" loading="lazy" decoding="async" className="w-full h-full object-cover aspect-square" />
                    </div>
                  </figure>
                </article>
              </div>

              <div className="absolute right-0 top-0 z-20 transition-all duration-300 hover:-translate-y-4 group">
                <article className="shadow-2xl bg-white w-[280px] rounded-lg text-gray-900 border border-gray-100" data-testid="talent-card">
                  <figure className="m-0 z-0 relative flex bg-white caliber-avatar flex-none w-full h-[280px]" style={{ "--caliber-avatar-clip-path-x": "12.5%", "--caliber-avatar-clip-path-y": "87.5%", "--caliber-avatar-clip-path-x-percentage": 0.125, "--caliber-avatar-clip-path-y-percentage": 0.875 } as React.CSSProperties}>
                    <div className="caliber-avatar-clip flex flex-auto overflow-hidden z-20 bg-gray-200 aspect-square">
                      <img alt="Brion Roberto" src="https://assets.toptal.io/images?url=https%3A%2F%2Fbs-uploads.toptal.io%2Fblackfish-uploads%2Fcomponents%2Fdynamo_talent%2F10608095%2Fphoto%2Foptimized%2FBrion%2520Roberto-bf3e411b7f5e54acfc5aca71640452c3.png" loading="lazy" decoding="async" className="w-full h-full object-cover aspect-square" />
                    </div>
                    <a className="box-border border-0 border-solid px-2 caliber-avatar-clip outline-none absolute w-full h-full flex items-center justify-center text-white text-center bg-[#0f172a]/70 transition-opacity duration-200 opacity-0 hover:opacity-100 focus:opacity-100 peer z-30 decoration-inherit no-underline text-xs font-regular" href="#brion-roberto" aria-label="View Brion Roberto">View Brion Roberto</a>
                    <svg className="block align-middle absolute z-30 text-[#0f172a] pointer-events-none" fill="currentColor" viewBox="0 0 14 20" xmlns="http://www.w3.org/2000/svg" style={{ bottom: "3.5px", left: "3.5px", height: "17.5px" }}>
                      <path fillRule="evenodd" clipRule="evenodd" d="M5.31434 0L13.6348 8.63889L7.39445 15.0694L10.2529 18.0278L8.34728 20L0 11.3333L6.21349 4.91667L3.38186 1.98611L5.31434 0ZM5.50223 12.875C5.56933 12.8889 5.62301 12.8889 5.67669 12.875C5.73037 12.8611 5.78405 12.8333 5.87799 12.7222L9.42088 9.05556C9.52824 8.95833 9.55508 8.90278 9.5685 8.84722C9.58192 8.77778 9.58192 8.72222 9.5685 8.66667C9.55508 8.61111 9.51482 8.55556 9.42088 8.45833L8.2936 7.29167C8.19966 7.18056 8.14598 7.15278 8.0923 7.13889C8.0252 7.125 7.97152 7.125 7.91784 7.13889C7.86416 7.15278 7.81048 7.19444 7.71654 7.29167L4.17364 10.9583C4.06628 11.0556 4.03944 11.1111 4.02602 11.1667C4.0126 11.2361 4.0126 11.2917 4.02602 11.3472C4.03944 11.4028 4.0797 11.4583 4.17364 11.5556L5.30092 12.7222C5.39487 12.8333 5.44854 12.8611 5.50223 12.875Z" fill="currentColor"></path>
                    </svg>
                  </figure>
                  <div className="flex flex-col items-start gap-1 p-6">
                    <a href="#brion-roberto" className="text-[#2050DF] visited:text-[#2050DF] font-semibold text-lg hover:underline">Brion Roberto</a>
                    <div className="pl-5 text-sm relative flex flex-wrap items-center text-[#10b981]">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute top-0.5 text-[#10b981] -ml-5" role="img" aria-label="Verified Badge">
                        <rect className="text-white" fill="currentColor" x="4.5" y="4.5" width="7" height="7"></rect>
                        <path fill="currentColor" d="m2.3438,5.6562l-2.3438,2.3438,2.3438,2.3438v3.3137h3.3137l2.3425,2.3425,2.3425-2.3425h3.315v-3.315l2.3425-2.3425-2.3425-2.3425v-3.3137h-3.3138l-2.3437-2.3438-2.3438,2.3438h-3.3125v3.3125Zm5.0488,2.7528l2.754-2.7654.9705.9739-3.7245,3.7399-.9705-.9739-1.3672-1.3733.9705-.9752,1.3672,1.3739Z"></path>
                        <path className="text-white" fillRule="evenodd" clipRule="evenodd" d="M10.1465 5.64374L7.39254 8.4091L6.02535 7.03518L5.05485 8.01039L6.42204 9.38364L7.39254 10.3575L11.117 6.61761L10.1465 5.64374Z" fill="currentColor"></path>
                      </svg>
                      <strong className="font-bold">Verified Expert&nbsp;</strong><span className="inline-block">in Product Management</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-600 mt-1">
                      <svg viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg" width="24" height="24" className="w-4 h-4">
                        <path d="m20.57 20.21-3.35-3.36.71-.7 2.64 2.64 6.65-6.64.71.7z" fill="#455065"></path>
                        <path d="m14.57 29.06-12.5-6.25v-15.62l12.5-6.25 12.3 6.16v.8l-12.3 6.16-11.5-5.75v13.88l11.5 5.75 11.78-5.89.45.89-12.22 6.11zm-10.88-21.56 10.88 5.44 10.86-5.44-10.86-5.44z" fill="#455065"></path>
                        <path d="m0 0h30v30h-30z" fill="none"></path>
                      </svg>
                      Digital Product Manager
                    </div>
                    <div className="flex flex-col w-full items-start mt-4">
                      <span className="mb-2 text-gray-500 font-bold text-[10px] uppercase tracking-wider">Previously at</span>
                      <img alt="AB InBev" src="https://assets.toptal.io/images?url=https%3A%2F%2Fbs-uploads.toptal.io%2Fblackfish-uploads%2Fcomponents%2Fcompany_logo%2F10394312%2Fdark_image%2Foptimized%2FAB%2520InBev-37022e6f4f5afc5920cdeb964e06a288.svg" className="h-8" loading="lazy" />
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </div>



      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-xs font-bold text-gray-400 tracking-wider uppercase mb-6">
          Hire Freelance Digital Product Managers in the <span className="text-[#888]">UTC-08:00 America/Los Angeles Time Zone</span>
        </p>
        
        <div className="grid lg:grid-cols-3 gap-8">
                    <CategoryTalentList categorySlug="writing-translation" />

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Advantage Box */}
            <div className="bg-gray-200 rounded-lg p-8 border border-gray-100">
              <p className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-4">
                The RealEstate Club Advantage
              </p>
              <h3 className="text-2xl font-bold text-gray-900 leading-snug mb-4">
                98% of RealEstate Club clients choose to hire our talent after a risk-free trial.
              </h3>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                RealEstate Club's screening and matching process ensures exceptional talent are matched to your precise needs.
              </p>
              <Button className="w-full bg-[#10b981] hover:bg-[#059669] text-white py-6 text-base font-semibold">
                Start Hiring
              </Button>
            </div>
            
            {/* Guide Box */}
            <div className="bg-white rounded-lg p-8 border border-gray-100 shadow-sm">
              <p className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-4">
                A Hiring Guide
              </p>
              <h3 className="text-xl font-bold text-[#2050DF] hover:underline cursor-pointer leading-snug mb-4">
                Guide to Hiring a Great Digital Product Manager
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Digital product managers are strategic, adaptable leaders who steer digital products from concept to launch and beyond. They bring together teams from business, engineering, design, and marketing and guide decisions that deliver lasting customer value and meaningful strategic outcomes. Their ability to grasp complex technical environments quickly makes them perfectly positioned to spearhead digital experiences that exploit digital potential.
              </p>
              <Button className="w-full bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 shadow-none">
                Read Hiring Guide
              </Button>
            </div>
            

          </div>
        </div>
      </div>
    </div>
  );
}
