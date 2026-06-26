interface CategoryHeroBannerProps {
  title: string;
  subtitle: string;
  ctaLabel?: string;
}

function CornerBracket({ className }: { className: string }) {
  return <div className={`absolute h-4 w-4 border-[#bff0d8]/40 ${className}`} />;
}

export default function CategoryHeroBanner({
  title,
  subtitle,
  ctaLabel = "How RealEstate Club Works",
}: CategoryHeroBannerProps) {
  return (
    <div className="relative mb-10 overflow-hidden rounded-2xl bg-gradient-to-br from-[#013912] via-[#04230f] to-[#01170a] px-8 py-16 text-white sm:px-14">
      {/* Decorative grid texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Corner brackets */}
      <CornerBracket className="left-6 top-6 border-l-2 border-t-2" />
      <CornerBracket className="right-6 top-6 border-r-2 border-t-2" />
      <CornerBracket className="bottom-6 left-6 border-b-2 border-l-2" />
      <CornerBracket className="bottom-6 right-6 border-b-2 border-r-2" />

      {/* Decorative shapes (right side) */}
      <div className="pointer-events-none absolute right-[-40px] top-1/2 hidden h-64 w-64 -translate-y-1/2 sm:block">
        <div className="absolute right-10 top-1/2 h-44 w-44 -translate-y-1/2 rounded-full bg-fiverr-green/15" />
        <div className="absolute right-0 top-6 h-5 w-5 rotate-45 bg-fiverr-green/40" />
        <div className="absolute right-0 bottom-6 h-5 w-5 rotate-45 bg-fiverr-green/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center text-center">
        <h1 className="mb-4 text-4xl font-bold leading-tight sm:text-5xl">{title}</h1>
        <p className="mb-8 text-lg text-[#d6f5e6]">{subtitle}</p>
        <button
          type="button"
          className="inline-flex items-center gap-3 rounded-full bg-fiverr-green px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#19a463]"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="white" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M8 0a8 8 0 1 0 8 8 8.009 8.009 0 0 0-8-8ZM5.742 11.778 11.655 8.3a.348.348 0 0 0 0-.6L5.742 4.222a.348.348 0 0 0-.525.3v6.956a.348.348 0 0 0 .525.3Z"
            />
          </svg>
          {ctaLabel}
        </button>
      </div>
    </div>
  );
}
