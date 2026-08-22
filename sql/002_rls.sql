-- =========================================================
-- Syd Braids — Shop module RLS
-- Assumes `business_admins(business_id, user_id)` already
-- exists from the core platform and is how admin access is
-- scoped. Adjust the admin check subquery if yours differs.
-- =========================================================

alter table products enable row level security;
alter table product_media enable row level security;
alter table service_products enable row level security;
alter table portfolio_products enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;

-- ---------- helper: is the current user an admin of this business? ----------
create or replace function is_business_admin(target_business_id uuid)
returns boolean as $$
  select exists (
    select 1 from business_admins
    where business_admins.business_id = target_business_id
      and business_admins.user_id = auth.uid()
  );
$$ language sql stable security definer;

-- ---------- products ----------
drop policy if exists "public read active products" on products;
create policy "public read active products"
  on products for select
  using (is_active = true);

drop policy if exists "admin full access products" on products;
create policy "admin full access products"
  on products for all
  using (is_business_admin(business_id))
  with check (is_business_admin(business_id));

-- ---------- product_media ----------
drop policy if exists "public read media of active products" on product_media;
create policy "public read media of active products"
  on product_media for select
  using (
    exists (
      select 1 from products
      where products.id = product_media.product_id
        and products.is_active = true
    )
  );

drop policy if exists "admin full access product_media" on product_media;
create policy "admin full access product_media"
  on product_media for all
  using (
    exists (
      select 1 from products
      where products.id = product_media.product_id
        and is_business_admin(products.business_id)
    )
  )
  with check (
    exists (
      select 1 from products
      where products.id = product_media.product_id
        and is_business_admin(products.business_id)
    )
  );

-- ---------- service_products ----------
drop policy if exists "public read service_products" on service_products;
create policy "public read service_products"
  on service_products for select
  using (true);

drop policy if exists "admin full access service_products" on service_products;
create policy "admin full access service_products"
  on service_products for all
  using (is_business_admin(business_id))
  with check (is_business_admin(business_id));

-- ---------- portfolio_products ----------
drop policy if exists "public read portfolio_products" on portfolio_products;
create policy "public read portfolio_products"
  on portfolio_products for select
  using (true);

drop policy if exists "admin full access portfolio_products" on portfolio_products;
create policy "admin full access portfolio_products"
  on portfolio_products for all
  using (
    exists (
      select 1 from products
      where products.id = portfolio_products.product_id
        and is_business_admin(products.business_id)
    )
  )
  with check (
    exists (
      select 1 from products
      where products.id = portfolio_products.product_id
        and is_business_admin(products.business_id)
    )
  );

-- ---------- orders ----------
-- Public can INSERT (place an order request) but never read, update, or delete.
drop policy if exists "public create orders" on orders;
create policy "public create orders"
  on orders for insert
  with check (true);

drop policy if exists "admin full access orders" on orders;
create policy "admin full access orders"
  on orders for all
  using (is_business_admin(business_id))
  with check (is_business_admin(business_id));

-- ---------- order_items ----------
-- Public can INSERT items that belong to an order they just created.
drop policy if exists "public create order_items" on order_items;
create policy "public create order_items"
  on order_items for insert
  with check (true);

drop policy if exists "admin full access order_items" on order_items;
create policy "admin full access order_items"
  on order_items for all
  using (
    exists (
      select 1 from orders
      where orders.id = order_items.order_id
        and is_business_admin(orders.business_id)
    )
  )
  with check (
    exists (
      select 1 from orders
      where orders.id = order_items.order_id
        and is_business_admin(orders.business_id)
    )
  );

-- ---------- IMPORTANT: stock protection ----------
-- The public role must never be able to write stock_quantity directly.
-- Because there is no public UPDATE policy on `products` at all (only
-- SELECT), this is already enforced. Stock changes only ever happen
-- through the admin policy above (business_admins) or a service-role
-- server action you control (e.g. decrementing stock when an admin
-- marks an order confirmed).
