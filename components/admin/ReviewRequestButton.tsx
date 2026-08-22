"use client";

import { useState } from "react";


import {
  createReviewLink,
} from "@/lib/admin/bookings/actions";

type Props = {
  bookingId: string;
  customerName: string;
  whatsappNumber: string;
};

export default function ReviewRequestButton({
  bookingId,
  customerName,
  whatsappNumber,
}: Props) {
  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  async function handleRequestReview() {
    setError(null);
    setLoading(true);

    try {
      const result =
        await createReviewLink(
          bookingId
        );

      if (!result.success) {
        setError(
          result.error ??
            "Could not create review link."
        );
        return;
      }

      const reviewUrl =
        `${window.location.origin}/review/${result.token}`;

      const message =
        `Hi ${customerName}, thank you for choosing Syd Braids.\n\n` +
        `I'd love to hear about your experience. You can leave a quick review here:\n${reviewUrl}`;

      const phone =
        whatsappNumber.replace(
          /\D/g,
          ""
        );

      window.open(
        `https://wa.me/${phone}?text=${encodeURIComponent(
          message
        )}`,
        "_blank"
      );
    } catch {
      setError(
        "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        disabled={loading}
        onClick={
          handleRequestReview
        }
        className="rounded-xl border border-line bg-white px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-ink transition hover:border-wine hover:text-wine disabled:opacity-50"
      >
        {loading
          ? "Creating link..."
          : "Request review"}
      </button>

      {error && (
        <p className="mt-2 text-[11px] text-wine">
          {error}
        </p>
      )}
    </div>
  );
}