"use client";

import { useState, useEffect } from "react";
import { getCategories } from "@/lib/data/categories-service";
import CategoryCardCarousel from "@/components/category/CategoryCardCarousel";

interface FiverrCategoriesProps {
  onCategorySelect?: (category: string) => void;
}

const FiverrCategories = ({ onCategorySelect }: FiverrCategoriesProps) => {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const dbCategories = await getCategories();

        // Deduplicate categories by slug to be absolutely safe
        const uniqueCategories = Array.from(
          new Map(dbCategories.map(cat => [cat.slug, cat])).values()
        );

        const categoryItems = uniqueCategories.map((cat) => ({
          slug: cat.slug,
          label: cat.label,
          image: `/download (2).svg`,
        }));

        setItems(categoryItems);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) {
    return (
      <section className="w-full bg-white">
        <div className="mx-auto max-w-[1400px] px-6">
          <p className="text-sm text-gray-500">Loading categories...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-[1400px] px-6">
        <CategoryCardCarousel
          items={items}
          onCategorySelect={onCategorySelect}
          emptyMessage="No categories are available right now. Please check back soon."
          itemsPerView={9}
        />
      </div>
    </section>
  );
};

export default FiverrCategories;
