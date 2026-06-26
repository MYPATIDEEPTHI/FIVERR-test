import { redirect } from "next/navigation";
import Link from "next/link";
import FiverrHero from "@/components/home/FiverrHero";
import Footer from "@/components/common/Footer";
import MostPopularCarousel from "@/components/category/MostPopularCarousel";
import CategoryAssistBanner from "@/components/category/CategoryAssistBanner";
import { getCategories } from "@/lib/data/categories-service";
import { getSubCategories } from "@/lib/data/sub-categories-service";

function formatSlugAsLabel(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default async function CategorySubCategoriesPage({
  params,
}: {
  params: Promise<{ categorySlug: string }>;
}) {
  const { categorySlug } = await params;

  const [categories, subCategories] = await Promise.all([
    getCategories(),
    getSubCategories(categorySlug),
  ]);

  const category = categories.find((c) => c.slug === categorySlug);
  const activeSubCategories = subCategories.filter((sub) => sub.active);

  // No sub-categories defined for this category yet — go straight to the
  // existing results page so the category click keeps working as before.
  if (activeSubCategories.length === 0) {
    redirect(`/categories/${categorySlug}`);
  }

  const items = activeSubCategories.map((sub) => ({
    slug: sub.slug,
    label: sub.label,
    href: `/categories/${categorySlug}?subCategory=${encodeURIComponent(sub.slug)}`,
    image: sub.image || undefined,
  }));

  const categoryLabel = category?.label ?? formatSlugAsLabel(categorySlug);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <FiverrHero />
      <section className="w-full flex-1 bg-white">
        <div className="mx-auto max-w-[1400px] px-6 pb-16 pt-8">
          <Link
            href="/"
            className="mb-4 inline-block text-sm font-semibold text-fiverr-gray hover:text-[#222325] hover:underline"
          >
            ← Back to all categories
          </Link>
          <MostPopularCarousel
            heading="Choose a sub-category"
            items={items}
            emptyMessage="No sub-categories are available for this category yet."
          />
          <CategoryAssistBanner categoryLabel={categoryLabel} />
        </div>
      </section>
      <Footer />
    </div>
  );
}
