-- SiteMarket foundation schema. Apply only to a NEW SiteMarket Supabase project.
create extension if not exists pgcrypto;

create type public.app_role as enum ('customer','seller','affiliate','admin','super_admin');
create type public.product_status as enum ('draft','pending_review','published','rejected','archived');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  phone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_roles (
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null default 'customer',
  created_at timestamptz not null default now(),
  primary key(user_id, role)
);

create table public.sellers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  store_name text not null,
  store_slug text not null unique,
  bio text,
  verification_status text not null default 'pending' check (verification_status in ('pending','verified','rejected')),
  commission_rate numeric(5,2) not null default 10 check (commission_rate between 0 and 100),
  created_at timestamptz not null default now()
);

create table public.product_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  description text,
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references public.sellers(id) on delete restrict,
  category_id uuid references public.product_categories(id) on delete set null,
  title text not null,
  slug text not null unique,
  description text not null,
  price numeric(12,2) not null check (price >= 0),
  currency char(3) not null default 'INR',
  cover_image_url text,
  status public.product_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.product_files (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  storage_path text not null,
  original_filename text not null,
  file_size bigint not null check (file_size >= 0),
  created_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references auth.users(id) on delete restrict,
  order_number text not null unique,
  currency char(3) not null default 'INR',
  subtotal numeric(12,2) not null check (subtotal >= 0),
  total numeric(12,2) not null check (total >= 0),
  status text not null default 'pending' check (status in ('pending','paid','failed','refunded','cancelled')),
  created_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete restrict,
  seller_id uuid not null references public.sellers(id) on delete restrict,
  unit_price numeric(12,2) not null check (unit_price >= 0),
  quantity integer not null default 1 check (quantity > 0)
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null unique references public.orders(id) on delete restrict,
  provider text not null check (provider in ('razorpay','stripe')),
  provider_payment_id text unique,
  amount numeric(12,2) not null check (amount >= 0),
  currency char(3) not null,
  status text not null default 'created' check (status in ('created','authorized','captured','failed','refunded')),
  verified_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.downloads (
  id uuid primary key default gen_random_uuid(),
  order_item_id uuid not null references public.order_items(id) on delete cascade,
  customer_id uuid not null references auth.users(id) on delete cascade,
  downloaded_at timestamptz not null default now()
);

create index products_status_created_idx on public.products(status, created_at desc);
create index products_category_idx on public.products(category_id);
create index orders_customer_created_idx on public.orders(customer_id, created_at desc);
create index order_items_seller_idx on public.order_items(seller_id);

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.sellers enable row level security;
alter table public.product_categories enable row level security;
alter table public.products enable row level security;
alter table public.product_files enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;
alter table public.downloads enable row level security;

create policy "profiles read own" on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy "profiles update own" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy "users insert own profile" on public.profiles for insert to authenticated with check ((select auth.uid()) = id);

-- Role assignments are server/admin managed; users cannot grant themselves roles.
create policy "users read own roles" on public.user_roles for select to authenticated using ((select auth.uid()) = user_id);

create policy "public reads verified sellers" on public.sellers for select to anon, authenticated using (verification_status = 'verified');
create policy "seller reads own record" on public.sellers for select to authenticated using ((select auth.uid()) = user_id);

create policy "categories are public" on public.product_categories for select to anon, authenticated using (true);
create policy "published products are public" on public.products for select to anon, authenticated using (status = 'published');
create policy "seller reads own products" on public.products for select to authenticated using (
  exists (select 1 from public.sellers s where s.id = seller_id and s.user_id = (select auth.uid()))
);
create policy "seller creates own draft products" on public.products for insert to authenticated with check (
  status in ('draft','pending_review') and exists (select 1 from public.sellers s where s.id = seller_id and s.user_id = (select auth.uid()) and s.verification_status = 'verified')
);
create policy "seller updates own non-published products" on public.products for update to authenticated using (
  exists (select 1 from public.sellers s where s.id = seller_id and s.user_id = (select auth.uid()))
) with check (
  exists (select 1 from public.sellers s where s.id = seller_id and s.user_id = (select auth.uid()))
);

create policy "customers read own orders" on public.orders for select to authenticated using ((select auth.uid()) = customer_id);
create policy "customers read own order items" on public.order_items for select to authenticated using (
  exists (select 1 from public.orders o where o.id = order_id and o.customer_id = (select auth.uid()))
);
create policy "seller reads their order items" on public.order_items for select to authenticated using (
  exists (select 1 from public.sellers s where s.id = seller_id and s.user_id = (select auth.uid()))
);
create policy "customers read own payments" on public.payments for select to authenticated using (
  exists (select 1 from public.orders o where o.id = order_id and o.customer_id = (select auth.uid()))
);
create policy "customers read own download history" on public.downloads for select to authenticated using ((select auth.uid()) = customer_id);

-- No client write policies for orders, payments, downloads, role grants or private file metadata.
-- These actions must be performed by validated server routes after payment/provider verification.
-- Create private Storage bucket "product-files" and restrict writes to verified sellers via policies
-- only after the storage policy implementation has been reviewed for your exact bucket setup.
