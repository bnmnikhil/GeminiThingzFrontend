"use client";

import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function CartDrawer() {
    const { items, removeItem, updateQuantity, cartOpen, setCartOpen, total } = useCart();

    if (!cartOpen) return null;

    const totalFormatted = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD', // Assuming USD for now
    }).format(total / 100);

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
                onClick={() => setCartOpen(false)}
            />

            {/* Drawer */}
            <div className="relative w-full max-w-md bg-background shadow-xl animate-in slide-in-from-right duration-300">
                <div className="flex h-full flex-col">
                    <div className="flex items-center justify-between border-b px-4 py-4">
                        <h2 className="text-lg font-semibold">Shopping Cart ({items.length})</h2>
                        <button
                            onClick={() => setCartOpen(false)}
                            className="rounded-full p-2 hover:bg-muted transition-colors"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto px-4 py-6">
                        {items.length === 0 ? (
                            <div className="flex h-full flex-col items-center justify-center space-y-4 text-center">
                                <ShoppingBag className="h-12 w-12 text-muted-foreground" />
                                <p className="text-muted-foreground">Your cart is empty.</p>
                                <button
                                    onClick={() => setCartOpen(false)}
                                    className="text-sm font-medium text-accent hover:underline"
                                >
                                    Continue Shopping
                                </button>
                            </div>
                        ) : (
                            <ul className="space-y-6">
                                {items.map((item) => (
                                    <li key={item.id} className="flex py-2">
                                        <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border bg-muted">
                                            {item.image ? (
                                                // eslint-disable-next-line @next/next/no-img-element
                                                <img
                                                    src={item.image}
                                                    alt={item.title}
                                                    className="h-full w-full object-cover object-center"
                                                />
                                            ) : (
                                                <div className="flex h-full w-full items-center justify-center bg-neutral-200 text-neutral-400">
                                                    <span className="text-xs">No Img</span>
                                                </div>
                                            )}
                                        </div>

                                        <div className="ml-4 flex flex-1 flex-col">
                                            <div>
                                                <div className="flex justify-between text-base font-medium text-foreground">
                                                    <h3>{item.title}</h3>
                                                    <p className="ml-4">
                                                        {new Intl.NumberFormat('en-US', { style: 'currency', currency: item.currency }).format((item.price_cents * item.quantity) / 100)}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex flex-1 items-end justify-between text-sm">
                                                <div className="flex items-center gap-2 rounded-md border">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className="p-1 hover:bg-muted"
                                                    >
                                                        <Minus className="h-4 w-4" />
                                                    </button>
                                                    <span className="w-8 text-center">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className="p-1 hover:bg-muted"
                                                    >
                                                        <Plus className="h-4 w-4" />
                                                    </button>
                                                </div>

                                                <button
                                                    type="button"
                                                    onClick={() => removeItem(item.id)}
                                                    className="font-medium text-red-500 hover:text-red-600"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {items.length > 0 && (
                        <div className="border-t px-4 py-6">
                            <div className="flex justify-between text-base font-medium text-foreground">
                                <p>Subtotal</p>
                                <p>{totalFormatted}</p>
                            </div>
                            <p className="mt-0.5 text-sm text-muted-foreground">
                                Shipping and taxes calculated at checkout.
                            </p>
                            <div className="mt-6">
                                <Link
                                    href="/checkout"
                                    onClick={() => setCartOpen(false)}
                                    className="flex w-full items-center justify-center rounded-md bg-foreground px-6 py-3 text-base font-medium text-background shadow-sm hover:bg-foreground/90"
                                >
                                    Checkout
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
