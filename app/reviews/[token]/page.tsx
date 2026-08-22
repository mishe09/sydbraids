import {
  createAdminClient,
} from "@/lib/supabase/server";

import ReviewForm from "@/components/ReviewForm";

export const dynamic =
  "force-dynamic";

export default async function ReviewPage({
  params,
}: {
  params: {
    token: string;
  };
}) {
  const supabase =
    createAdminClient();

  const {
    data: booking,
  } = await supabase
    .from("bookings")
    .select(`
      id,
      full_name,
      status,
      review_submitted_at,
      service:services (
        name
      )
    `)
    .eq(
      "review_token",
      params.token
    )
    .maybeSingle();

  if (
    !booking ||
    booking.status !==
      "completed"
  ) {
    return (
      <ReviewMessage
        title="Review link unavailable"
        message="This review link is invalid or the appointment is not eligible for a review."
      />
    );
  }

  if (
    booking.review_submitted_at
  ) {
    return (
      <ReviewMessage
        title="Thank you"
        message="A review has already been submitted for this appointment."
      />
    );
  }

  const service =
    Array.isArray(
      booking.service
    )
      ? booking.service[0]
      : booking.service;

  return (
    <ReviewForm
      token={params.token}
      customerName={
        booking.full_name
      }
      serviceName={
        service?.name ??
        "your appointment"
      }
    />
  );
}

function ReviewMessage({
  title,
  message,
}: {
  title: string;
  message: string;
}) {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-canvas px-5">
      <div className="max-w-md text-center">
        <p className="eyebrow text-wine">
          Syd Braids
        </p>

        <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
          {title}
        </h1>

        <p className="mt-4 text-sm leading-6 text-soft">
          {message}
        </p>
      </div>
    </main>
  );
}