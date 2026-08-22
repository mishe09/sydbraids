"use server";

import { createAdminClient } from "@/lib/supabase/server";

export async function submitReview(
  token: string,
  rating: number,
  comment: string
) {
  const adminClient =
    createAdminClient();

  if (
    !Number.isInteger(rating) ||
    rating < 1 ||
    rating > 5
  ) {
    return {
      success: false as const,
      error:
        "Please choose a rating between 1 and 5.",
    };
  }

  if (!comment.trim()) {
    return {
      success: false as const,
      error:
        "Please write a short review.",
    };
  }

  /* =============================================
     FIND VERIFIED BOOKING
  ============================================= */

  const {
    data: booking,
    error: bookingError,
  } = await adminClient
    .from("bookings")
    .select(`
      id,
      business_id,
      service_id,
      full_name,
      status,
      review_submitted_at
    `)
    .eq("review_token", token)
    .maybeSingle();

  if (
    bookingError ||
    !booking
  ) {
    return {
      success: false as const,
      error:
        "This review link is invalid.",
    };
  }

  if (
    booking.status !==
    "completed"
  ) {
    return {
      success: false as const,
      error:
        "This appointment is not eligible for a review.",
    };
  }

  if (
    booking.review_submitted_at
  ) {
    return {
      success: false as const,
      error:
        "A review has already been submitted for this appointment.",
    };
  }

  /* =============================================
     DOUBLE CHECK REVIEW DOESN'T EXIST
  ============================================= */

  const {
    data: existingReview,
  } = await adminClient
    .from("reviews")
    .select("id")
    .eq(
      "booking_id",
      booking.id
    )
    .maybeSingle();

  if (existingReview) {
    return {
      success: false as const,
      error:
        "A review has already been submitted for this appointment.",
    };
  }

  /* =============================================
     CREATE REVIEW
  ============================================= */

  const {
    error: reviewError,
  } = await adminClient
    .from("reviews")
    .insert({
      id: crypto.randomUUID(),

      business_id:
        booking.business_id,

      booking_id:
        booking.id,

      service_id:
        booking.service_id,

      customer_name:
        booking.full_name,

      rating,

      comment:
        comment.trim(),

      is_approved:
        false,

      is_featured:
        false,
    });

  if (reviewError) {
    return {
      success: false as const,
      error:
        reviewError.message,
    };
  }

  /* =============================================
     MARK LINK AS USED
  ============================================= */

  await adminClient
    .from("bookings")
    .update({
      review_submitted_at:
        new Date().toISOString(),
    })
    .eq("id", booking.id);

  return {
    success: true as const,
  };
}