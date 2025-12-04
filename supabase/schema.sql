-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Users table (extends Supabase auth.users)
create table public.users (
  id uuid references auth.users not null primary key,
  name text,
  email text,
  role text default 'customer' check (role in ('customer', 'admin')),
  shipping_addresses jsonb default '[]'::jsonb,
  created_at timestamptz default now()
);

-- Products table
create table public.products (
  id uuid primary key default uuid_generate_v4(),
  sku text unique,
  title text not null,
  slug text unique not null,
  short_tagline text,
  description text,
  specs jsonb,
  materials text[],
  price_cents int not null,
  currency text default 'USD',
  inventory_count int default 0,
  status text default 'draft' check (status in ('draft', 'published', 'archived')),
  images jsonb default '[]'::jsonb,
  vetted_summary text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Carts table
create table public.carts (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.users(id),
  items jsonb default '[]'::jsonb, -- [{product_id, qty, price_cents}]
  status text default 'active' check (status in ('active', 'converted', 'abandoned')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Orders table
create table public.orders (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.users(id),
  items jsonb not null,
  amount_cents int not null,
  currency text default 'USD',
  status text default 'pending' check (status in ('pending', 'paid', 'shipped', 'cancelled', 'refunded')),
  payment_intent_id text,
  shipping_address jsonb,
  tracking_info jsonb,
  created_at timestamptz default now()
);

-- Enable Row Level Security (RLS)
alter table public.users enable row level security;
alter table public.products enable row level security;
alter table public.carts enable row level security;
alter table public.orders enable row level security;

-- RLS Policies (Basic examples)
-- Products are readable by everyone if published
create policy "Public products are viewable by everyone"
  on public.products for select
  using ( status = 'published' );

-- Users can only see their own data
create policy "Users can view own data"
  on public.users for select
  using ( auth.uid() = id );

-- Carts are viewable by owner (or anonymous via token - simplified here)
create policy "Users can view own cart"
  on public.carts for select
  using ( auth.uid() = user_id );
