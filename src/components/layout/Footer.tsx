import Link from 'next/link';

export function Footer() {
    return (
        <footer className="border-t border-muted bg-background py-12 md:py-16">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    <div className="space-y-4">
                        <h3 className="text-lg font-bold text-foreground">Thingz.</h3>
                        <p className="text-sm text-muted-foreground max-w-xs">
                            Own the Right Thingz. Curated, vetted, and built to last.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold text-foreground">Shop</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/products" className="hover:text-foreground">All Products</Link></li>
                            <li><Link href="/products?category=home" className="hover:text-foreground">Home</Link></li>
                            <li><Link href="/products?category=tech" className="hover:text-foreground">Tech</Link></li>
                            <li><Link href="/products?category=travel" className="hover:text-foreground">Travel</Link></li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold text-foreground">Company</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/about" className="hover:text-foreground">About Us</Link></li>
                            <li><Link href="/journal" className="hover:text-foreground">Journal</Link></li>
                            <li><Link href="/careers" className="hover:text-foreground">Careers</Link></li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold text-foreground">Support</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/faq" className="hover:text-foreground">FAQ</Link></li>
                            <li><Link href="/shipping" className="hover:text-foreground">Shipping & Returns</Link></li>
                            <li><Link href="/contact" className="hover:text-foreground">Contact</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 border-t border-muted pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} Thingz Inc. All rights reserved.</p>
                    <div className="flex gap-4">
                        <Link href="/privacy" className="hover:text-foreground">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-foreground">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
