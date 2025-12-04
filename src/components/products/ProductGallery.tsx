"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
    images: string[];
}

export function ProductGallery({ images }: ProductGalleryProps) {
    const [selectedImage, setSelectedImage] = useState(0);

    // Fallback if no images
    const displayImages = images.length > 0 ? images : ["bg-neutral-200"];

    return (
        <div className="flex flex-col gap-4">
            <div className="aspect-square w-full overflow-hidden rounded-xl bg-muted">
                {displayImages[selectedImage] === "bg-neutral-200" ? (
                    <div className="flex h-full w-full items-center justify-center bg-neutral-200 text-neutral-400">
                        <span className="text-lg font-medium">No Image</span>
                    </div>
                ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={displayImages[selectedImage]}
                        alt="Product"
                        className="h-full w-full object-cover"
                    />
                )}
            </div>
            {displayImages.length > 1 && (
                <div className="flex gap-4 overflow-auto pb-2">
                    {displayImages.map((image, index) => (
                        <button
                            key={index}
                            onClick={() => setSelectedImage(index)}
                            className={cn(
                                "relative aspect-square w-20 flex-shrink-0 overflow-hidden rounded-lg border-2",
                                selectedImage === index ? "border-foreground" : "border-transparent"
                            )}
                        >
                            {image === "bg-neutral-200" ? (
                                <div className="h-full w-full bg-neutral-200" />
                            ) : (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={image} alt={`Product thumbnail ${index + 1}`} className="h-full w-full object-cover" />
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
