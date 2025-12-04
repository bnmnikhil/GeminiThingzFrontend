import Link from "next/link";
import { Product } from "@/lib/api";

interface FeaturedProductsProps {
    products: Product[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
    return (
        <section className="py-24">
            <div className="container mx-auto px-4 md:px-6">
                <div className="mb-12 flex items-center justify-between">
                    <h2 className="text-3xl font-bold tracking-tight">Featured Thingz</h2>
                    <Link href="/products" className="text-sm font-medium text-accent hover:underline">
                        View all products
                    </Link>
                </div>
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {products.map((product) => {
                        const priceFormatted = new Intl.NumberFormat('en-US', {
                            style: 'currency',
                            currency: product.currency,
                        }).format(product.price_cents / 100);

                        return (
                            <Link key={product.id} href={`/products/${product.id}`} className="group block">
                                <div className="aspect-[4/5] overflow-hidden rounded-lg bg-muted mb-4">
                                    {product.images[0] ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img
                                            src={product.images[0]}
                                            alt={product.title}
                                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center bg-neutral-200 text-neutral-400">
                                            <span className="text-sm font-medium">No Image</span>
                                        </div>
                                    )}
                                </div>
                                <h3 className="text-lg font-semibold group-hover:text-accent transition-colors">{product.title}</h3>
                                <p className="text-sm text-muted-foreground">{product.short_tagline}</p>
                                <p className="mt-2 font-medium">{priceFormatted}</p>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
