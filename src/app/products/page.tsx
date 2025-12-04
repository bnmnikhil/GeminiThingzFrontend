import { ProductGrid } from "@/components/products/ProductGrid";
import { getAllProducts } from "@/lib/api";

export default async function ProductsPage() {
    const products = await getAllProducts();

    return (
        <div className="container mx-auto px-4 py-12 md:px-6 lg:py-16">
            <div className="mb-10 space-y-4">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">All Products</h1>
                <p className="max-w-2xl text-muted-foreground">
                    A curated selection of the best tools for your life. Vetted for quality, durability, and design.
                </p>
            </div>
            <ProductGrid products={products} />
        </div>
    );
}
