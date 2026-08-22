export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";
export type FulfillmentType = "pickup" | "delivery";
export type OrderStatus =
  | "requested"
  | "confirmed"
  | "preparing"
  | "ready_for_pickup"
  | "out_for_delivery"
  | "completed"
  | "cancelled";
export type PaymentStatus = "pending" | "partial" | "paid";

export interface Product {
  id: string;
  business_id: string;
  name: string;
  slug: string;
  category: string | null;
  description: string | null;
  price: number;
  currency: string;
  colour: string | null;
  colour_hex: string | null;
  length: string | null;
  stock_quantity: number;
  low_stock_threshold: number;
  stock_status: StockStatus;
  is_active: boolean;
  is_featured: boolean;
  can_buy_without_booking: boolean;
  can_use_with_booking: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProductMedia {
  id: string;
  product_id: string;
  storage_path: string;
  is_cover: boolean;
  sort_order: number;
  alt_text: string | null;
}

export interface ProductWithMedia extends Product {
  product_media: ProductMedia[];
}

export interface ServiceLite {
  id: string;
  name: string;
  slug?: string;
  cover_image_path?: string | null;
}

export interface RelatedStyle {
  service: ServiceLite;
  is_recommended: boolean;
  note: string | null;
}

export interface OrderItemInput {
  product_id: string;
  product_name_snapshot: string;
  unit_price: number;
  quantity: number;
  line_total: number;
}

export interface CreateOrderInput {
  business_id: string;
  customer_name: string;
  whatsapp_number: string;
  fulfillment_type: FulfillmentType;
  delivery_address?: string;
  delivery_area?: string;
  delivery_note?: string;
  total_amount: number;
  wants_braiding: boolean;
  requested_service_id?: string | null;
  preferred_appointment_date?: string | null;
  notes?: string | null;
  items: OrderItemInput[];
}
