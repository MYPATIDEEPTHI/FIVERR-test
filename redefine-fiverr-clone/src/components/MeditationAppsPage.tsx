"use client";

import React, { useState } from "react";
import RichTextCommentBox from "./RichTextCommentBox";
import CategoryDetailPage from "./listings/CategoryDetailPage";
import type {
  BreadcrumbItem, CategoryHeaderData, Listing, RecentLaunch,
  ForumDiscussion, RelatedCategory, CategorySummary, PromotedListing
} from "@/types";

const listings: Listing[] = [
  { id: "1", categoryId: "meditation", categorySlug: "meditation-apps", subcategoryId: "", subcategorySlug: "", name: "Endel", slug: "endel", logo: "https://ph-files.imgix.net/d8561c5e-a7aa-46e9-a6c1-a4df956299a4.png?auto=compress,format&fit=crop&h=48&w=48", tagline: "Endel is a cross-platform audio ecosystem", ratingAverage: 4.9, reviewCount: 42, categoryTags: ["Sleep apps","Mental Health"], featureTags: ["ios"], badges: [{id:"b1",type:"golden-kitty",label:"Golden Kitty",imageUrl:"https://ph-static.imgix.net/badges/GoldenKittySmall.svg"},{id:"b2",type:"daily-rank",label:"#3 day",rank:3,period:"day",imageUrl:"https://ph-static.imgix.net/badges/dailybadge3.svg"}], status: "approved", isFeatured: false, isVerified: false, createdAt: "", updatedAt: "", createdBy: {id:"",name:""} },
  { id: "2", categoryId: "meditation", categorySlug: "meditation-apps", subcategoryId: "", subcategorySlug: "", name: "Earth.fm", slug: "earth-fm", logo: "https://ph-files.imgix.net/951cf400-7c42-4a5b-b60c-ac390bcfe86d.png?auto=compress,format&fit=crop&h=48&w=48", tagline: "Like Spotify, but for natural soundscapes", ratingAverage: 4.9, reviewCount: 12, categoryTags: ["Outdoors platforms","Mental Health"], featureTags: ["android"], badges: [{id:"b3",type:"golden-kitty",label:"Golden Kitty",imageUrl:"https://ph-static.imgix.net/badges/GoldenKittySmall.svg"},{id:"b4",type:"monthly-rank",label:"#5 month",rank:5,period:"month",imageUrl:"https://ph-static.imgix.net/badges/monthlybadge5.svg"}], status: "approved", isFeatured: false, isVerified: false, createdAt: "", updatedAt: "", createdBy: {id:"",name:""} },
  { id: "3", categoryId: "meditation", categorySlug: "meditation-apps", subcategoryId: "", subcategorySlug: "", name: "Fitmap App", slug: "fitmap-app", logo: "https://ph-files.imgix.net/d496f6a4-e7a5-47ae-885b-8083035f5a6a.png?auto=compress,format&fit=crop&h=48&w=48", tagline: "Wellness planner, reminders & rewards for health & happiness", ratingAverage: 4.8, reviewCount: 12, categoryTags: ["Scheduling software","Sleep apps"], featureTags: ["guided meditations"], status: "approved", isFeatured: false, isVerified: false, createdAt: "", updatedAt: "", createdBy: {id:"",name:""} },
  { id: "4", categoryId: "meditation", categorySlug: "meditation-apps", subcategoryId: "", subcategorySlug: "", name: "Calm", slug: "calm", logo: "https://ph-files.imgix.net/fa850061-a8dc-49b4-b524-5f501b0f9ad2.png?auto=compress,format&fit=crop&h=48&w=48", tagline: "Find your calm", ratingAverage: 4.4, reviewCount: 11, categoryTags: ["Sleep apps","Mental Health"], featureTags: ["guided meditations"], badges: [{id:"b5",type:"daily-rank",label:"#2 day",rank:2,period:"day",imageUrl:"https://ph-static.imgix.net/badges/dailybadge2.svg"}], usedBy: {count:3,companies:[{id:"c1",name:"SkillZilla",slug:"skillzilla"},{id:"c2",name:"Psychpedia",slug:"psychpedia"}]}, status: "approved", isFeatured: false, isVerified: false, createdAt: "", updatedAt: "", createdBy: {id:"",name:""} },
  { id: "5", categoryId: "meditation", categorySlug: "meditation-apps", subcategoryId: "", subcategorySlug: "", name: "Clearmind", slug: "clearmind", logo: "https://ph-files.imgix.net/109aceb8-b4d7-42c0-9b10-5491c4ae64bb.gif?auto=compress,format&fit=crop&h=48&w=48", tagline: "Personalised AI Therapy for All", ratingAverage: 4.9, reviewCount: 7, categoryTags: ["AI Chatbots","Activity tracking","Therapy apps"], featureTags: ["mood tracking"], status: "approved", isFeatured: false, isVerified: false, createdAt: "", updatedAt: "", createdBy: {id:"",name:""} },
  { id: "6", categoryId: "meditation", categorySlug: "meditation-apps", subcategoryId: "", subcategorySlug: "", name: "GratiTune", slug: "gratitune", logo: "https://ph-files.imgix.net/643e5f42-bbc7-4583-aded-cad818a7e64b.svg?auto=compress,format&fit=crop&h=48&w=48", tagline: "Where your words end, we find music for you!", ratingAverage: 4.3, reviewCount: 213, categoryTags: ["Writing assistants","Mental Health"], featureTags: ["music"], status: "approved", isFeatured: false, isVerified: false, createdAt: "", updatedAt: "", createdBy: {id:"",name:""} },
  { id: "7", categoryId: "meditation", categorySlug: "meditation-apps", subcategoryId: "", subcategorySlug: "", name: "Headspace", slug: "headspace", logo: "https://ph-files.imgix.net/27bca28d-04a9-476b-87fc-d974f6fcb4a8.jpeg?auto=compress,format&fit=crop&h=48&w=48", tagline: "Live a healthier and happier in just a few minutes a day", ratingAverage: 4.7, reviewCount: 6, categoryTags: ["Sleep apps","Mental Health"], featureTags: ["sleep soundscapes"], badges: [{id:"b6",type:"monthly-rank",label:"#2 month",rank:2,period:"month",imageUrl:"https://ph-static.imgix.net/badges/monthlybadge2.svg"},{id:"b7",type:"weekly-rank",label:"#1 week",rank:1,period:"week",imageUrl:"https://ph-static.imgix.net/badges/weeklybadge1.svg"},{id:"b8",type:"daily-rank",label:"#1 day",rank:1,period:"day",imageUrl:"https://ph-static.imgix.net/badges/dailybadge1.svg"}], status: "approved", isFeatured: false, isVerified: false, createdAt: "", updatedAt: "", createdBy: {id:"",name:""} },
  { id: "8", categoryId: "meditation", categorySlug: "meditation-apps", subcategoryId: "", subcategorySlug: "", name: "Urso", slug: "urso", logo: "https://ph-files.imgix.net/51201e5b-ec8a-4894-93e3-327b90801bbd.png?auto=compress,format&fit=crop&h=48&w=48", tagline: "A mobile game that takes care of your mental health", ratingAverage: 4.6, reviewCount: 6, categoryTags: ["Sleep apps","Mental Health"], featureTags: ["guided meditations"], badges: [{id:"b9",type:"weekly-rank",label:"#3 week",rank:3,period:"week",imageUrl:"https://ph-static.imgix.net/badges/weeklybadge3.svg"},{id:"b10",type:"daily-rank",label:"#1 day",rank:1,period:"day",imageUrl:"https://ph-static.imgix.net/badges/dailybadge1.svg"}], status: "approved", isFeatured: false, isVerified: false, createdAt: "", updatedAt: "", createdBy: {id:"",name:""} },
  { id: "9", categoryId: "meditation", categorySlug: "meditation-apps", subcategoryId: "", subcategorySlug: "", name: "HZP", slug: "hzp", logo: "https://ph-files.imgix.net/f3ff33c5-1f84-41f3-93be-7897f4072804.png?auto=compress,format&fit=crop&h=48&w=48", tagline: "Solfeggio Frequencies & 432 Hz Music", ratingAverage: 4.0, reviewCount: 4, categoryTags: ["Live streaming platforms","Sleep apps"], featureTags: ["health & fitness"], status: "approved", isFeatured: false, isVerified: false, createdAt: "", updatedAt: "", createdBy: {id:"",name:""} },
  { id: "10", categoryId: "meditation", categorySlug: "meditation-apps", subcategoryId: "", subcategorySlug: "", name: "Brain.fm", slug: "brain-fm", logo: "https://ph-files.imgix.net/bd5d9db4-e9bf-4571-9ff6-37db0599b01f.gif?auto=compress,format&fit=crop&h=48&w=48", tagline: "Functional music to improve focus", ratingAverage: 5.0, reviewCount: 7, categoryTags: ["Sleep apps","Mental Health"], featureTags: ["sleep soundscapes"], badges: [{id:"b11",type:"monthly-rank",label:"#2 month",rank:2,period:"month",imageUrl:"https://ph-static.imgix.net/badges/monthlybadge2.svg"},{id:"b12",type:"weekly-rank",label:"#1 week",rank:1,period:"week",imageUrl:"https://ph-static.imgix.net/badges/weeklybadge1.svg"},{id:"b13",type:"daily-rank",label:"#1 day",rank:1,period:"day",imageUrl:"https://ph-static.imgix.net/badges/dailybadge1.svg"}], status: "approved", isFeatured: false, isVerified: false, createdAt: "", updatedAt: "", createdBy: {id:"",name:""} },
  { id: "11", categoryId: "meditation", categorySlug: "meditation-apps", subcategoryId: "", subcategorySlug: "", name: "Level Supermind", slug: "level-supermind", logo: "https://ph-files.imgix.net/a987da55-f28f-463c-8f82-8a12fcaf04c2.jpeg?auto=compress,format&fit=crop&h=48&w=48", tagline: "Focus & Anxiety Relief", ratingAverage: 4.8, reviewCount: 24, categoryTags: ["Health & Fitness","Mental Health"], featureTags: ["guided meditations"], badges: [{id:"b14",type:"golden-kitty",label:"Golden Kitty",imageUrl:"https://ph-static.imgix.net/badges/GoldenKittySmall.svg"},{id:"b15",type:"daily-rank",label:"#4 day",rank:4,period:"day",imageUrl:"https://ph-static.imgix.net/badges/dailybadge4.svg"}], status: "approved", isFeatured: false, isVerified: false, createdAt: "", updatedAt: "", createdBy: {id:"",name:""} },
  { id: "12", categoryId: "meditation", categorySlug: "meditation-apps", subcategoryId: "", subcategorySlug: "", name: "Zario Screen Time AI", slug: "zario", logo: "https://ph-files.imgix.net/8733532c-3f48-40fb-9eef-112f1e5c1d25.png?auto=compress,format&fit=crop&h=48&w=48", tagline: "Take action against distraction", ratingAverage: 5.0, reviewCount: 6, categoryTags: ["Productivity","Mental Health"], featureTags: ["android"], badges: [{id:"b16",type:"weekly-rank",label:"#5 week",rank:5,period:"week",imageUrl:"https://ph-static.imgix.net/badges/weeklybadge5.svg"},{id:"b17",type:"daily-rank",label:"#1 day",rank:1,period:"day",imageUrl:"https://ph-static.imgix.net/badges/dailybadge1.svg"}], status: "approved", isFeatured: false, isVerified: false, createdAt: "", updatedAt: "", createdBy: {id:"",name:""} },
  { id: "13", categoryId: "meditation", categorySlug: "meditation-apps", subcategoryId: "", subcategorySlug: "", name: "Medito", slug: "medito", logo: "https://ph-files.imgix.net/b43d7148-7666-43c9-a88d-31b13b640b91.png?auto=compress,format&fit=crop&h=48&w=48", tagline: "Building a more mindful world", ratingAverage: 5.0, reviewCount: 5, categoryTags: ["Mental Health"], featureTags: ["guided meditations"], badges: [{id:"b18",type:"daily-rank",label:"#2 day",rank:2,period:"day",imageUrl:"https://ph-static.imgix.net/badges/dailybadge2.svg"}], status: "approved", isFeatured: false, isVerified: false, createdAt: "", updatedAt: "", createdBy: {id:"",name:""} },
  { id: "14", categoryId: "meditation", categorySlug: "meditation-apps", subcategoryId: "", subcategorySlug: "", name: "Olo", slug: "olo", logo: "https://ph-files.imgix.net/385ed532-75b9-40e2-95fd-91df32e8d353.gif?auto=compress,format&fit=crop&h=48&w=48", tagline: "Achieve more by rewiring your nervous system with sound", ratingAverage: 5.0, reviewCount: 4, categoryTags: ["Sleep apps","Mental Health"], featureTags: ["guided meditations"], usedBy: {count:1,companies:[{id:"c3",name:"Pausa",slug:"pausa"}]}, status: "approved", isFeatured: false, isVerified: false, createdAt: "", updatedAt: "", createdBy: {id:"",name:""} },
  { id: "15", categoryId: "meditation", categorySlug: "meditation-apps", subcategoryId: "", subcategorySlug: "", name: "Innertune", slug: "innertune", logo: "https://ph-files.imgix.net/cd899433-75fb-4bcc-94a8-35bb8a06b3ba.jpeg?auto=compress,format&fit=crop&h=48&w=48", tagline: "Empower Yourself from Within with Positive Affirmations", ratingAverage: 5.0, reviewCount: 3, categoryTags: ["Sleep apps"], featureTags: ["health & fitness"], status: "approved", isFeatured: false, isVerified: false, createdAt: "", updatedAt: "", createdBy: {id:"",name:""} },
];
const recentLaunches: RecentLaunch[] = [
  { id: "1", listingId: "", name: "Cymatic", logo: "https://ph-files.imgix.net/d9729b2c-e02a-49a0-9f23-4d8b4389c10f.png?auto=compress,format&fit=crop&h=40&w=40", tagline: "Meditation shaped by sound, breath, and frequency", launchedAt: "", timeAgo: "4d ago", categoryId: "", subcategoryId: "" },
  { id: "2", listingId: "", name: "RelaxFrens", logo: "https://ph-files.imgix.net/0d84a235-6c69-494d-b86b-494b38f19fae.png?auto=compress,format&fit=crop&h=40&w=40", tagline: "AI Meditation and Sleep App", launchedAt: "", timeAgo: "8mo ago", categoryId: "", subcategoryId: "" },
  { id: "3", listingId: "", name: "Calmtopia", logo: "https://ph-files.imgix.net/188a9b69-824b-459a-9d36-284af6c9a2f5.jpeg?auto=compress,format&fit=crop&h=40&w=40", tagline: "The Future of Wellness Starts Within — With a Touch of AI.", launchedAt: "", timeAgo: "1yr ago", categoryId: "", subcategoryId: "" },
];
const forumDiscussions: ForumDiscussion[] = [
  { id: "1", categoryId: "", subcategoryId: "", user: { id: "", name: "Leeann Trang", avatar: "https://ph-avatars.imgix.net/3774512/original.png?auto=compress,format&fit=crop&h=18&w=18" }, title: "Suggestions for meditation apps, or go back to Calm or Headspace?", excerpt: "@mat_sherman and I have been talking about meditation and I was remembering I had tested out Calm and Headspace.", commentCount: 26, viewCount: 439, isVerifiedUser: true, createdAt: "1yr ago" },
  { id: "2", categoryId: "", subcategoryId: "", user: { id: "", name: "Abadesi", avatar: "https://ph-avatars.imgix.net/269621/original.jpeg?auto=compress,format&fit=crop&h=18&w=18" }, title: "Do you meditate? Which apps do you use?", excerpt: "I really got into meditation a few years ago through Headspace but in the last couple of years I've used Simple Habit.", commentCount: 71, viewCount: 97, isVerifiedUser: false, createdAt: "6yr ago" },
  { id: "3", categoryId: "", subcategoryId: "", user: { id: "", name: "Sharath Kuruganty", avatar: "https://ph-avatars.imgix.net/1132395/955e6eeb-4c14-4c41-a30a-e972b24eeb6d.png?auto=compress,format&fit=crop&h=18&w=18" }, title: "What is the best meditation app?", excerpt: "Calling folks who are into mindfulness and guided meditation. I have used Simple Habit for a year now.", commentCount: 11, viewCount: 33, isVerifiedUser: true, createdAt: "6yr ago" },
  { id: "4", categoryId: "", subcategoryId: "", user: { id: "", name: "Zekiye Nur Kesici", avatar: "https://ph-avatars.imgix.net/4446746/6c0f1608-d31f-46e4-ab3e-cbfa045475c3.jpeg?auto=compress,format&fit=crop&h=18&w=18" }, title: "How do you incorporate mindfulness into your workday?", excerpt: "Mindfulness is a powerful tool for improving focus, reducing stress, and enhancing productivity.", commentCount: 9, viewCount: 15, isVerifiedUser: false, createdAt: "3yr ago" },
];
const relatedCategories: RelatedCategory[] = [
  { id: "1", name: "Medical", slug: "medical", href: "#" },
  { id: "2", name: "Mental Health", slug: "mental-health", href: "#" },
  { id: "3", name: "Senior care", slug: "senior-care", href: "#" },
  { id: "4", name: "Sleep apps", slug: "sleep-apps", href: "#" },
  { id: "5", name: "Therapy apps", slug: "therapy-apps", href: "#" },
  { id: "6", name: "Activity tracking", slug: "activity-tracking", href: "#" },
  { id: "7", name: "Camping apps", slug: "camping-apps", href: "#" },
  { id: "8", name: "Health Insurance", slug: "health-insurance", href: "#" },
  { id: "9", name: "Hiking apps", slug: "hiking-apps", href: "#" },
  { id: "10", name: "Meditation apps", slug: "meditation-apps", href: "#" },
  { id: "11", name: "Workout platforms", slug: "workout-platforms", href: "#" },
];
const breadcrumbs: BreadcrumbItem[] = [
  { label: "Home", href: "/" },
  { label: "Product categories", href: "/categories" },
  { label: "Engineering & Development", href: "/categories/engineering" },
  { label: "Meditation apps", href: "/categories/health-fitness/meditation-apps", isCurrent: true },
];
const header: CategoryHeaderData = {
  title: "Meditation apps",
  description: "Meditation apps gather tools for mindfulness: guided sessions, nature soundscapes, focus music, journaling, and AI coaching. Great for stress relief and better sleep.",
  lastUpdatedAt: "Jun 18, 2026",
  totalReviews: 537,
  totalListings: 244,
  coverImages: [
    "https://ph-files.imgix.net/d8561c5e-a7aa-46e9-a6c1-a4df956299a4.png?auto=compress,format&fit=crop&h=84&w=84",
    "https://ph-files.imgix.net/951cf400-7c42-4a5b-b60c-ac390bcfe86d.png?auto=compress,format&fit=crop&h=84&w=84",
    "https://ph-files.imgix.net/fa850061-a8dc-49b4-b524-5f501b0f9ad2.png?auto=compress,format&fit=crop&h=84&w=84",
  ],
};
const categorySummary: CategorySummary = {
  id: "1",
  categoryId: "meditation",
  content: "Across the most-reviewed meditation tools, the field splits between guided mindfulness libraries, sound-first focus/sleep products, and habit-support companions. Calm and Headspace anchor the mainstream with broad guided sessions, sleep content, and multi-device access, while Endel stands out for adaptive soundscapes tuned to context. Elsewhere, products differentiate through journaling, AI personalization, multilingual access, or gamified consistency.",
  generatedBy: "ai",
  generatedAt: "",
  isPublished: true,
};
const promotedListing: PromotedListing = {
  id: "1",
  listingId: "",
  name: "SerpApi for AI Apps and Agents",
  logo: "https://ph-files.imgix.net/965c734f-e423-482d-ae70-53f87cd30d3a.png?auto=compress,format&fit=max&h=48&w=48",
  tagline: "100+ search APIs for LLMs, AI apps, agents, and developers",
  categoryTags: ["Api", "Developer Tools", "Artificial Intelligence"],
  ctaLabel: "Try SerpApi",
  ctaUrl: "#",
  placement: "top-category",
  isActive: true,
};

