import {
  createClient,
  createAdminClient,
} from "@/lib/supabase/server";

import { getCurrentUser } from "@/lib/admin/auth";

import AdminHeader from "@/components/admin/AdminHeader";
import EmptyState from "@/components/admin/EmptyState";
import ReviewActions from "@/components/admin/ReviewActions";

export const dynamic = "force-dynamic";

type ReviewRow = {
  id: string;
  customer_name: string;
  rating: number;
  comment: string;
  is_approved: boolean;
  is_featured: boolean;
  booking_id: string | null;
  created_at: string;

  service:
    | {
        id: string;
        name: string;
      }
    | {
        id: string;
        name: string;
      }[]
    | null;
};

export default async function AdminReviewsPage() {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  const supabase = createClient();
  const adminClient = createAdminClient();

  /* ================================================= */
  /* BUSINESS                                          */
  /* ================================================= */

  const {
    data: membership,
    error: membershipError,
  } = await adminClient
    .from("business_admins")
    .select("business_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (membershipError) {
    return (
      <div className="p-6 text-sm text-wine">
        Could not load admin membership:{" "}
        {membershipError.message}
      </div>
    );
  }

  if (!membership?.business_id) {
    return (
      <div className="p-6 text-sm text-wine">
        Could not determine admin business.
      </div>
    );
  }

  /* ================================================= */
  /* REVIEWS                                           */
  /* ================================================= */

  const {
    data,
    error,
  } = await supabase
    .from("reviews")
    .select(`
      id,
      customer_name,
      rating,
      comment,
      is_approved,
      is_featured,
      booking_id,
      created_at,
      service:services (
        id,
        name
      )
    `)
    .eq(
      "business_id",
      membership.business_id
    )
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    console.error(
      "Admin reviews query:",
      error
    );
  }

  const reviews =
    (data as unknown as ReviewRow[] | null) ?? [];

  const pendingCount =
    reviews.filter(
      (review) =>
        !review.is_approved
    ).length;

  const publishedCount =
    reviews.filter(
      (review) =>
        review.is_approved
    ).length;

  const featuredCount =
    reviews.filter(
      (review) =>
        review.is_approved &&
        review.is_featured
    ).length;

  return (
    <div className="min-h-screen bg-canvas">
      <AdminHeader
        pageTitle="Reviews"
        subtitle="Moderate customer feedback and choose reviews to feature."
        adminEmail={user.email}
      />

      <main className="mx-auto max-w-7xl p-4 sm:p-5 md:p-8">

        {/* HEADER */}

        <section className="mb-7">
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
            Customer feedback
          </p>

          <h2 className="mt-1 font-display text-2xl font-semibold text-ink md:text-3xl">
            Reviews
          </h2>

          <p className="mt-2 max-w-2xl text-[12.5px] leading-5 text-soft">
            Review customer feedback before it appears
            publicly. Approved reviews can also be featured
            across Syd&apos;s website.
          </p>
        </section>

        {/* SUMMARY */}

        <section className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <SummaryCard
            label="Total"
            value={reviews.length}
          />

          <SummaryCard
            label="Pending"
            value={pendingCount}
            attention={pendingCount > 0}
          />

          <SummaryCard
            label="Published"
            value={publishedCount}
          />

          <SummaryCard
            label="Featured"
            value={featuredCount}
          />
        </section>

        {/* REVIEWS */}

        {reviews.length === 0 ? (
          <div className="overflow-hidden rounded-2xl border border-line bg-white">
            <EmptyState message="No customer reviews yet." />
          </div>
        ) : (
          <section className="space-y-4">
            {reviews.map((review) => {
              const service =
                Array.isArray(review.service)
                  ? review.service[0]
                  : review.service;

              return (
                <article
                  key={review.id}
                  className="rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6"
                >
                  <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">

                    {/* REVIEW */}

                    <div className="max-w-3xl flex-1">
                      <div className="flex flex-wrap items-center gap-2">

                        <RatingStars
                          rating={review.rating}
                        />

                        <ReviewStatus
                          approved={
                            review.is_approved
                          }
                        />

                        {review.is_featured && (
                          <span className="rounded-full bg-[#D8B07A]/15 px-2.5 py-1 font-mono text-[8px] font-bold uppercase tracking-wide text-[#8C632E]">
                            Featured
                          </span>
                        )}
                      </div>

                      <blockquote className="mt-4 font-display text-lg leading-7 text-ink md:text-xl">
                        “{review.comment}”
                      </blockquote>

                      <div className="mt-4">
                        <p className="text-sm font-semibold text-ink">
                          {review.customer_name}
                        </p>

                        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-soft">

                          {service?.name && (
                            <span>
                              {service.name}
                            </span>
                          )}

                          <span>
                            {formatDate(
                              review.created_at
                            )}
                          </span>

                          {review.booking_id && (
                            <span className="text-[#3E6B4A]">
                              Verified booking
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* ACTIONS */}

                    <div className="border-t border-line pt-4 md:min-w-[190px] md:border-l md:border-t-0 md:pl-5 md:pt-0">
                      <ReviewActions
                        reviewId={
                          review.id
                        }
                        isApproved={
                          review.is_approved
                        }
                        isFeatured={
                          review.is_featured
                        }
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </main>
    </div>
  );
}

/* ================================================= */
/* COMPONENTS                                        */
/* ================================================= */

function RatingStars({
  rating,
}: {
  rating: number;
}) {
  return (
    <div
      className="flex gap-0.5 text-[#B98545]"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({
        length: 5,
      }).map((_, index) => (
        <span
          key={index}
          className={
            index < rating
              ? "opacity-100"
              : "opacity-20"
          }
        >
          ★
        </span>
      ))}
    </div>
  );
}

function ReviewStatus({
  approved,
}: {
  approved: boolean;
}) {
  return (
    <span
      className={`
        rounded-full
        px-2.5
        py-1
        font-mono
        text-[8px]
        font-bold
        uppercase
        tracking-wide

        ${
          approved
            ? "bg-[#3E6B4A]/10 text-[#3E6B4A]"
            : "bg-[#D8B07A]/15 text-[#8C632E]"
        }
      `}
    >
      {approved
        ? "Published"
        : "Pending"}
    </span>
  );
}

function SummaryCard({
  label,
  value,
  attention = false,
}: {
  label: string;
  value: number;
  attention?: boolean;
}) {
  return (
    <div
      className={`
        rounded-2xl
        border
        p-4
        shadow-sm

        ${
          attention
            ? "border-[#D8B07A]/50 bg-[#D8B07A]/5"
            : "border-line bg-white"
        }
      `}
    >
      <p className="font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-soft">
        {label}
      </p>

      <p className="mt-2 font-display text-2xl font-semibold text-ink">
        {value}
      </p>
    </div>
  );
}

function formatDate(
  value: string
) {
  const date =
    new Date(value);

  if (
    Number.isNaN(
      date.getTime()
    )
  ) {
    return value;
  }

  return new Intl.DateTimeFormat(
    "en-NG",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  ).format(date);
}