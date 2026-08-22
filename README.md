# Syd Braids — Shop Module (Next.js + Supabase)

## 1. Install

```bash
npm install
```

## 2. Connect Supabase (your keys go here)

```bash
cp .env.local.example .env.local
```

Open `.env.local` and fill in:

| Variable | Where to find it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase dashboard → Project Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Same page → `anon` `public` key |
| `SUPABASE_SERVICE_ROLE_KEY` | Same page → `service_role` key (**keep secret**, server-only) |
| `NEXT_PUBLIC_BUSINESS_ID` | The row id for Syd's business in your `businesses` table |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Syd's WhatsApp number, digits only, e.g. `2348012345678` |

## 3. Run the SQL

In the Supabase SQL editor, run in order:

1. `sql/001_schema.sql` — creates `products`, `product_media`, `service_products`, `portfolio_products`, `orders`, `order_items`
2. `sql/002_rls.sql` — locks it down (public can read active products + insert orders only; admin work requires `business_admins`)

These assume `businesses`, `services`, `portfolio_items`, `customers`, `bookings`, and `business_admins` already exist from your core platform. If any table/column names differ, adjust the `references` lines before running.

## 4. Add product images to Supabase Storage

Create a public bucket (e.g. `product-media`), upload your images, then insert rows into `product_media` with the public URL as `storage_path`. `next.config.mjs` is already set to allow images from `*.supabase.co`.

## 5. Seed a product (example)

```sql
insert into products (business_id, name, slug, category, price, colour, colour_hex, stock_quantity, is_featured)
values (
  '00000000-0000-0000-0000-000000000000', -- your business_id
  'Curly Extension — Wine',
  'curly-extension-wine',
  'Curly Extension',
  7000,
  'Wine / Burgundy',
  '#6E1630',
  12,
  true
);
```

## 6. Run it

```bash
npm run dev
```

Visit `/shop` and `/shop/curly-extension-wine`.

## File structure

```
syd-braids-shop/
├── .env.local.example
├── package.json
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.mjs
├── tsconfig.json
├── sql/
│   ├── 001_schema.sql        → products, media, joins, orders, order_items + stock trigger
│   └── 002_rls.sql           → row level security policies
├── lib/
│   ├── supabase/
│   │   ├── client.ts         → browser client (anon key)
│   │   └── server.ts         → server client + admin client (service role)
│   ├── format.ts             → Naira formatting, stock labels
│   └── whatsapp.ts           → WhatsApp message + link builder
├── types/
│   └── database.ts           → shared TS types
├── app/
│   ├── layout.tsx            → fonts, shell, bottom nav
│   ├── globals.css
│   ├── shop/
│   │   ├── page.tsx          → /shop grid
│   │   └── [slug]/page.tsx   → /shop/[slug] product detail
│   └── actions/
│       └── orders.ts         → server action: saves order + order_items before WhatsApp opens
└── components/
    ├── BottomNav.tsx
    ├── ThreadDivider.tsx      → signature braid-thread divider
    ├── ProductCard.tsx
    ├── ShopGrid.tsx           → colour filter chips + grid
    ├── ProductGallery.tsx
    ├── QuantityStepper.tsx
    ├── FulfillmentPicker.tsx  → pickup/delivery + address fields
    ├── RelatedStyles.tsx      → "styles Syd can create with this hair"
    ├── ProductDetailClient.tsx → orchestrates the whole product page + order submit
    └── HomepageShopSection.tsx → "Complete the look" — drop into your homepage
```

## Troubleshooting

**Only `/shop` loads, other pages 404**
Earlier versions of this project only shipped the `/shop` routes. `app/page.tsx` (home) and `app/portfolio/page.tsx` are now included — pull the latest files and restart `npm run dev`.

**No pictures show up, even on `/shop`**
This means there's no data yet, not a bug in the UI. Two things have to exist in Supabase before any image renders:
1. A **public** Storage bucket with your images uploaded to it (e.g. `product-media`).
2. Rows in `product_media` pointing at the public URL of each image.

Quick way to check: open Supabase → Table Editor → `products`. If it's empty, nothing will ever render — the grid will just show its empty state. Seed at least one product + one product_media row (see below), then refresh.

**Site only looks like a mobile app on desktop**
Fixed — the whole layout was wrapped in a fixed 520px "phone frame" (`max-w-app`) for the earlier preview. It's now a full responsive layout: a desktop `Header` with horizontal nav (`components/Header.tsx`) replaces the phone-style topbar above `md:` breakpoint, the bottom nav (`BottomNav.tsx`) is hidden on desktop via `md:hidden`, and the shop grid / product page scale up through `sm:` / `lg:` / `xl:` breakpoints instead of staying capped at 520px.

### Seed data + storage, step by step

1. **Create the bucket**: Supabase → Storage → New bucket → name it `product-media` → toggle **Public**.
2. **Upload images**: drag your product photos in. Click one, copy its **public URL** — it looks like:
   `https://<your-project-ref>.supabase.co/storage/v1/object/public/product-media/wine.jpg`
3. **Insert a product + its image**:

```sql
insert into products (business_id, name, slug, category, price, colour, colour_hex, stock_quantity, is_featured, is_active)
values (
  '00000000-0000-0000-0000-000000000000', -- your NEXT_PUBLIC_BUSINESS_ID
  'Curly Extension — Wine',
  'curly-extension-wine',
  'Curly Extension',
  7000,
  'Wine / Burgundy',
  '#6E1630',
  12,
  true,
  true
)
returning id; -- copy this id for the next insert

insert into product_media (product_id, storage_path, is_cover, sort_order, alt_text)
values (
  'PASTE-THE-PRODUCT-ID-HERE',
  'https://<your-project-ref>.supabase.co/storage/v1/object/public/product-media/wine.jpg',
  true,
  0,
  'Curly Extension — Wine'
);
```

Repeat for each product/colour. Once at least one product has `is_active = true` and one `product_media` row, `/shop` and the homepage "Complete the look" strip will populate immediately (may take up to 60s due to `revalidate = 60`, or just hard-refresh).

**Business id mismatch**: if `NEXT_PUBLIC_BUSINESS_ID` in `.env.local` doesn't match the `business_id` you inserted, the grid will stay empty even with data present — they must match exactly.

## Not included yet (next phase)

- Admin CRUD pages (`/admin/shop/products`, `/admin/shop/orders`) — the schema and RLS already support them; only the UI is left.
- Payment gateways — intentionally excluded per the brief (MVP is WhatsApp + offline payment).
- Auth for the admin area — wire up Supabase Auth + `business_admins` before building admin pages, since RLS depends on it.
