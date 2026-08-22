"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  setReviewApproval,
  setReviewFeatured,
} from "@/lib/admin/reviews/actions";

type Props = {
  reviewId: string;
  isApproved: boolean;
  isFeatured: boolean;
};

export default function ReviewActions({
  reviewId,
  isApproved,
  isFeatured,
}: Props) {
  const router = useRouter();

  const [loading, setLoading] =
    useState<string | null>(null);

  const [error, setError] =
    useState<string | null>(null);

  async function changeApproval(
    approved: boolean
  ) {
    setError(null);
    setLoading("approval");

    const result =
      await setReviewApproval(
        reviewId,
        approved
      );

    if (!result.success) {
      setError(result.error);
      setLoading(null);
      return;
    }

    setLoading(null);
    router.refresh();
  }

  async function changeFeatured(
    featured: boolean
  ) {
    setError(null);
    setLoading("featured");

    const result =
      await setReviewFeatured(
        reviewId,
        featured
      );

    if (!result.success) {
      setError(result.error);
      setLoading(null);
      return;
    }

    setLoading(null);
    router.refresh();
  }

  return (
    <div>
      {error && (
        <div className="mb-3 rounded-xl border border-wine/20 bg-wine/5 px-3 py-2 text-[11px] text-wine">
          {error}
        </div>
      )}

      <div className="flex flex-wrap gap-2">

        {!isApproved ? (
          <button
            type="button"
            disabled={loading !== null}
            onClick={() =>
              changeApproval(true)
            }
            className="rounded-lg bg-[#3E6B4A] px-3 py-2 font-mono text-[8px] font-bold uppercase tracking-wide text-white disabled:opacity-50"
          >
            {loading === "approval"
              ? "Saving..."
              : "Approve"}
          </button>
        ) : (
          <button
            type="button"
            disabled={loading !== null}
            onClick={() =>
              changeApproval(false)
            }
            className="rounded-lg border border-wine/30 px-3 py-2 font-mono text-[8px] font-bold uppercase tracking-wide text-wine disabled:opacity-50"
          >
            Unpublish
          </button>
        )}

        {isApproved && (
          <button
            type="button"
            disabled={loading !== null}
            onClick={() =>
              changeFeatured(
                !isFeatured
              )
            }
            className="rounded-lg border border-line bg-white px-3 py-2 font-mono text-[8px] font-bold uppercase tracking-wide text-ink disabled:opacity-50"
          >
            {isFeatured
              ? "Remove feature"
              : "Feature"}
          </button>
        )}
      </div>
    </div>
  );
}