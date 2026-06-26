import CategoryTeamStack from "./CategoryTeamStack";

interface CategoryAssistBannerProps {
  categoryLabel: string;
}

const CHECKLIST_ITEMS = [
  "Consistently manages large and small projects",
  "Was carefully selected and certified by RealEstate Club",
  "Has proven expertise in your project's domain",
];

export default function CategoryAssistBanner({ categoryLabel }: CategoryAssistBannerProps) {
  return (
    <div
      className="mt-16 flex flex-col items-center gap-10 overflow-hidden rounded-2xl border border-fiverr-border p-10 sm:p-14 lg:flex-row lg:items-center lg:gap-16"
      style={{
        background:
          "linear-gradient(142.94deg, #FFFFFF 29.74%, #F3F6D4 69.63%, #D0E500 99.92%)",
      }}
    >
      {/* LEFT: copy */}
      <div className="flex-1">
        <h2 className="mb-4 text-[28px] font-bold leading-tight text-[#222325] sm:text-[32px]">
          Need help with {categoryLabel}?{" "}
          <span className="text-[#00732E]">We&apos;ll handle it</span>
        </h2>
        <p className="mb-6 text-[15px] text-[#404145]">
          From freelancer sourcing to execution, work with a certified project manager who:
        </p>

        <ul className="mb-8 space-y-3">
          {CHECKLIST_ITEMS.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <svg width="20" height="20" fill="none" viewBox="0 0 16 16" className="mt-0.5 flex-shrink-0">
                <path
                  stroke="#404145"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="m1.25 9.306 3.92 3.92 9.58-10.452"
                />
              </svg>
              <p className="text-[15px] text-[#404145]">{item}</p>
            </li>
          ))}
        </ul>

        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <button
            type="button"
            className="rounded-md bg-[#222325] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-black"
          >
            Book a free consultation
          </button>
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 16 16">
              <path
                stroke="#222325"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M8 5C6.895 5 6 5.67 6 6.5 6 7.328 6.895 8 8 8s2 .672 2 1.5S9.104 11 8 11m0-6c.87 0 1.611.417 1.886 1M8 5V4m0 7c-.871 0-1.612-.418-1.887-1M8 11v1m6.075-4.64V4.032c0-.523-.395-.957-.908-1.046-2.066-.36-3.78-1.158-4.617-1.601a1.18 1.18 0 0 0-1.1 0c-.837.443-2.552 1.242-4.617 1.6-.513.09-.908.524-.908 1.047V7.36c0 4.34 4.413 6.707 5.716 7.311.23.107.487.107.717 0 1.304-.604 5.717-2.971 5.717-7.31"
              />
            </svg>
            <p className="text-sm font-bold text-[#222325]">Money-back guarantee</p>
          </div>
        </div>
      </div>

      {/* RIGHT: team stack */}
      <div className="flex flex-shrink-0 flex-col items-center">
        <CategoryTeamStack />
        <p className="mt-4 text-center text-[15px] text-[#404145]">
          Our project managers, <span className="font-bold">certified</span> by RealEstate Club
        </p>
      </div>
    </div>
  );
}