function CommentsSection() {
  const [commentExpanded, setCommentExpanded] = useState(false);
  return (
    <div className="mt-8">
      <div className="bg-gray-50 rounded-xl p-4 mb-6">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="bg-white border-2 border-gray-200 rounded-[10px] p-1.5 flex">
            <svg width="20" height="20" viewBox="0 0 28 28" fill="none"><path stroke="#344054" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M25.667 24.5v-2.333a4.67 4.67 0 0 0-3.5-4.52M18.083 3.839a4.668 4.668 0 0 1 0 8.655m1.75 12.006c0-2.174 0-3.262-.355-4.12a4.67 4.67 0 0 0-2.525-2.525c-.858-.355-1.945-.355-4.12-.355h-3.5c-2.174 0-3.261 0-4.119.355a4.67 4.67 0 0 0-2.525 2.526c-.356.857-.356 1.945-.356 4.119M15.75 8.167a4.667 4.667 0 1 1-9.333 0 4.667 4.667 0 0 1 9.333 0" /></svg>
          </div>
          <span className="text-[15px] font-semibold text-gray-900">Launch Team</span>
        </div>
        <div className="font-semibold text-gray-900 text-sm mb-3">Team Members</div>
        <div className="flex items-center gap-3">
          <img src="https://ph-avatars.imgix.net/4325010/a8bdb2a7-d1ec-444a-9823-2833c30c540c.jpeg?auto=compress,format&fit=crop&h=48&w=48" alt="Rohan Chaubey" className="w-12 h-12 rounded-full object-cover" />
          <div>
            <div className="font-semibold text-gray-900 text-sm flex items-center gap-1.5">
              Rohan Chaubey
              <span className="bg-gray-400 text-white text-[11px] rounded py-px px-2 flex items-center gap-[3px]">
                <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path stroke="#fff" strokeLinecap="round" strokeLinejoin="round" d="M8 4V2.5L9.5 1l.5 1 1 .5L9.5 4zm0 0L6 6m5 0a5 5 0 1 1-5-5m2.5 5A2.5 2.5 0 1 1 6 3.5" /></svg>
                Hunter
              </span>
            </div>
            <div className="text-[13px] text-gray-700">Top Hunter | Author | Startup Advisor</div>
          </div>
        </div>
      </div>
      <div className="border-2 border-gray-200 rounded-2xl bg-gray-50 p-4 mb-6">
        <div className="bg-white rounded-xl p-4">
          <div className="flex items-center gap-3 flex-wrap">
            <img src="https://ph-files.imgix.net/eed71365-67aa-4375-b90e-8ef52205ae2b.png?auto=compress,format&fit=max&h=64&w=64" alt="Prometheus by Firecrawl" className="w-16 h-16 rounded-2xl object-cover shrink-0" />
            <div>
              <div className="font-semibold text-[15px] text-gray-900">Prometheus by Firecrawl</div>
              <div className="text-[13px] text-gray-700">A Forward Deployed Agent for web data.</div>
            </div>
            <button className="ml-auto border-2 border-gray-200 rounded-full py-2 px-3.5 bg-white text-[13px] font-semibold text-gray-700 cursor-pointer whitespace-nowrap">Try Prometheus by Firecrawl</button>
          </div>
        </div>
        <div><span className="text-[11px] font-semibold text-white bg-orange-500 py-0.5 px-2.5 rounded-b-lg inline-block mt-1.5">Promoted</span></div>
      </div>
      <RichTextCommentBox placeholder="What do you think? …" onChange={() => {}} />
      <div className="flex gap-2.5 mt-6">
        <img src="https://ph-avatars.imgix.net/4325010/a8bdb2a7-d1ec-444a-9823-2833c30c540c.jpeg?auto=compress,format&fit=crop&h=32&w=32" alt="Rohan Chaubey" className="w-8 h-8 rounded-full object-cover shrink-0" />
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap mb-2">
            <span className="font-semibold text-gray-900 text-sm">Rohan Chaubey</span>
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><g strokeLinecap="round" strokeLinejoin="round"><path fill="#17B26A" stroke="#17B26A" strokeWidth="1.5" d="M11.934 3.332c.138.332.401.596.733.734l1.163.482a1.355 1.355 0 0 1 .734 1.77l-.482 1.163a1.35 1.35 0 0 0 0 1.038l.481 1.162a1.354 1.354 0 0 1-.733 1.771l-1.163.482c-.332.137-.596.4-.734.732l-.482 1.164a1.355 1.355 0 0 1-1.77.733l-1.163-.481a1.36 1.36 0 0 0-1.036 0l-1.164.482a1.355 1.355 0 0 1-1.77-.733l-.481-1.164a1.36 1.36 0 0 0-.733-.734l-1.163-.482a1.355 1.355 0 0 1-.734-1.77l.481-1.162a1.36 1.36 0 0 0 0-1.037l-.481-1.164a1.355 1.355 0 0 1 .733-1.771l1.163-.482c.332-.137.595-.4.733-.732l.482-1.163a1.355 1.355 0 0 1 1.77-.733l1.163.481a1.36 1.36 0 0 0 1.037 0l1.164-.48a1.355 1.355 0 0 1 1.77.733l.482 1.163z" /><path stroke="#fff" strokeWidth="2" d="m6 8 1.333 1.333 3-3" /></g></svg>
            <span className="bg-gray-400 text-white text-[11px] rounded py-px px-2 flex items-center gap-[3px]">
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path stroke="#fff" strokeLinecap="round" strokeLinejoin="round" d="M8 4V2.5L9.5 1l.5 1 1 .5L9.5 4zm0 0L6 6m5 0a5 5 0 1 1-5-5m2.5 5A2.5 2.5 0 1 1 6 3.5" /></svg>
              Hunter
            </span>
          </div>
          <div className={`text-sm text-gray-900 leading-relaxed${commentExpanded ? "" : " max-h-[200px] overflow-hidden relative"}`}>
            <p><strong>Slackbot&apos;s MCP client</strong> is Slackbot&apos;s AI that connects 20+ apps into one multiplayer conversation.</p>
            <p className="mt-2.5">Teams use isolated AI tools across private tabs, manually carrying data between systems. Slackbot becomes the connective layer for your entire stack, coordinating actions in plain language in team channels.</p>
            <p className="mt-2.5">Work is multiplayer from the start in Slack channels, not single-player silos in private tabs.</p>
            <p className="mt-2.5"><strong>Features</strong>:</p>
            <ul className="pl-[18px] my-1.5">
              <li className="mb-1">Actions, not just answers: sign docs, update tickets, review dashboards right from Slackbot</li>
              <li className="mb-1">Native Block Kit support (coming soon): rich visuals like data tables update in real time</li>
              <li className="mb-1">Multiplayer execution: share Slackbot&apos;s response into a channel for team collaboration</li>
              <li className="mb-1">Plug-and-play MCP integration: connect any tool via MCP server in minutes</li>
              <li className="mb-1">Enterprise-grade security: user-specific data boundaries, IT admin audit console</li>
            </ul>
            <p className="mt-2.5"><strong>Benefits</strong>: Finish tasks faster, scale best practices, maximize software ROI, collaborate with live data.</p>
            <p className="mt-2.5"><strong>Who it&apos;s for</strong>: Engineering, sales, marketing, product teams</p>
            <p className="mt-2.5"><strong>Use cases</strong>:</p>
            <ul className="pl-[18px] my-1.5">
              <li className="mb-1">Track Linear tickets + PagerDuty incidents (Product &amp; development)</li>
              <li className="mb-1">Find Q2 pitch decks (Document management)</li>
              <li className="mb-1">Review Canva layouts (Creative &amp; design)</li>
              <li className="mb-1">Draft Docusign agreements (Business operations)</li>
              <li className="mb-1">Analyze Tableau trends + Lucidchart diagrams (Visual collaboration)</li>
            </ul>
          </div>
          <button className="text-[#ff6154] text-[13px] font-semibold bg-transparent border-none cursor-pointer mt-2" onClick={() => setCommentExpanded(!commentExpanded)}>{commentExpanded ? "Show less" : "Show more"}</button>
          <div className="flex items-center gap-4 mt-3 flex-wrap">
            <button className="flex items-center gap-[5px] text-[13px] font-semibold text-gray-500 cursor-pointer bg-transparent border-none p-0 hover:text-[#ff6154]">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M2 5.2c0-1.12 0-1.68.218-2.108a2 2 0 0 1 .874-.874C3.52 2 4.08 2 5.2 2h5.6c1.12 0 1.68 0 2.108.218a2 2 0 0 1 .874.874C14 3.52 14 4.08 14 5.2v5.6c0 1.12 0 1.68-.218 2.108a2 2 0 0 1-.874.874C12.48 14 11.92 14 10.8 14H5.2c-1.12 0-1.68 0-2.108-.218a2 2 0 0 1-.874-.874C2 12.48 2 11.92 2 10.8z" stroke="currentColor" strokeWidth="1.5" /><path d="M7.2 5.733a1 1 0 0 1 1.6 0l2 2.667A1 1 0 0 1 10 10H6a1 1 0 0 1-.8-1.6z" stroke="currentColor" strokeWidth="1.5" /></svg>
              Upvote (1)
            </button>
            <button className="flex items-center gap-[5px] text-[13px] font-semibold text-gray-500 cursor-pointer bg-transparent border-none p-0 hover:text-[#ff6154]">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M2.667 10s.666-.667 2.666-.667 3.333 1.334 5.333 1.334S13.333 10 13.333 10V2s-.667.667-2.667.667-3.333-1.334-5.333-1.334S2.667 2 2.667 2v12.667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Report
            </button>
            <button className="flex items-center gap-[5px] text-[13px] font-semibold text-gray-500 cursor-pointer bg-transparent border-none p-0 hover:text-[#ff6154]">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M14 8v2.8c0 1.12 0 1.68-.218 2.108a2 2 0 0 1-.874.874C12.48 14 11.92 14 10.8 14H5.2c-1.12 0-1.68 0-2.108-.218a2 2 0 0 1-.874-.874C2 12.48 2 11.92 2 10.8V8m8.667-3.333L8 2m0 0L5.333 4.667M8 2v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Share
            </button>
            <span className="text-[13px] text-gray-400 ml-auto">24h ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MeditationAppsPage() {
  return (
    <CategoryDetailPage
      breadcrumbs={breadcrumbs}
      header={header}
      relatedCategories={relatedCategories}
      listings={listings}
      recentLaunches={recentLaunches}
      forumDiscussions={forumDiscussions}
      categorySummary={categorySummary}
      promotedListing={promotedListing}
      year={2026}
    >
      <CommentsSection />
    </CategoryDetailPage>
  );
}
