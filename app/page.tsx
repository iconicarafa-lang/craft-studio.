import Hero from "@/components/home/Hero";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import CategoriesSection from "@/components/home/CategoriesSection";
import BrandStory from "@/components/home/BrandStory";
import CTASection from "@/components/home/CTASection";
import { getFeaturedProducts } from "@/lib/actions/products";
import { getCategories } from "@/lib/actions/categories";

export default async function HomePage() {
  const [featuredProducts, categories] = await Promise.all([
    getFeaturedProducts(6),
    getCategories(),
  ]);

  return (
    <>
      <Hero />
      <FeaturedProducts products={featuredProducts} />
      <CategoriesSection categories={categories} />
      <BrandStory />
      <CTASection />
    </>
  );
}
