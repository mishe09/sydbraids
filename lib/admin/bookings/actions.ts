"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/admin/auth";

type BookingStatus =
  | "requested"
  | "pending"
  | "confirmed"
  | "rescheduled"
  | "completed"
  | "cancelled";

async function getAdminBusiness() {
  const user = await getCurrentUser();

  if (!user) {
    throw new Error("You must be logged in.");
  }

  const adminClient = createAdminClient();

  const { data, error } = await adminClient
    .from("business_admins")
    .select("business_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (!data?.business_id) {
    throw new Error(
      "Could not determine admin business."
    );
  }

  return {
    adminClient,
    businessId: data.business_id as string,
  };
}

export async function updateBookingStatus(
  bookingId: string,
  status: BookingStatus
) {
  try {
    const {
      adminClient,
      businessId,
    } = await getAdminBusiness();

    const allowed: BookingStatus[] = [
      "requested",
      "pending",
      "confirmed",
      "rescheduled",
      "completed",
      "cancelled",
    ];

    if (!allowed.includes(status)) {
      return {
        success: false as const,
        error: "Invalid booking status.",
      };
    }

    const { error } = await adminClient
      .from("bookings")
      .update({
        status,
      })
      .eq("id", bookingId)
      .eq("business_id", businessId);

    if (error) {
      return {
        success: false as const,
        error: error.message,
      };
    }

    revalidatePath("/admin");
    revalidatePath("/admin/bookings");
    revalidatePath(
      `/admin/bookings/${bookingId}`
    );

    return {
      success: true as const,
    };
  } catch (error) {
    return {
      success: false as const,
      error:
        error instanceof Error
          ? error.message
          : "Could not update booking.",
    };
  }
}

export async function rescheduleBooking(
  bookingId: string,
  date: string,
  time?: string
) {
  try {
    const {
      adminClient,
      businessId,
    } = await getAdminBusiness();

    if (!date) {
      return {
        success: false as const,
        error: "Choose a new date.",
      };
    }

    const { error } = await adminClient
      .from("bookings")
      .update({
        status: "rescheduled",
        rescheduled_date: date,
        rescheduled_time:
          time?.trim() || null,
      })
      .eq("id", bookingId)
      .eq("business_id", businessId);

    if (error) {
      return {
        success: false as const,
        error: error.message,
      };
    }

    revalidatePath("/admin");
    revalidatePath("/admin/bookings");
    revalidatePath(
      `/admin/bookings/${bookingId}`
    );

    return {
      success: true as const,
    };
  } catch (error) {
    return {
      success: false as const,
      error:
        error instanceof Error
          ? error.message
          : "Could not reschedule booking.",
    };
  }
}

export async function completeBooking(
  bookingId: string,
  serviceAmount: number
) {
  try {
    const {
      adminClient,
      businessId,
    } = await getAdminBusiness();

    if (
      Number.isNaN(serviceAmount) ||
      serviceAmount < 0
    ) {
      return {
        success: false as const,
        error: "Enter a valid amount earned.",
      };
    }

    const { error } = await adminClient
      .from("bookings")
      .update({
        status: "completed",
        service_amount: serviceAmount,
      })
      .eq("id", bookingId)
      .eq("business_id", businessId);

    if (error) {
      return {
        success: false as const,
        error: error.message,
      };
    }

    revalidatePath("/admin");
    revalidatePath("/admin/bookings");
    revalidatePath(
      `/admin/bookings/${bookingId}`
    );

    return {
      success: true as const,
    };
  } catch (error) {
    return {
      success: false as const,
      error:
        error instanceof Error
          ? error.message
          : "Could not complete booking.",
    };
  }
}


export async function createReviewLink(
  bookingId: string
) {
  try {
    const {
      adminClient,
      businessId,
    } = await getAdminBusiness();

    const {
      data: booking,
      error: bookingError,
    } = await adminClient
      .from("bookings")
      .select(`
        id,
        status,
        review_token,
        review_submitted_at
      `)
      .eq("id", bookingId)
      .eq("business_id", businessId)
      .maybeSingle();

    if (bookingError) {
      return {
        success: false as const,
        error: bookingError.message,
      };
    }

    if (!booking) {
      return {
        success: false as const,
        error: "Booking not found.",
      };
    }

    if (booking.status !== "completed") {
      return {
        success: false as const,
        error:
          "Only completed bookings can receive a review link.",
      };
    }

    if (booking.review_submitted_at) {
      return {
        success: false as const,
        error:
          "This customer has already submitted a review.",
      };
    }

    let token =
      booking.review_token;

    if (!token) {
      token =
        crypto.randomUUID();

      const { error } =
        await adminClient
          .from("bookings")
          .update({
            review_token: token,
            review_requested_at:
              new Date().toISOString(),
          })
          .eq("id", bookingId)
          .eq(
            "business_id",
            businessId
          );

      if (error) {
        return {
          success: false as const,
          error: error.message,
        };
      }
    }

    return {
      success: true as const,
      token,
    };
  } catch (error) {
    return {
      success: false as const,
      error:
        error instanceof Error
          ? error.message
          : "Could not create review link.",
    };
  }
}