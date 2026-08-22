import {
  createClient,
} from "@/lib/supabase/server";

import BookingForm from "@/components/BookingForm";

export const dynamic =
  "force-dynamic";

const BUSINESS_ID =
  process.env
    .NEXT_PUBLIC_BUSINESS_ID!;

export default async function BookPage() {
  const supabase =
    createClient();

  const {
    data: services,
    error,
  } = await supabase
    .from("services")
    .select(`
      id,
      name,
      description,
      available_lengths,
      home_service_available
    `)
    .eq(
      "business_id",
      BUSINESS_ID
    )
    .eq(
      "is_active",
      true
    )
    .order("name");

  if (error) {
    console.error(
      "Book page services:",
      error
    );
  }

  return (
    <BookingForm
      businessId={
        BUSINESS_ID
      }
      services={
        services ?? []
      }
    />
  );
}