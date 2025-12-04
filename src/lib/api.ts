import { createClient } from "@/lib/supabase/server";

export interface Product {
    id: string;
    title: string;
    slug: string;
    short_tagline: string | null;
    description: string | null;
    price_cents: number;
    currency: string;
    images: string[];
    vetted_summary: string | null;
    materials: string[] | null;
    inventory_count: number;
}

export async function getFeaturedProducts(): Promise<Product[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("status", "published")
        .limit(3);

    if (error) {
        console.error("Error fetching featured products:", error);
        return [];
    }

    // Parse images from JSONB to string[]
    return data.map((p) => ({
        ...p,
        images: typeof p.images === 'string' ? JSON.parse(p.images) : p.images || [],
    }));
}

export async function getAllProducts(): Promise<Product[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("status", "published")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error fetching products:", error);
        return [];
    }

    return data.map((p) => ({
        ...p,
        images: typeof p.images === 'string' ? JSON.parse(p.images) : p.images || [],
    }));
}

export async function getProductById(id: string): Promise<Product | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .single();

    if (error) {
        console.error(`Error fetching product ${id}:`, error);
        return null;
    }

    return {
        ...data,
        images: typeof data.images === 'string' ? JSON.parse(data.images) : data.images || [],
    };
}
