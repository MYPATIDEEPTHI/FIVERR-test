import { portfolioBySlugForSeed } from "@/lib/portfolio-data";
import { seedDefaultCategories } from "@/lib/data/categories-service";
import { upsertPortfolioInFirestore } from "./portfolios";

/** Upload local portfolios + categories to Firestore (dev / one-time setup).
 *  Talent data is created via the dashboard UI instead of being seeded.
 */
export async function seedFirestoreFromLocalData(): Promise<{
  talents: number;
  portfolios: number;
  categories: number;
}> {
  const categories = await seedDefaultCategories();

  let portfolioCount = 0;
  for (const portfolio of Object.values(portfolioBySlugForSeed)) {
    await upsertPortfolioInFirestore(portfolio);
    portfolioCount += 1;
  }

  return { talents: 0, portfolios: portfolioCount, categories };
}
