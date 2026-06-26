"use client";

import React, { useState, use } from "react";
import { CheckCircle, MapPin, Calendar, ChevronDown, ChevronUp, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTalent } from "@/lib/hooks/useTalent";
import { notFound } from "next/navigation";

export default function TalentProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const { talent, loading } = useTalent(resolvedParams.slug);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <p className="text-gray-500">Loading profile…</p>
      </div>
    );
  }

  if (!talent) return notFound();

  return (
    <div className="w-full bg-white min-h-screen">
      {/* Top Navbar */}
      <div className="bg-[#0f172a] text-white sticky top-0 z-30">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <a href="/categories/digital-marketing" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <span className="text-2xl font-bold tracking-tight">RealEstate Club.</span>
                <span className="text-xl text-gray-300">Product Managers</span>
              </a>
            </div>
            <Button className="bg-[#10b981] hover:bg-[#059669] text-white font-semibold px-6 rounded">
              Hire a Product Manager
            </Button>
          </div>
        </div>
      </div>

      {/* Profile Hero */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row gap-10">

          {/* Left: Photo + Hire box */}
          <div className="flex-shrink-0 w-full md:w-[360px]">
            {/* Profile image with clip shape */}
            <div className="relative w-full mb-4">
              <div 
                className="w-full aspect-square bg-gray-200"
                style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 15% 100%, 0 85%)" }}
              >
                <img
                  src={talent.image}
                  alt={talent.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Brand logo in the cut corner */}
              <div 
                className="absolute bottom-0 left-0 w-[15%] aspect-square bg-white flex items-end justify-start"
                style={{ clipPath: "polygon(0 0, 0 100%, 100% 100%)" }}
              >
                <svg className="w-5 h-5 text-[#2050DF] mb-0.5 ml-0.5" fill="currentColor" viewBox="0 0 14 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" clipRule="evenodd" d="M5.31434 0L13.6348 8.63889L7.39445 15.0694L10.2529 18.0278L8.34728 20L0 11.3333L6.21349 4.91667L3.38186 1.98611L5.31434 0ZM5.50223 12.875C5.56933 12.8889 5.62301 12.8889 5.67669 12.875C5.73037 12.8611 5.78405 12.8333 5.87799 12.7222L9.42088 9.05556C9.52824 8.95833 9.55508 8.90278 9.5685 8.84722C9.58192 8.77778 9.58192 8.72222 9.5685 8.66667C9.55508 8.61111 9.51482 8.55556 9.42088 8.45833L8.2936 7.29167C8.19966 7.18056 8.14598 7.15278 8.0923 7.13889C8.0252 7.125 7.97152 7.125 7.91784 7.13889C7.86416 7.15278 7.81048 7.19444 7.71654 7.29167L4.17364 10.9583C4.06628 11.0556 4.03944 11.1111 4.02602 11.1667C4.0126 11.2361 4.0126 11.2917 4.02602 11.3472C4.03944 11.4028 4.0797 11.4583 4.17364 11.5556L5.30092 12.7222C5.39487 12.8333 5.44854 12.8611 5.50223 12.875Z" />
                </svg>
              </div>
            </div>

            {/* Available + Hire button */}
            <div className="flex items-center justify-between gap-4 border border-gray-100 border-l-[3px] border-l-[#10b981] rounded-r-lg px-4 py-2.5 shadow-sm">
              <p className="text-[13px] text-gray-600">
                {talent.name.split(" ")[0]} is <span className="text-[#10b981]">available</span> for hire
              </p>
              <Button className="bg-[#10b981] hover:bg-[#059669] text-white text-sm font-semibold px-4 py-1.5 h-auto whitespace-nowrap rounded">
                Hire {talent.name.split(" ")[0]}
              </Button>
            </div>
          </div>

        {/* Right: Details */}
          <div className="flex-1 mt-2">
            <h1 className="text-3xl font-bold text-[#2050DF] mb-2">{talent.name}</h1>

            {/* Verified Expert */}
            <div className="mb-5">
              <div className="flex items-start gap-3 text-sm text-[#10b981]">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="mt-0.5 shrink-0 text-[#10b981]" role="img">
                  <rect className="text-white" fill="currentColor" x="4.5" y="4.5" width="7" height="7" />
                  <path fill="currentColor" d="m2.3438,5.6562l-2.3438,2.3438,2.3438,2.3438v3.3137h3.3137l2.3425,2.3425,2.3425-2.3425h3.315v-3.315l2.3425-2.3425-2.3425-2.3425v-3.3137h-3.3138l-2.3437-2.3438-2.3438,2.3438h-3.3125v3.3125Zm5.0488,2.7528l2.754-2.7654.9705.9739-3.7245,3.7399-.9705-.9739-1.3672-1.3733.9705-.9752,1.3672,1.3739Z" />
                  <path className="text-white" fillRule="evenodd" clipRule="evenodd" d="M10.1465 5.64374L7.39254 8.4091L6.02535 7.03518L5.05485 8.01039L6.42204 9.38364L7.39254 10.3575L11.117 6.61761L10.1465 5.64374Z" fill="currentColor" />
                </svg>
                <div>
                  <strong className="font-bold text-[#10b981]">Verified Expert&nbsp;</strong><span className="text-[#10b981]">in {talent.expertArea}</span>
                </div>
              </div>
            </div>

            {/* Meta info */}
            <div className="mb-8 flex flex-col gap-4 text-base font-normal text-gray-700">
              <div className="flex items-center gap-3">
                <svg viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg" width="24" height="24" className="h-6 w-6 shrink-0">
                  <path d="m20.57 20.21-3.35-3.36.71-.7 2.64 2.64 6.65-6.64.71.7z" fill="#455065" />
                  <path d="m14.57 29.06-12.5-6.25v-15.62l12.5-6.25 12.3 6.16v.8l-12.3 6.16-11.5-5.75v13.88l11.5 5.75 11.78-5.89.45.89-12.22 6.11zm-10.88-21.56 10.88 5.44 10.86-5.44-10.86-5.44z" fill="#455065" />
                  <path d="m0 0h30v30h-30z" fill="none" />
                </svg>
                <p>Digital Product Manager</p>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-6 w-6 shrink-0 text-[#455065]" />
                <p>{talent.cityState}</p>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="h-6 w-6 shrink-0 text-[#455065]" />
                <p>RealEstate Club member since {talent.memberSince}</p>
              </div>
            </div>

            {/* Expertise chips */}
            <div className="mb-8">
              <p className="text-xs text-gray-700 uppercase mb-2">Expertise</p>
              <div className="flex flex-wrap gap-2">
                {talent.skills.map((skill, i) => (
                  <span
                    key={i}
                    className={`rounded-xl text-[13px] whitespace-nowrap cursor-pointer transition-colors inline-flex items-center justify-center ${
                      i === 0
                        ? "bg-[#0f172a] text-white py-1 px-3 pl-2 gap-2 hover:bg-[#2050DF]"
                        : "bg-transparent text-[#2050DF] ring-1 ring-inset ring-[#2050DF]/50 hover:bg-blue-50 py-1 px-3 gap-1"
                    }`}
                  >
                    {i === 0 && (
                      <svg width="16" height="16" viewBox="0 0 14 14" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="m7 10.5-4.114 2.163.785-4.581L.343 4.837l4.6-.669L7 0l2.057 4.168 4.6.669-3.328 3.245.785 4.581z"></path>
                      </svg>
                    )}
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Bio */}
            <div>
              <p className="text-xs text-gray-700 uppercase mb-2">Bio</p>
              <p className="text-base text-gray-700 font-normal leading-[1.8]">{talent.fullBio}</p>
            </div>

            {/* Divider */}
            <hr className="my-12 border-gray-100" />

            {/* Project Highlights + Expertise columns */}
            <div className="grid md:grid-cols-[1.5fr_1fr] gap-12 mb-16">
              {/* Project History */}
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-6">Project History</h2>
                <div className="space-y-8">
                  {talent.projects.map((project, i) => (
                    <div key={i}>
                      <a href={project.url || "#"} className="text-[#2050DF] hover:underline text-[15px] block mb-2 font-semibold">
                        {project.title}
                      </a>
                      {project.url && (
                        <a href={project.url} className="text-[13px] text-gray-500 hover:underline block mb-3 break-all">
                          {project.url}
                        </a>
                      )}
                      <p className="text-[14px] text-gray-800 leading-[1.6] mb-4">{project.description}</p>
                      
                      {project.longDescription && (
                        <div className="space-y-4">
                          {project.longDescription.map((paragraph, j) => (
                            <p key={j} className="text-[14px] text-gray-600 leading-[1.6] whitespace-pre-wrap">{paragraph}</p>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Expertise */}
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-6">Expertise</h2>
                <div className="flex flex-wrap gap-2">
                  {talent.expertiseTags.map((tag, i) => (
                    <span key={i} className="px-3 py-1.5 bg-white border border-gray-200 text-gray-500 text-[13px] rounded-full hover:bg-gray-50 cursor-pointer">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Work Experience */}
            <WorkExperienceSection workExperience={talent.workExperience} />

            {/* Education */}
            {talent.education && talent.education.length > 0 && (
              <CollapsibleSection title="Education">
                <div className="space-y-8">
                  {talent.education.map((edu, i) => (
                    <div key={i}>
                      <div className="flex items-start justify-between mb-1 gap-4">
                        <p className="font-bold text-gray-900 text-[15px]">{edu.degree}</p>
                        <span className="text-[13px] text-gray-500 uppercase whitespace-nowrap">{edu.period}</span>
                      </div>
                      <a href="#" className="text-[14px] text-[#2050DF] hover:underline">{edu.school}</a>
                    </div>
                  ))}
                </div>
              </CollapsibleSection>
            )}

            {/* Certifications */}
            {talent.certifications && talent.certifications.length > 0 && (
              <CollapsibleSection title="Certifications">
                <div className="space-y-8">
                  {talent.certifications.map((cert, i) => (
                    <div key={i}>
                      <div className="flex items-start justify-between mb-1 gap-4">
                        <p className="font-bold text-gray-900 text-[15px]">{cert.title}</p>
                        <span className="text-[13px] text-[#2050DF] uppercase whitespace-nowrap">{cert.period}</span>
                      </div>
                      <a href="#" className="text-[14px] text-[#2050DF] hover:underline">{cert.institution}</a>
                    </div>
                  ))}
                </div>
              </CollapsibleSection>
            )}

            {/* Skills */}
            {talent.skillsCategories && talent.skillsCategories.length > 0 && (
              <CollapsibleSection title="Skills">
                <div className="space-y-6 mb-8">
                  {talent.skillsCategories.map((category, i) => (
                    <div key={i}>
                      <h3 className="text-[14px] font-bold text-gray-900 mb-1">{category.title}</h3>
                      <p className="text-[14px] leading-[1.8]">
                        {category.skills.map((skill, j) => (
                          <span key={j}>
                            <a href="#" className="text-[#2050DF] hover:underline">{skill}</a>
                            {j < category.skills.length - 1 && <span className="text-gray-400">, </span>}
                          </span>
                        ))}
                      </p>
                    </div>
                  ))}
                </div>
              </CollapsibleSection>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


function WorkExperienceSection({ workExperience }: { workExperience: any[] }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div>
      <div
        className="flex items-center justify-between cursor-pointer py-4 border-t border-gray-100"
        onClick={() => setExpanded(!expanded)}
      >
        <h2 className="text-xl font-bold text-gray-900">Work Experience</h2>
        {expanded ? (
          <ChevronUp className="w-5 h-5 text-gray-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-400" />
        )}
      </div>

      {expanded && (
        <div className="mt-8 space-y-12">
          {workExperience.map((exp, i) => (
            <div key={i} className="flex gap-8">
              {/* Dot and Line */}
              <div className="flex flex-col items-center">
                <div className="w-2 h-2 rounded-full bg-[#2050DF] mt-2 flex-shrink-0" />
                {i < workExperience.length - 1 && (
                  <div className="w-px bg-gray-100 flex-1 mt-4" />
                )}
              </div>
              {/* Content */}
              <div className="flex-1 pb-2">
                <div className="flex items-start justify-between flex-wrap gap-2 mb-1">
                  <p className="font-bold text-gray-900 text-[15px]">{exp.role}</p>
                  <span className="text-[13px] text-gray-500 whitespace-nowrap uppercase">{exp.period}</span>
                </div>
                <div className="text-[14px] text-gray-500 mb-4">{exp.company}</div>
                <ul className="space-y-3">
                  {exp.bullets.map((bullet: string, j: number) => (
                    <li key={j} className="text-[14px] text-gray-500 leading-[1.6] flex gap-3">
                      <span className="text-gray-300 mt-1.5">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function CollapsibleSection({ title, children }: { title: string; children: React.ReactNode }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div>
      <div
        className="flex items-center justify-between cursor-pointer py-4 border-t border-gray-100"
        onClick={() => setExpanded(!expanded)}
      >
        <h2 className="text-xl font-bold text-gray-900">{title}</h2>
        {expanded ? (
          <ChevronUp className="w-5 h-5 text-gray-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-400" />
        )}
      </div>
      {expanded && <div className="mt-6 mb-4">{children}</div>}
    </div>
  );
}
