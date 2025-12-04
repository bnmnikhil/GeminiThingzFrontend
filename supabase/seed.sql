-- Seed Data for Thingz

-- Insert Products
INSERT INTO public.products (title, slug, short_tagline, description, price_cents, currency, inventory_count, status, vetted_summary, materials, images)
VALUES
(
  'The Perfect Backpack',
  'perfect-backpack',
  'Waterproof, durable, and minimal.',
  'Designed for the modern commuter. This backpack features a dedicated laptop sleeve, waterproof zippers, and an ergonomic design that stays comfortable all day.',
  18000,
  'USD',
  50,
  'published',
  'Tested for 6 months in rainy conditions. Zero leaks. Zippers are incredibly smooth.',
  ARRAY['1000D Cordura Nylon', 'YKK AquaGuard Zippers', 'Aerospace-grade Aluminum'],
  '["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=800&q=80"]'::jsonb
),
(
  'Analog Mechanical Keyboard',
  'analog-keyboard',
  'Tactile perfection for professionals.',
  'A heavy-duty mechanical keyboard with hot-swappable switches and a solid aluminum chassis. Typing has never felt this good.',
  25000,
  'USD',
  25,
  'published',
  'Keycaps show no shine after 1 year of heavy use. Stabilizers are factory lubed and silent.',
  ARRAY['Anodized Aluminum', 'PBT Keycaps', 'Gateron Ink Black Switches'],
  '["https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1587829741301-dc798b91add1?auto=format&fit=crop&w=800&q=80"]'::jsonb
),
(
  'Ceramic Coffee Set',
  'ceramic-coffee-set',
  'Handcrafted for your morning ritual.',
  'A set of 2 mugs and a pour-over dripper, hand-thrown by artisans. The glaze is unique to each piece.',
  8500,
  'USD',
  100,
  'published',
  'Heat retention is excellent. The handle geometry is perfectly balanced for a full cup.',
  ARRAY['Stoneware Clay', 'Matte White Glaze'],
  '["https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80"]'::jsonb
),
(
  'Noise Cancelling Headphones',
  'nc-headphones',
  'Focus on what matters.',
  'Industry-leading noise cancellation in a lightweight, comfortable package. 30-hour battery life.',
  35000,
  'USD',
  40,
  'published',
  'Blocks out subway noise completely. Earpads remain cool after 4 hours of wear.',
  ARRAY['Memory Foam', 'Vegan Leather', 'Polycarbonate'],
  '["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"]'::jsonb
);
