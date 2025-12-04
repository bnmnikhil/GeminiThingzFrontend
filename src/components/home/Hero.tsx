import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
    return (
        <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-muted/20 px-4 py-24 md:px-6">
            <div className="container relative z-10 mx-auto grid gap-12 lg:grid-cols-2 lg:items-center">
                <div className="space-y-6 text-center lg:text-left">
                    <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                        Own the <span className="text-accent">Right</span> Thingz.
                    </h1>
                    <p className="mx-auto max-w-[600px] text-lg text-muted-foreground md:text-xl lg:mx-0">
                        Curated, vetted, and built to last. We filter the noise so you can buy with confidence.
                    </p>
                    <div className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
                        <Link
                            href="/products"
                            className="inline-flex h-12 items-center justify-center rounded-md bg-foreground px-8 text-sm font-medium text-background shadow transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        >
                            Shop Collection
                        </Link>
                        <Link
                            href="/about"
                            className="inline-flex h-12 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        >
                            Our Manifesto <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </div>
                </div>
                <div className="mx-auto w-full max-w-[500px] lg:max-w-none">
                    <div className="aspect-square overflow-hidden rounded-xl bg-muted object-cover shadow-xl sm:aspect-[4/3] lg:aspect-square">
                        {/* Placeholder for Hero Image - using a div for now */}
                        <div className="flex h-full w-full items-center justify-center bg-neutral-200 text-neutral-400">
                            <span className="text-lg font-medium">Hero Product Image</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
