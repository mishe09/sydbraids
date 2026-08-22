// ASSUMED SHAPES — these tables (bookings, services, portfolio_items,
// business_admins/businesses) were referenced in the admin brief but
// their real column definitions haven't been confirmed against your
// live Supabase yet. Used defensively (optional chaining, try/catch)
// until Phase 4/5 confirms the real schema — update these once you do.

export interface BookingLite {
  id: string;
  business_id: string;
  customer_name: string | null;
  whatsapp_number: string | null;
  service_id: string | null;
  status: string | null; // requested | confirmed | completed | cancelled | rescheduled
  preferred_date: string | null;
  confirmed_at: string | null;
  location_type: string | null; // home_service | salon
  notes: string | null;
  created_at: string;
}

export interface ServiceLite {
  id: string;
  business_id: string;
  name: string;
  slug: string | null;
  category: string | null;
  description: string | null;
  estimated_duration_min: number | null;
  estimated_duration_max: number | null;
  home_service_available: boolean | null;
  available_lengths: string[] | null;
  is_featured: boolean | null;
}

export interface PortfolioItemLite {
  id: string;
  business_id: string;
  service_id: string | null;
  title: string | null;
  slug: string | null;
  description: string | null;
  cover_image_url: string | null;
  image_urls: string[] | null;
  is_featured: boolean | null;
  is_active: boolean | null;
  sort_order: number | null;
}
