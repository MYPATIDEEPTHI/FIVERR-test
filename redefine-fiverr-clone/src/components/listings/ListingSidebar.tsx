"use client";

import React from "react";
import type { RecentLaunch, ForumDiscussion, RelatedCategory } from "@/types";

interface ListingSidebarProps {
  recentLaunches: RecentLaunch[];
  forumDiscussions: ForumDiscussion[];
  relatedCategories: RelatedCategory[];
  currentCategoryName?: string;
}

const ListingSidebar: React.FC<ListingSidebarProps> = ({
  recentLaunches,
  forumDiscussions,
  relatedCategories,
  currentCategoryName,
}) => {
  return (
    <div className="w-[300px] shrink-0 flex flex-col gap-6">
      <div>
        <div className="flex items-center gap-[8px] text-[15px] font-semibold text-[#374151]">
          <span className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse" />
          Recent launches
        </div>
        {recentLaunches.length > 0 ? (
          <>
            <div className="text-[13px] text-[#6b7280] leading-relaxed mt-2 mb-2">
              Recent {currentCategoryName?.toLowerCase() || "product"} launches focus on new features and improvements.
            </div>
            <div className="flex flex-col gap-[2px]">
              {recentLaunches.map((r) => (
                <div
                  key={r.id}
                  className="grid grid-cols-[40px_1fr] gap-x-[10px] p-[8px] rounded-lg items-start transition-colors hover:bg-[#f9fafb]"
                >
                  <img
                    className="w-10 h-10 rounded-[10px] border-2 border-[#e5e7eb]"
                    src={r.logo}
                    alt={r.name}
                    loading="lazy"
                  />
                  <div>
                    <div className="flex justify-between items-start">
                      <div className="text-[13px] font-semibold text-[#111827]">{r.name}</div>
                      <div className="text-[11px] text-[#9ca3af] mt-px">{r.timeAgo}</div>
                    </div>
                    <div className="text-[12px] text-[#6b7280]">{r.tagline}</div>
                  </div>
                </div>
              ))}
            </div>
            <span className="text-[13px] font-semibold py-[8px] px-4 rounded-full border-2 border-[#e5e7eb] bg-white text-[#374151] cursor-pointer text-center mt-[6px] inline-block transition-colors hover:bg-[#f9fafb]">
              See all recent launches
            </span>
          </>
        ) : (
          <div className="text-[13px] text-[#9ca3af] mt-2">No recent launches yet.</div>
        )}
      </div>

      <div>
        <div className="text-[14px] font-semibold text-[#374151] mb-3">Forum discussions</div>
        {forumDiscussions.length > 0 ? (
          <div className="flex flex-col gap-[2px]">
            {forumDiscussions.map((f) => (
              <div
                key={f.id}
                className="flex flex-col gap-[6px] p-[14px] rounded-lg transition-colors relative hover:bg-[#f9fafb]"
              >
                <div className="flex items-center gap-[6px]">
                  {f.user.avatar && (
                    <img className="w-[18px] h-[18px] rounded-full" src={f.user.avatar} alt={f.user.name} loading="lazy" />
                  )}
                  <span className="text-[12px] text-[#9ca3af]">{f.user.name}</span>
                  {f.isVerifiedUser && (
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="7" fill="#17B26A" />
                      <path stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="m5 8 2 2 4-4" />
                    </svg>
                  )}
                </div>
                <div className="text-[13px] font-semibold text-[#111827] leading-snug">{f.title}</div>
                <div className="text-[12px] text-[#6b7280] leading-relaxed line-clamp-2">{f.excerpt}</div>
                <div className="flex justify-between text-[11px] text-[#9ca3af] mt-[2px]">
                  <span>{f.commentCount} comments • {f.viewCount} views</span>
                  <span>{f.createdAt}</span>
                </div>
              </div>
            ))}
            <span className="text-[13px] font-semibold py-[8px] px-4 rounded-full border-2 border-[#e5e7eb] bg-white text-[#374151] cursor-pointer text-center mt-[6px] inline-block transition-colors hover:bg-[#f9fafb]">
              See more forum threads
            </span>
          </div>
        ) : (
          <div className="text-[13px] text-[#9ca3af]">No forum discussions yet.</div>
        )}
      </div>

      {relatedCategories.length > 0 && (
        <div>
          <div className="text-[14px] font-semibold text-[#374151] mb-3">
            More in {currentCategoryName || "this category"}
          </div>
          <div className="flex flex-col gap-[10px]">
            {relatedCategories.map((c) => (
              <a
                key={c.id}
                className="text-[14px] text-[#4b5563] font-medium hover:text-[#3b82f6]"
                href={c.href}
              >
                {c.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ListingSidebar;
