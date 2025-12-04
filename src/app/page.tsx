import { Hero } from "@/components/home/Hero";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { getFeaturedProducts } from "@/lib/api";

export default async function Home() {
  const products = await getFeaturedProducts();

  return (
    <div className="flex flex-col">
      <Hero />
      <FeaturedProducts products={products} />
    </div>
  );
}
