import Link from "next/link";
import { cn } from "@/lib/utils";
import { Product } from "@/lib/api";

interface ProductCardProps {
    product: Product;
    className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
    const priceFormatted = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: product.currency,
    }).format(product.price_cents / 100);

    return (
        <Link href={`/products/${product.id}`} className={cn("group block space-y-3", className)}>
            <div className="aspect-[4/5] overflow-hidden rounded-xl bg-muted">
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
            <div className="space-y-1">
                <h3 className="text-base font-semibold text-foreground group-hover:text-accent transition-colors">
                    {product.title}
                </h3>
                {product.short_tagline && (
                    <p className="text-sm text-muted-foreground line-clamp-1">{product.short_tagline}</p>
                )}
                <p className="text-sm font-medium text-foreground">{priceFormatted}</p>
            </div>
        </Link>
    );
}
