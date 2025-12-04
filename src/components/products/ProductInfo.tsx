"use client";

import { Check, Truck, ShieldCheck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Product } from "@/lib/api";

interface ProductInfoProps {
    product: Product;
}

export function ProductInfo({ product }: ProductInfoProps) {
    const { addItem } = useCart();

    const priceFormatted = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: product.currency,
    }).format(product.price_cents / 100);

    const handleAddToCart = () => {
        addItem({
            product_id: product.id,
            title: product.title,
            price_cents: product.price_cents,
            currency: product.currency,
            quantity: 1,
            image: product.images?.[0],
        });
    };

    return (
        <div className="flex flex-col gap-8">
            <div className="space-y-4">
                <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    {product.title}
                </h1>
                <p className="text-2xl font-medium text-foreground">{priceFormatted}</p>
            </div>

            {product.vetted_summary && (
                <div className="rounded-lg border border-accent/20 bg-accent/5 p-4">
                    <div className="flex items-center gap-2 text-accent">
                        <ShieldCheck className="h-5 w-5" />
                        <span className="font-semibold">Vetted by Thingz</span>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">
                        {product.vetted_summary}
                    </p>
                </div>
            )}

            <div className="space-y-6">
                <p className="text-base text-muted-foreground">
                    {product.description || "No description available."}
                </p>

                {product.materials && product.materials.length > 0 && (
                    <div>
                        <h3 className="mb-2 text-sm font-semibold text-foreground">Materials</h3>
                        <ul className="list-inside list-disc text-sm text-muted-foreground">
                            {product.materials.map((material) => (
                                <li key={material}>{material}</li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
                <button
                    onClick={handleAddToCart}
                    className="flex-1 rounded-md bg-foreground px-8 py-3 text-sm font-medium text-background shadow transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                    Add to Cart
                </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                    <Truck className="h-4 w-4" />
                    <span>Free shipping over $100</span>
                </div>
                <div className="flex items-center gap-2">
                    <Check className="h-4 w-4" />
                    <span>30-day returns</span>
                </div>
            </div>
        </div>
    );
}
