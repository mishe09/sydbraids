-- =========================================================
-- Syd Braids — Shop module schema
-- Run this in Supabase SQL editor (or via migration).
-- Assumes `businesses`, `services`, `portfolio_items`,
-- `business_admins`, and `bookings` already exist from the
-- core platform. Adjust references if your table/column
-- names differ.
-- =========================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------
-- products
-- ---------------------------------------------------------
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  name text not null,
  slug text not null,
  category text,
  description text,
  price numeric(10,2) not null check (price >= 0),
  currency text not null default 'NGN',
  colour text,
  colour_hex text,
  length text,
  stock_quantity int not null default 0 check (stock_quantity >= 0),
  low_stock_threshold int not null default 3,
  stock_status text not null default 'in_stock'
    check (stock_status in ('in_stock','low_stock','out_of_stock')),
  is_active boolean not null default true,
  is_featured boolean not null default false,
  can_buy_without_booking boolean not null default true,
  can_use_with_booking boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (business_id, slug)
);

create index if not exists idx_products_business on products(business_id);
create index if not exists idx_products_active on products(is_active);

-- keep stock_status in sync with stock_quantity automatically
create or replace function sync_product_stock_status()
returns trigger as $$
begin
  if new.stock_quantity <= 0 then
    new.stock_status := 'out_of_stock';
  elsif new.stock_quantity <= new.low_stock_threshold then
    new.stock_status := 'low_stock';
  else
    new.stock_status := 'in_stock';
  end if;
  new.updated_at := now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_sync_stock_status on products;
create trigger trg_sync_stock_status
  before insert or update of stock_quantity, low_stock_threshold on products
  for each row execute function sync_product_stock_status();

-- ---------------------------------------------------------
-- product_media
-- ---------------------------------------------------------
create table if not exists product_media (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  storage_path text not null,
  is_cover boolean not null default false,
  sort_order int not null default 0,
  alt_text text,
  created_at timestamptz not null default now()
);

create index if not exists idx_product_media_product on product_media(product_id);

-- ---------------------------------------------------------
-- service_products (product <-> service, many-to-many)
-- ---------------------------------------------------------
create table if not exists service_products (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  service_id uuid not null references services(id) on delete cascade,
  product_id uuid not null references products(id) on delete cascade,
  is_recommended boolean not null default false,
  note text,
  created_at timestamptz not null default now(),
  unique (service_id, product_id)
);

create index if not exists idx_service_products_product on service_products(product_id);
create index if not exists idx_service_products_service on service_products(service_id);

-- ---------------------------------------------------------
-- portfolio_products (optional: what hair was used in a look)
-- ---------------------------------------------------------
create table if not exists portfolio_products (
  id uuid primary key default gen_random_uuid(),
  portfolio_item_id uuid not null references portfolio_items(id) on delete cascade,
  product_id uuid not null references products(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (portfolio_item_id, product_id)
);

-- ---------------------------------------------------------
-- orders
-- ---------------------------------------------------------
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  customer_id uuid references customers(id),
  customer_name text not null,
  whatsapp_number text not null,
  fulfillment_type text not null check (fulfillment_type in ('pickup','delivery')),
  delivery_address text,
  delivery_area text,
  delivery_note text,
  order_status text not null default 'requested' check (
    order_status in (
      'requested','confirmed','preparing',
      'ready_for_pickup','out_for_delivery','completed','cancelled'
    )
  ),
  total_amount numeric(10,2) not null,
  payment_status text not null default 'pending' check (payment_status in ('pending','partial','paid')),
  booking_id uuid references bookings(id),
  wants_braiding boolean not null default false,
  requested_service_id uuid references services(id),
  preferred_appointment_date date,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_orders_business on orders(business_id);
create index if not exists idx_orders_status on orders(order_status);

-- ---------------------------------------------------------
-- order_items (snapshotted, so history survives product edits)
-- ---------------------------------------------------------
create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  product_id uuid references products(id) on delete set null,
  product_name_snapshot text not null,
  unit_price numeric(10,2) not null,
  quantity int not null check (quantity > 0),
  line_total numeric(10,2) not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_order_items_order on order_items(order_id);
